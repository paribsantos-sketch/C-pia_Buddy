# PomBuddy Lab: o que foi feito e onde paramos

## Escopo e proteção do projeto

- O Lab é a cópia privada. O protótipo original, a publicação da competição e suas conexões ficam intocados até Pedro confirmar que a competição terminou.
- Após a competição, portar o front-end selecionado, não fazer uma substituição total do repositório. Conferir autenticação, dados e Buddy no original antes de publicar.
- Esta rodada tem escopo visual de **PC** (a partir de 801 px). Celular continua com a experiência anterior. Hidratação é inicialmente uma aba de PC.
- Amigos, Música e Perfil mantêm suas telas. Apenas o botão redundante **Início** foi removido do cabeçalho de todas as telas do PC; continua acessível na navegação.

## Rodada de PC

| Tela | O que mudou |
| --- | --- |
| Início | Cabeçalho em fluxo normal, sino e avatar alinhados, sem cruzar a borda da saudação. Agenda e progresso aproveitam a largura. Resumo semanal usa as sessões reais do histórico, sem exemplos fingindo ser dados salvos. |
| Cronômetros | Estudo, Trabalho, Leitura e Jogos preservam suas artes originais. Cenário cabe inteiro sem esticar ou cortar. Iniciar/Pausar e Reiniciar mantêm a mesma área de clique e ficam centralizados. A engrenagem abre opções centralizadas; a seleção de duração fica centralizada dentro do painel. |
| Jogos | Em espaço suficiente, Seus jogos fica ao lado. Configurações das pausas continuam disponíveis. Água do dia ganhou seu próprio atalho, sem apagar configurações salvas nem mudar os lembretes do celular. |
| Hidratação | Registra ou desfaz um copo, guarda a contagem local do dia, oferece 30/45/60 min e informa o próximo aviso. Aviso dentro do app enquanto está aberto no PC; não é notificação do Windows nem funciona com o app fechado. |
| Metas | Cartão roxo duplicado da Buddy não aparece no PC. Conquistas ganha uma área própria. Continuidade do atalho de ajuda contextual e das metas já salvas. |
| Agenda / Planejamento | Mantém a agenda existente. Planejamento tem estado útil quando não há rotina, data escolhida e resumo da semana. A rotina salva distingue compromisso da Agenda e bloco de Rotina por texto e cor, com horário legível. |
| Buddy | Conversa com balões arredondados e um campo de digitação, com rolagem interna em janela baixa. Continua no modo de demonstração local. |
| Configurações | Tema Padrão/Escuro usa “Ativo” em vez do tique antigo. Modo escuro no PC tem superfícies escuras e textos contrastantes, mantendo as ilustrações visíveis. |

## O que já existia no Lab antes desta rodada

- Entrada sem conta, cadastro de demonstração, três mascotes no cadastro e mascote escolhido no app.
- Questionário da rotina com diálogo, reação do mascote e layout adaptado ao celular.
- Home compacta no celular, atalhos e quatro abas, com o mascote sem bloquear a navegação.
- Cronômetros para Estudo, Trabalho, Leitura e Jogos; controles de foco e de pausa.
- Estudos com carrossel de matérias, aulas recolhíveis, atalhos editáveis, perfil educacional, checklist personalizável e materiais por disciplina.
- Materiais das 173 disciplinas cadastradas: resumo, exercícios comentados e roteiro. Videoaulas verificadas quando disponíveis; a busca geral abre o YouTube com o tema exato e não afirma que o conteúdo é livre.
- Agenda, Histórico, Música, Metas e Perfil aproveitam as funções da cópia; dados locais do navegador permanecem separados do protótipo.

## Verificações desta rodada

- Desktop e janela de notebook, com comparação em largura de celular: 390 px.
- Pomodoro: cenário inteiro, controles com a mesma área de clique e metragem do painel central. Troca de Leitura para 30 min e retorno ao cronômetro.
- Jogos: atalhos na lateral, painel de pausas e atalho para Hidratação. Água saiu do painel de PC, sem exclusão de preferências do celular.
- Hidratação: registro e desfazer, escolha de intervalo, ativar/desativar, preservação ao recarregar e aviso disparado em teste com horário simulado.
- Planejamento abriu a rotina com sete dias, sem rolagem horizontal. Conquistas ficou visível sem o cartão promocional. Contraste avaliado nas telas do PC, com checagem do seletor e do cartão em Configurações.
- JavaScript validado com `node --check`; publicação privada continua usando o mesmo endereço.

