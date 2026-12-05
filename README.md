# PomBuddy Lab

O **PomBuddy** é um app de produtividade que junta rotina, agenda, metas e cronômetros para estudo, leitura, trabalho e jogos, com um mascote que acompanha a pessoa. **Lab** vem de “laboratório”: é a cópia onde o Pedro testa melhorias antes de decidir o que entra no PomBuddy oficial. Este repositório não altera o protótipo enviado à competição.

## Abra direto o que quer analisar

| Quero ver… | Onde está |
| --- | --- |
| **HTML**: estrutura das telas | [index.html editável](01-codigo/index.html) |
| **CSS**: cores, tamanhos, layout e modo escuro | [CSS original](01-codigo/css/original/) · [CSS do Lab](01-codigo/css/lab/) |
| **JavaScript**: navegação, timers e ações | [JS original](01-codigo/javascript/original/) · [JS do Lab](01-codigo/javascript/lab/) |
| **Código de música**: player, volume e controles | [Blocos de música](01-codigo/musica/) · [mapa do player](docs/musica.md) |
| **Áudio**: faixas e sons | [Áudio](02-recursos/audio/) |
| **Imagens**: cenários, mascotes e ícones | [Imagens](02-recursos/imagens/) |
| **Alterações recentes** | [Commits](https://github.com/paribsantos-sketch/C-pia_Buddy/commits/main/) · [Onde paramos](docs/estado-do-projeto.md) |

## Como as pastas se encaixam

1. [`01-codigo/`](01-codigo/): código editável, separado por linguagem. O CSS e o JS do Lab têm subpastas pra computador e Estudos.
2. [`02-recursos/`](02-recursos/): imagens, faixas de áudio e materiais de Estudos. As faixas estão em Foco, Energia, Relaxar e Ambiente.
3. [`docs/`](docs/): documentação. O [mapa por tela](docs/mapa-do-codigo.md) diz qual arquivo abrir pra cada parte.
4. `scripts/`, `dist/`, `.openai/` e `.github/`: montagem e publicação. `integracao-original/` é referência histórica; a Buddy do Lab roda em demonstração local.

O GitHub ordena a lista de arquivos por nome. Os prefixos `01` e `02` colocam o que você quer revisar antes das pastas operacionais. Use este README como atalho para o HTML editável, que fica em `01-codigo/`.

## Pra testar ou editar

Abra o [PomBuddy Lab no GitHub Pages](https://paribsantos-sketch.github.io/C-pia_Buddy/) e escolha **Experimentar sem conta**. Os dados de demonstração ficam no navegador, em um espaço separado do original da competição. Não use dados pessoais no teste público.

Edite `01-codigo/index.html`, `01-codigo/` ou `02-recursos/`. Rode `python3 scripts/build-publicacao.py` para atualizar `dist/` e `python3 scripts/build-publicacao.py --check` para conferir. Imagens históricas embutidas no HTML publicado são reaproveitadas na montagem; não apague `dist/index.html` antes de rodar. Os caminhos do app publicado não mudaram.

A barra de linguagens do GitHub conta o código que o Linguist detecta, não lista cada tecnologia usada no app. O PomBuddy usa **HTML, CSS e JavaScript**; Python é só para montar a publicação. O arquivo `.gitattributes` faz a barra considerar as fontes e não contar duas vezes as cópias em `dist/`. O GitHub recalcula essa barra em segundo plano.
