## Comece por aqui

- [HTML editável, na raiz](../index.html): marcação original, sem megabytes de dados de imagem.
- [CSS do HTML original](../src/estilos/), [JavaScript original](../src/javascript/) e [Música](../src/musica/): os nomes e números identificam blocos e sua ordem.
- [Montador](../scripts/build-html.py): execute `python3 scripts/build-html.py` após editar as fontes. Os marcadores PB chamam os blocos e os PB_ASSET preservam as imagens incorporadas.
- `dist/` permanece como a pasta publicada. O JavaScript e CSS acrescentados no Lab, inclusive os módulos de PC, são editados diretamente lá.

# Mapa do código

O ponto de partida da interface é [index.html](../dist/index.html). É o arquivo herdado da competição: contém HTML, scripts antigos e algumas imagens embutidas. Para as mudanças recentes, comece pelos arquivos menores abaixo. Se o GitHub não visualizar o HTML grande, use o botão **Raw** ou baixe o repositório.

## Organização

| Parte | Arquivos |
| --- | --- |
| Estrutura e funções herdadas | [index.html](../dist/index.html) |
| Entrada, Home, navegação, chat local, ligação dos módulos | [lab.js](../dist/lab.js) |
| Estilos da cópia, inclusive os do celular | [lab.css](../dist/lab.css) |
| Configurações, sons e preferências existentes | [settings-functional.js](../dist/settings-functional.js), [settings-functional.css](../dist/settings-functional.css) |
| Painéis de configuração do timer | [lab-timer-options.js](../dist/lab-timer-options.js), [lab-timer-options.css](../dist/lab-timer-options.css) |
| Hidratação no PC | [pc-wave-hydration.js](../dist/desktop/pc-wave-hydration.js), [pc-wave-layout.css](../dist/desktop/pc-wave-layout.css) |
| Home e Buddy no PC | [pc-wave-home.js](../dist/desktop/pc-wave-home.js), [pc-wave-home.css](../dist/desktop/pc-wave-home.css) |
| Agenda e rotina no PC | [pc-wave-agenda.js](../dist/desktop/pc-wave-agenda.js), [pc-wave-agenda.css](../dist/desktop/pc-wave-agenda.css) |
| Jogos e cronômetros no PC | [pc-wave-timers.js](../dist/desktop/pc-wave-timers.js), [pc-wave-timers.css](../dist/desktop/pc-wave-timers.css) |
| Tema e contraste no PC | [pc-wave-theme.css](../dist/desktop/pc-wave-theme.css) |
| Música e sons | [Mapa de música](musica.md) |
| Publicação | [Configuração de publicação](../.openai/hosting.json) |

### Estudos e materiais

- [Checklist](../dist/lab-study-checklist.js) e [estilos](../dist/lab-study-checklist.css).
- [Painéis de materiais](../dist/lab-study-materials.js) e [estilos](../dist/lab-study-materials.css).
- Conteúdo: [escola](../dist/lab-study-materials-school.json), [computação](../dist/lab-study-materials-computing.json), [humanas](../dist/lab-study-materials-humanas.json) e [ciências e engenharia](../dist/lab-study-materials-stem.json).
- [Videoaulas e fontes abertas](../dist/lab-study-open-videos.json): título, autor, idioma e link que comprova a licença.

## Por que ainda existe `dist/`?

É a raiz que a hospedagem publica. O HTML antigo, os cenários, áudios e cache usam caminhos relativos a ela. Os módulos novos já estão juntos em [dist/desktop/](../dist/desktop/). Mudanças maiores de pasta precisam atualizar as referências e passar pelo mesmo teste no PC e no celular antes de substituir os caminhos atuais.
