# Música e sons

A tela de Música não foi redesenhada na rodada de PC. O botão duplicado Início sai do topo no computador, sem mexer na tela ou no player.

- Player e listas: [index.html](../dist/index.html). Para localizar, busque `id="music"`, `pbAudio`, `currentPlaylist` ou `playlist(`.
- Preferências e volume: [settings-functional.js](../dist/settings-functional.js).
- Faixas no diretório publicado: [foco](../dist/foco-1.opus), [energia](../dist/energia-1.opus), [relaxar](../dist/relax-5.opus). Os arquivos da mesma lista têm o mesmo prefixo. Abra [dist/](../dist/) e use o nome para buscar os demais.
- Os arquivos de áudio herdados ficaram nos mesmos caminhos para não quebrar o player ou o cache. A pasta [desktop](../dist/desktop/) é para código de interface de PC, não para mídia.
