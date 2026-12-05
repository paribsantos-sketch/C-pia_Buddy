#!/usr/bin/env python3
"""Monta o CSS gerado a partir dos SVGs vetoriais dos modos de PC."""
import base64
from pathlib import Path
import sys

root = Path(__file__).resolve().parents[1]
assets = root / '02-recursos/imagens/cenarios/computador'
output = root / 'dist/desktop/pc-room-art.css'
parts = ['/* Gerado por scripts/build-cenarios-pc.py. Edite os SVGs de origem. */', '@media(min-width:801px){']
for mode, name, screen in [('estudar','estudo','pomodoro'),('trabalhar','trabalho','pomodoro'),('leitura','leitura','pomodoro'),('jogos','jogos','games')]:
    data = base64.b64encode((assets / f'pomodoro-pc-{name}.svg').read_bytes()).decode('ascii')
    selector = f'body #{screen}>.pb-room.lab-focus-fit'
    if screen == 'pomodoro':
        selector += f':is([data-pb-mode={mode}],:has(select option[value={mode}]:checked))'
    parts.append(f" {selector}{{--pb-pc-room:url('data:image/svg+xml;base64,{data}')}}")
parts.append('}')
css = '\n'.join(parts) + '\n'
if '--check' in sys.argv:
    if not output.exists() or output.read_text(encoding='utf-8') != css:
        raise SystemExit('CSS vetorial desatualizado. Execute scripts/build-publicacao.py.')
else:
    output.write_text(css, encoding='utf-8')
