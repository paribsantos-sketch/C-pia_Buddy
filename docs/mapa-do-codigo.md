# Mapa do código

- A estrutura é o [HTML editável](../01-codigo/index.html). As fontes de [CSS](../01-codigo/css/), [JavaScript](../01-codigo/javascript/) e [Música](../01-codigo/musica/) estão na primeira pasta.
- [Recursos](../02-recursos/) separa arquivos de áudio, imagens e materiais. [Montagem](../scripts/build-publicacao.py) atualiza o site a partir do código editável e dos recursos.

## Organização

| Parte | Arquivos |
| --- | --- |
| Estrutura e funções herdadas | [index.html](../01-codigo/index.html), [JavaScript original](../01-codigo/javascript/original/) |
| Entrada, Home, navegação, chat local, ligação dos módulos | [lab.js](../01-codigo/javascript/lab/lab.js) |
| Estilos da cópia, inclusive os do celular | [lab.css](../01-codigo/css/lab/lab.css) |
| Configurações, sons e preferências existentes | [settings-functional.js](../01-codigo/javascript/lab/settings-functional.js), [settings-functional.css](../01-codigo/css/lab/settings-functional.css) |
| Painéis de configuração do timer | [lab-timer-options.js](../01-codigo/javascript/lab/lab-timer-options.js), [lab-timer-options.css](../01-codigo/css/lab/lab-timer-options.css) |
| Hidratação no PC | [pc-wave-hydration.js](../01-codigo/javascript/lab/computador/pc-wave-hydration.js), [pc-wave-layout.css](../01-codigo/css/lab/computador/pc-wave-layout.css) |
| Home e Buddy no PC | [pc-wave-home.js](../01-codigo/javascript/lab/computador/pc-wave-home.js), [pc-wave-home.css](../01-codigo/css/lab/computador/pc-wave-home.css) |
| Agenda e rotina no PC | [pc-wave-agenda.js](../01-codigo/javascript/lab/computador/pc-wave-agenda.js), [pc-wave-agenda.css](../01-codigo/css/lab/computador/pc-wave-agenda.css) |
| Jogos e cronômetros no PC | [pc-wave-timers.js](../01-codigo/javascript/lab/computador/pc-wave-timers.js), [pc-wave-timers.css](../01-codigo/css/lab/computador/pc-wave-timers.css) |
| Tema e contraste no PC | [pc-wave-theme.css](../01-codigo/css/lab/computador/pc-wave-theme.css) |
| Música e sons | [Mapa de música](musica.md) |
| Publicação | [Configuração de publicação](../.openai/hosting.json) |

### Estudos e materiais

- [Checklist](../01-codigo/javascript/lab/estudos/lab-study-checklist.js) e [estilos](../01-codigo/css/lab/estudos/lab-study-checklist.css).
- [Painéis de materiais](../01-codigo/javascript/lab/estudos/lab-study-materials.js) e [estilos](../01-codigo/css/lab/estudos/lab-study-materials.css).
- Conteúdo: [escola](../02-recursos/estudos/lab-study-materials-school.json), [computação](../02-recursos/estudos/lab-study-materials-computing.json), [humanas](../02-recursos/estudos/lab-study-materials-humanas.json) e [ciências e engenharia](../02-recursos/estudos/lab-study-materials-stem.json).
- [Videoaulas e fontes abertas](../02-recursos/estudos/lab-study-open-videos.json): título, autor, idioma e link que comprova a licença.

## Por que ainda existe `dist/`?

É a pasta que o servidor publica. O código e os recursos são copiados para os caminhos que o app espera, e o HTML é remontado sem alterar a ordem dos blocos. Edite nas fontes e rode `python3 scripts/build-publicacao.py`; a cópia em `dist/` não é a entrada pra edição.