## Onde continuar

- Coletar feedback no PC com a versão publicada da cópia.
- Ampliar o acervo de videoaulas abertas somente após conferir a fonte e a licença.
- Hidratação no celular ou avisos com o app fechado são escopos futuros, não incrementos desta rodada.
- Não reativar o Dify no Lab sem novo pedido; preservar a conexão original quando for a hora da migração.

## Revisão das telas de computador

- **Início:** a data de hoje e os horários aparecem em dois painéis: compromissos/afazeres da Agenda e atividades da rotina. O gráfico de foco ganhou largura, sem incluir dados de exemplo.
- **Cronômetros:** o cenário ocupa o quadro, mantém a proporção e fica ancorado no chão. Em Jogos, “Hora de relaxar” é só ilustração e texto; os atalhos de pausa e Hidratação continuam funcionando.
- **Metas:** progresso, formulário e conquistas têm a mesma largura. Todas as conquistas já disponíveis ficam visíveis, inclusive as bloqueadas.
- **Hidratação:** a gota enche a partir dos copos registrados e da meta opcional escolhida no PC. Registro, desfazer, lembretes e últimos sete dias usam o navegador. O lembrete não funciona com o PomBuddy fechado. Referências de produto: [WaterMinder](https://blog.waterminder.com/tips/20-features-that-will-make-you-fall-in-love-with-the-waterminder-app/) (preenchimento e histórico) e [HidrateSpark](https://hidratespark.com/pages/app) (progresso separado dos lembretes).
- **Código:** o HTML legível fica em `01-codigo/index.html`; CSS, JavaScript e Música agora ficam em `01-codigo/`; imagens, áudio e materiais em `02-recursos/`. `dist/index.html` continua sendo o arquivo montado para publicação. Verifique a montagem com `python3 scripts/build-publicacao.py --check`.

## Cenários do PC e preparação para voz

- Medição em navegador de 1.363 × 936: Estudo 1.090 × 729; Trabalho e Leitura 1.090 × 733; Jogos 765 × 729 (pixels CSS). As quatro ilustrações têm composição própria, em SVG. O plano de fundo é responsivo e os objetos preservam a proporção. O mascote continua em uma camada independente.
- O Play fica no eixo do relógio. Em Jogos, “Pausa para água” é uma ilustração, não outro atalho. Os atalhos reais continuam acima.
- Estudos ganhou panorama do checklist e gráfico semanal com sessões de Estudo, sem dados simulados. Análises tem cartões, gráficos e textos do tema escuro no PC.
- O Lab é estático: perfil, agenda, histórico e metas ficam no navegador. O fluxo ativo agora usa apenas nome e mascote, sem coletar senha; remove apenas a chave antiga de credenciais demonstrativas. Supabase e Dify ficam para a rodada de integração. Nada na versão da competição foi alterado.

## Link do GitHub Pages

A entrada da raiz carrega o app de `dist/index.html`, sem sair do endereço salvo. Antes de iniciar, o [adaptador do GitHub Pages](../pages-storage.js) coloca os dados locais em um espaço de nomes próprio. O site publicado não importa dados da competição ou da prévia privada. O HTML para estudar fica em `01-codigo/index.html`.


## Entrada de teste e contas reais

Em “Criar conta”, nome, e-mail válido no formato e senha são obrigatórios para avançar. Use e-mail e senha fictícios. “Escolher mascote” leva ao mascote e depois ao questionário da rotina. Só o perfil local de teste (nome e mascote) é salvo; o fluxo ignora e limpa as credenciais digitadas. Em “Entrar”, os campos são editáveis, mas não existe autenticação. “Experimentar sem conta” continua disponível como atalho temporário. A versão final terá cadastro e login reais, sem o botão de teste.
