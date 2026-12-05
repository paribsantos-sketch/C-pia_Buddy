# PomBuddy Lab

Cópia privada de trabalho do PomBuddy. O protótipo original da competição não é alterado por este repositório.

**[Abrir o Lab](https://pombuddy-lab-pedro.taupejay5.chatgpt.site)** · **[O que foi feito e onde paramos](docs/estado-do-projeto.md)** · **[Mapa dos arquivos](docs/mapa-do-codigo.md)**

## Código, sem precisar procurar nas pastas

| Quero ver… | Abra aqui |
| --- | --- |
| HTML principal | [index.html na raiz](index.html) (sem os blocos enormes de imagem) |
| JavaScript da cópia | [lab.js](dist/lab.js) |
| CSS base e por tela | [src/estilos](src/estilos/) · [lab.css](dist/lab.css) |
| JavaScript base | [src/javascript](src/javascript/) |
| Código de música | [src/musica](src/musica/) |
| Ajustes exclusivos de computador | [desktop/](dist/desktop/) |
| Músicas, sons e controles de áudio | [Mapa de música](docs/musica.md) |
| Materiais de Estudos | [Mapa de Estudos](docs/mapa-do-codigo.md#estudos-e-materiais) |
| Integração da versão original | [Referência histórica](integracao-original/) |

## Para ver ou testar

Abra o site privado e escolha **Experimentar sem conta** dentro do PomBuddy. Os dados de teste ficam no navegador; não use uma senha real para a conta de demonstração. A publicação continua usando `dist/`. Para mudar as fontes do HTML, edite `index.html` ou `src/` e rode `python3 scripts/build-html.py`. O arquivo montado reaproveita as imagens incorporadas do artefato atual e mantém a ordem do código legado. `python3 scripts/build-html.py --check` confere se a montagem está em dia. O app é HTML, CSS e JavaScript; os materiais usam arquivos JSON.

A Buddy deste Lab continua em demonstração local. A integração da competição não foi substituída, habilitada ou acessada pelo Lab.
