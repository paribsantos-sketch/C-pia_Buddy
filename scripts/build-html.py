#!/usr/bin/env python3
"""Edite 01-codigo/index.html e os módulos vizinhos; este script monta ou verifica dist/index.html."""
import argparse
import hashlib
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent.parent
PUBLISHED = ROOT / 'dist/index.html'
SOURCE = ROOT / '01-codigo/index.html'
MARK = re.compile(r'<!-- PB:((?:01-codigo/)[\w/.-]+) -->')
DATA = re.compile(r'data:image/(?:webp|png);base64,[A-Za-z0-9+/=]+')
REF = re.compile(r'PB_ASSET_([0-9a-f]{24})(?![0-9a-f])')
TAG = re.compile(r'<(?P<tag>style|script)\b(?P<attrs>[^>]*)>(?P<body>.*?)</(?P=tag)>', re.I | re.S)
IDENT = re.compile(r'\bid="([\w-]+)"')
SCRIPT_NAMES = {1: 'mascotes', 2: 'armazenamento', 4: 'app-core', 5: 'tour',
                6: 'perfil-rotina-e-metricas', 7: 'onboarding', 10: 'perfil-salvo'}
STYLE_NAMES = {2: 'base', 3: 'mascotes', 15: 'pomodoro-cenario',
               21: 'onboarding', 45: 'historico', 46: 'amigos'}

def asset_id(value):
    return hashlib.sha256(value.encode('ascii')).hexdigest()[:24]

def extract(original):
    counts = {'style': 0, 'script': 0}
    def take(match):
        tag, attrs, content = match.group('tag', 'attrs', 'body')
        counts[tag] += 1
        if not content.strip():
            return match[0]
        n = counts[tag]
        ident = IDENT.search(attrs)
        css = tag == 'style'
        names = STYLE_NAMES if css else SCRIPT_NAMES
        slug = names.get(n) or (ident[1].removeprefix('pb-') if ident else 'ajuste')
        group = 'musica' if re.search(r'music|musica|audio|youtube', slug) else 'estilos' if css else 'javascript'
        folders = {'estilos': '01-codigo/css/original', 'javascript': '01-codigo/javascript/original', 'musica': '01-codigo/musica'}
        path = f'{folders[group]}/{n:02d}-{slug}.' + ('css' if css else 'js')
        file = ROOT / path
        file.parent.mkdir(parents=True, exist_ok=True)
        file.write_text(content, encoding='utf-8')
        return f'<{tag}{attrs}><!-- PB:{path} --></{tag}>'
    compact = DATA.sub(lambda m: 'PB_ASSET_' + asset_id(m[0]), original)
    SOURCE.write_text(TAG.sub(take, compact), encoding='utf-8')

def build(original):
    template = SOURCE.read_text(encoding='utf-8')
    assets = {asset_id(x): x for x in DATA.findall(original)}
    text = MARK.sub(lambda m: (ROOT / m[1]).read_text(encoding='utf-8'), template)
    def resolve(match):
        if match[1] not in assets:
            raise SystemExit('Imagem incorporada não encontrada: ' + match[1])
        return assets[match[1]]
    return REF.sub(resolve, text)

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Confere se a publicação está atualizada.')
    parser.add_argument('--extract', action='store_true', help='Migração inicial; não usar sobre fontes já editadas.')
    args = parser.parse_args()
    original = PUBLISHED.read_text(encoding='utf-8')
    if args.extract:
        if SOURCE.exists():
            parser.error('A fonte já existe. Edite-a e execute sem --extract.')
        extract(original)
    rendered = build(original)
    if args.check or args.extract:
        if original != rendered:
            raise SystemExit('dist/index.html está diferente. Execute python3 scripts/build-html.py.')
        print('HTML de publicação conferido: a montagem corresponde ao arquivo publicado.')
    elif original != rendered:
        PUBLISHED.write_text(rendered, encoding='utf-8')
        print('dist/index.html atualizado.')

if __name__ == '__main__':
    main()
