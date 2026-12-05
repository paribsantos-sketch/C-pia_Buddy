#!/usr/bin/env python3
"""Repõe os caminhos publicados a partir do código e dos recursos do Lab."""
import argparse
import filecmp
import json
from pathlib import Path
import shutil
import subprocess
import sys

ROOT = Path(__file__).resolve().parent.parent

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Verifica sem alterar os arquivos.')
    args = parser.parse_args()
    manifest = ROOT / 'scripts/arquivos-de-publicacao.json'
    mapping = json.loads(manifest.read_text(encoding='utf-8'))
    if len(set(mapping.values())) != len(mapping):
        parser.error('O mapa contém mais de uma fonte para a mesma saída.')
    items = [(ROOT / source, ROOT / target) for source, target in mapping.items()]
    for source, target in items:
        if not source.resolve().is_relative_to(ROOT) or not target.resolve().is_relative_to(ROOT / 'dist'):
            parser.error('Caminho inválido no mapa.')
        if not source.is_file():
            parser.error('Arquivo de origem ausente: ' + source.relative_to(ROOT).as_posix())
    changed = []
    for source, target in items:
        if target.is_file() and filecmp.cmp(source, target, shallow=False):
            continue
        changed.append(target.relative_to(ROOT).as_posix())
        if not args.check:
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(source, target)
    if args.check and changed:
        parser.error('Arquivos fora de sincronia: ' + ', '.join(changed))
    command = [sys.executable, str(ROOT / 'scripts/build-html.py')]
    if args.check:
        command.append('--check')
    subprocess.run(command, check=True)
    scene = [sys.executable, str(ROOT / 'scripts/build-cenarios-pc.py')]
    if args.check:
        scene.append('--check')
    subprocess.run(scene, check=True)
    print(f'{len(items)} arquivos conferidos. {len(changed)} cópias precisaram atualizar.')

if __name__ == '__main__':
    main()
