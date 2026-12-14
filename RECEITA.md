# 🧬 Receita para recriar: SK Jurídico React 14/12-B

_Gerada sem IA, lendo 49 arquivo(s). Serve para remontar este app como HTML modular — com qualquer IA, um arquivo por vez._

## 1. O que é

- **Nome:** SK Jurídico React 14/12-B
- **Partes de código:** 24 (3 tela, 21 logica, 0 servidor, 0 dados, 0 estilo)
- **Tem servidor (rotas /api):** não — dá para ser só HTML
- **Peças de fora (bibliotecas):** @radix-ui/react-checkbox, @radix-ui/react-dialog, @radix-ui/react-dropdown-menu, @radix-ui/react-label, @radix-ui/react-select, @radix-ui/react-separator, @radix-ui/react-slider, @radix-ui/react-slot, @radix-ui/react-tabs, @radix-ui/react-toast, @radix-ui/react-toggle, @radix-ui/react-tooltip, @tanstack/react-query, @tiptap/extension-color, @tiptap/extension-heading, @tiptap/extension-highlight, @tiptap/extension-link, @tiptap/extension-paragraph, @tiptap/extension-table, @tiptap/extension-table-cell, @tiptap/extension-table-header, @tiptap/extension-table-row, @tiptap/extension-text-align, @tiptap/extension-text-style, @tiptap/extension-underline, @tiptap/react, @tiptap/starter-kit, class-variance-authority, clsx, lucide-react…

## 2. Estrutura modular proposta

```
index.html            ← a página; chama os módulos NA ORDEM
css/app.css           ← o visual
js/00-core.js         ← a "locomotiva": cria window.APP (registrar, guardar, avisar)
js/10-ai-studio.js    ← logica (era js/lib/ferr/ai-studio.js)
js/15-banco-neon-html.js← logica (era js/lib/ferr/banco-neon_html.js)
js/20-calculadora-sentenca-html.js← logica (era js/lib/ferr/calculadora-sentenca_html.js)
js/25-colador-html.js ← logica (era js/lib/ferr/colador_html.js)
js/30-comunicacoes-html.js← logica (era js/lib/ferr/comunicacoes_html.js)
js/35-conversor-indices-html.js← logica (era js/lib/ferr/conversor-indices_html.js)
js/40-datajud-html.js ← logica (era js/lib/ferr/datajud_html.js)
js/45-estudio-historias.js← logica (era js/lib/ferr/estudio-historias.js)
js/50-extrator-html.js← logica (era js/lib/ferr/extrator_html.js)
js/55-extrator-juridico-html.js← logica (era js/lib/ferr/extrator-juridico_html.js)
js/60-extrator-regras-html.js← logica (era js/lib/ferr/extrator-regras_html.js)
js/65-gerenciador-chaves-html.js← logica (era js/lib/ferr/gerenciador-chaves_html.js)
js/70-limpador-html.js← logica (era js/lib/ferr/limpador_html.js)
js/75-meu-chat.js     ← logica (era js/lib/ferr/meu-chat.js)
js/80-montador-html.js← logica (era js/lib/ferr/montador_html.js)
js/85-montador-padroes-html.js← logica (era js/lib/ferr/montador-padroes_html.js)
js/90-navegador-sk.js ← logica (era js/lib/ferr/navegador-sk.js)
js/91-perito-html.js  ← logica (era js/lib/ferr/perito_html.js)
js/92-testar-ia-html.js← logica (era js/lib/ferr/testar-ia_html.js)
js/93-token-pdpj-html.js← logica (era js/lib/ferr/token-pdpj_html.js)
js/94-transcrever-html.js← logica (era js/lib/ferr/transcrever_html.js)
js/95-404.js          ← SK Jurídico React 14/12-B — Bem-vindo ao HTML Playground (era 404.html)
js/96-hub.js          ← SK-Juridico-React-APK — SK-Juridico-React-APK (era hub.html)
js/97-inicio.js       ← SK Jurídico React 14/12-B — Bem-vindo ao HTML Playground (era index.html)
js/99-app.js          ← o último: monta a tela com o que embarcou
```

## 3. As partes, uma por uma

| # | Era | Vira | Tipo | O que faz | Usa |
|---|---|---|---|---|---|
| 1 | `js/lib/ferr/ai-studio.js` | `js/10-ai-studio.js` | logica | — | — |
| 2 | `js/lib/ferr/banco-neon_html.js` | `js/15-banco-neon-html.js` | logica | vazio, quando, txtHtml, colunas | — |
| 3 | `js/lib/ferr/calculadora-sentenca_html.js` | `js/20-calculadora-sentenca-html.js` | logica | setClock, log, avisar, fmtBRL | — |
| 4 | `js/lib/ferr/colador_html.js` | `js/25-colador-html.js` | logica | uid, ler, gravar, nomeLista | — |
| 5 | `js/lib/ferr/comunicacoes_html.js` | `js/30-comunicacoes-html.js` | logica | esc, PAI, carregarDados, iso | — |
| 6 | `js/lib/ferr/conversor-indices_html.js` | `js/35-conversor-indices-html.js` | logica | num, ano, mesDe, chave | — |
| 7 | `js/lib/ferr/datajud_html.js` | `js/40-datajud-html.js` | logica | esc, ler, gravar, mascara | — |
| 8 | `js/lib/ferr/estudio-historias.js` | `js/45-estudio-historias.js` | logica | buscar, parar, sistema, roteiroModelo | — |
| 9 | `js/lib/ferr/extrator_html.js` | `js/50-extrator-html.js` | logica | esc, LEITOR, hist, salvarHist | — |
| 10 | `js/lib/ferr/extrator-juridico_html.js` | `js/55-extrator-juridico-html.js` | logica | qsa, esc, copyText, dlBlob | — |
| 11 | `js/lib/ferr/extrator-regras_html.js` | `js/60-extrator-regras-html.js` | logica | nota, tipoSugerido, deCodigo, deJSON | — |
| 12 | `js/lib/ferr/gerenciador-chaves_html.js` | `js/65-gerenciador-chaves-html.js` | logica | aviso, b64, de64, chaveDe | — |
| 13 | `js/lib/ferr/limpador_html.js` | `js/70-limpador-html.js` | logica | esc, fmt, linhasDaPagina, lerPdf | — |
| 14 | `js/lib/ferr/meu-chat.js` | `js/75-meu-chat.js` | logica | abrir, req, loja, temFotos | — |
| 15 | `js/lib/ferr/montador_html.js` | `js/80-montador-html.js` | logica | — | — |
| 16 | `js/lib/ferr/montador-padroes_html.js` | `js/85-montador-padroes-html.js` | logica | esc, tipo, pedacos, forma | — |
| 17 | `js/lib/ferr/navegador-sk.js` | `js/90-navegador-sk.js` | logica | comTempo, pareceHtml, lerTexto, tradTexto | — |
| 18 | `js/lib/ferr/perito_html.js` | `js/91-perito-html.js` | logica | EMBUTIDO, esc, latin1, deLatin1 | — |
| 19 | `js/lib/ferr/testar-ia_html.js` | `js/92-testar-ia-html.js` | logica | prov, pintarProv, passo, motivo | — |
| 20 | `js/lib/ferr/token-pdpj_html.js` | `js/93-token-pdpj-html.js` | logica | ler, gravar, noPC, formatarPem | — |
| 21 | `js/lib/ferr/transcrever_html.js` | `js/94-transcrever-html.js` | logica | chavesDoApp, lerLocal, gravarLocal, chave | — |
| 22 | `404.html` | `js/95-404.js` | tela | SK Jurídico React 14/12-B — Bem-vindo ao HTML Playground | manifest.json, favicon.ico, icon.svg, apple-touch-icon.png |
| 23 | `hub.html` | `js/96-hub.js` | tela | SK-Juridico-React-APK — SK-Juridico-React-APK | hub.webmanifest, favicon.ico, icon.svg, apple-touch-icon.png |
| 24 | `index.html` | `js/97-inicio.js` | tela | SK Jurídico React 14/12-B — Bem-vindo ao HTML Playground | manifest.json, favicon.ico, icon.svg, apple-touch-icon.png |

## 4. Montar passo a passo (cada bloco é um pedido pronto: 📋 Copiar → colar na IA)

### Passo 0 — combinar as regras com a IA

```text
Vamos recriar o app "SK Jurídico React 14/12-B" como HTML MODULAR, que abre pelo index.html, sem servidor e sem nada da Replit.
Regras: (1) index.html chama os arquivos js/ na ordem, antes do </body>; (2) js/00-core.js cria window.APP com APP.registrar(modulo), APP.guardar(chave, valor) em IndexedDB/localStorage e APP.avisar(texto); (3) cada arquivo js/NN-nome.js cuida de UM assunto, começa com (function (APP) { e termina com })(window.APP); (4) js/99-app.js vem por último e monta a tela com os módulos registrados; (5) textos em português do Brasil.
Vou pedir UM arquivo por vez. Responda só com o arquivo completo, sem cortar nada. Primeiro: crie index.html, css/app.css e js/00-core.js.
```

### Passo 1 — `js/10-ai-studio.js` (era `js/lib/ferr/ai-studio.js`, 3 linhas)

```text
Crie js/10-ai-studio.js. Ele é uma parte de logica do app.
Ele chamava estes endereços: https://api.anthropic.com/v1/messages, http://127.0.0.1:, https://corsproxy.io/?, https://api.anthropic.com/v1/models?limit=100, https://google.serper.dev/search, http://127.0.0.1:7790/falar, kits/, dados/x.json, kits/servir.py, https://openrouter.ai/api/v1/models, https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent, https://api.github.com. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 2 — `js/15-banco-neon-html.js` (era `js/lib/ferr/banco-neon_html.js`, 3 linhas)

```text
Crie js/15-banco-neon-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: vazio, quando, txtHtml, colunas, parse, pareceComando, media, deTabelas, detectar, formatoMarkdown, mostrarModelo, traduzir, listar, grade, cel, nomeSeguro, ver, baixar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 3 — `js/20-calculadora-sentenca-html.js` (era `js/lib/ferr/calculadora-sentenca_html.js`, 3 linhas)

```text
Crie js/20-calculadora-sentenca-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: setClock, log, avisar, fmtBRL, fmtPct, fmtFator, toNum, parseDateBR, dateToYM, listMonths, ymToLabel, mesNome, numU, anoU, lerTabelaMeses, lerColunasPorMes, tipoTabela, buscarSerie.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 4 — `js/25-colador-html.js` (era `js/lib/ferr/colador_html.js`, 3 linhas)

```text
Crie js/25-colador-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: uid, ler, gravar, nomeLista, nomeDe, pintar, fixar, tirar, mover, recarregar, pintarJanela, iniciar, montar, salvar, daLista, contar, pintarListas, caixaDe.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 5 — `js/30-comunicacoes-html.js` (era `js/lib/ferr/comunicacoes_html.js`, 3 linhas)

```text
Crie js/30-comunicacoes-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: esc, PAI, carregarDados, iso, periodo, limpar, fData, parse, paraData, sessao, soDig, lerClientes, cols, contaCli, clienteDo, aviso, blocoRobo, chave.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 6 — `js/35-conversor-indices-html.js` (era `js/lib/ferr/conversor-indices_html.js`, 3 linhas)

```text
Crie js/35-conversor-indices-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: num, ano, mesDe, chave, fmtMes, ler, pos, lerColunasPorMes, proxMes, tipoAuto, converter, saida, grafico, calcular, render, copiar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 7 — `js/40-datajud-html.js` (era `js/lib/ferr/datajud_html.js`, 3 linhas)

```text
Crie js/40-datajud-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: esc, ler, gravar, mascara, tribunal, chamar, dataBR, render, ultimaMov, paraBanco, consultar, lista.
Ele chamava estes endereços: https://api-publica.datajud.cnj.jus.br/api_publica_. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 8 — `js/45-estudio-historias.js` (era `js/lib/ferr/estudio-historias.js`, 3 linhas)

```text
Crie js/45-estudio-historias.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: buscar, parar, sistema, roteiroModelo, passo, pintar, textoRoteiro, fft, tirarRuido, aparar, salaImpulso, cfg, gerar, Ponte, cabecalhos, do_OPTIONS, do_GET, do_POST.
Ele chamava estes endereços: /proxy/ia, https://corsproxy.io/?, https://generativelanguage.googleapis.com/v1beta/models/, voz-francisco.py, kits/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 9 — `js/50-extrator-html.js` (era `js/lib/ferr/extrator_html.js`, 3 linhas)

```text
Crie js/50-extrator-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: esc, LEITOR, hist, salvarHist, renderHist, status, buscar, absoluto, analisar, addRec, extrair, realce, conteudoAba, mostrar, copiar, baixar, nomeBase, CRC.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 10 — `js/55-extrator-juridico-html.js` (era `js/lib/ferr/extrator-juridico_html.js`, 3 linhas)

```text
Crie js/55-extrator-juridico-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: qsa, esc, copyText, dlBlob, toast, loadKeyFromStorage, detectKeyProvider, detectProvider, saveKey, updateKeyHint, iaJuridico, usarJur, callAI, toggleAI, clearAI, openKeyModal, closeKeyModal, addMsg.
Ele chamava estes endereços: https://api.anthropic.com/v1/messages, https://generativelanguage.googleapis.com/v1beta/models/${model||, ${base}/chat/completions. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 11 — `js/60-extrator-regras-html.js` (era `js/lib/ferr/extrator-regras_html.js`, 3 linhas)

```text
Crie js/60-extrator-regras-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: nota, tipoSugerido, deCodigo, deJSON, anda, deTexto, ehTitulo, deDocx, lerUm, processar, visiveis, pintar, pega, resumir, levar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 12 — `js/65-gerenciador-chaves-html.js` (era `js/lib/ferr/gerenciador-chaves_html.js`, 3 linhas)

```text
Crie js/65-gerenciador-chaves-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: aviso, b64, de64, chaveDe, ler, gravar, abrir, inicio, esconder, nomeTipo, pintar, limpar, buscar, testar, hoje, baixar.
Ele chamava estes endereços: http://127.0.0.1:, https://corsproxy.io/?. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 13 — `js/70-limpador-html.js` (era `js/lib/ferr/limpador_html.js`, 3 linhas)

```text
Crie js/70-limpador-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: esc, fmt, linhasDaPagina, lerPdf, lerTxt, progresso, adicionar, regrasAtivas, minhasRegras, normLinha, acharRepetidas, nivelLinha, nucleo, desembolar, limparPagina, indexarPecas, montarPecas, textoIndice.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 14 — `js/75-meu-chat.js` (era `js/lib/ferr/meu-chat.js`, 3 linhas)

```text
Crie js/75-meu-chat.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: abrir, req, loja, temFotos, semFotos, ligado, guardarSemInternet, subirPendentes, liberar, ocupa, codsDaNuvem, enxugar, papelJwt, achar, tampar, ehSecreta, traduzir, preparar.
Ele chamava estes endereços: http://127.0.0.1:11434/api/tags, /proxy/ia, https://corsproxy.io/?, https://openrouter.ai/api/v1/models, https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent, https://api.github.com/repos/, docs/, https://google.serper.dev/search, https://api.tavily.com/search, https://api.search.brave.com/res/v1/web/search?count=8&country=BR&search_lang=pt-br&q=, https://r.jina.ai/, http://127.0.0.1:, https://api.github.com, voz-francisco.py. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 15 — `js/80-montador-html.js` (era `js/lib/ferr/montador_html.js`, 3 linhas)

```text
Crie js/80-montador-html.js. Ele é uma parte de logica do app.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 16 — `js/85-montador-padroes-html.js` (era `js/lib/ferr/montador-padroes_html.js`, 3 linhas)

```text
Crie js/85-montador-padroes-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: esc, tipo, pedacos, forma, semTexto, analisar, sugerir, escolher, pintarCols, normal, linhasDoPadrao, montar, fmt, num, saida, modelos, gravarModelos, pintarModelos.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 17 — `js/90-navegador-sk.js` (era `js/lib/ferr/navegador-sk.js`, 3 linhas)

```text
Crie js/90-navegador-sk.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: comTempo, pareceHtml, lerTexto, tradTexto, limpa, modo, traduzir, linkReal, montarPagina, montarLeitura, mostrar, favs, pintarFavs, textoAtual, titulo, precisa, pintarModo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 18 — `js/91-perito-html.js` (era `js/lib/ferr/perito_html.js`, 3 linhas)

```text
Crie js/91-perito-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: EMBUTIDO, esc, latin1, deLatin1, juntar, utf8, decTexto, tamanhoTxt, sha256js, sha256, inflar, inflarZlib, mkData, dataPdf, dataExif, dataIso, difTxt, num.
Ele chamava estes endereços: https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=br&q=. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 19 — `js/92-testar-ia-html.js` (era `js/lib/ferr/testar-ia_html.js`, 3 linhas)

```text
Crie js/92-testar-ia-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: prov, pintarProv, passo, motivo, chamar.
Ele chamava estes endereços: /proxy/ia, https://corsproxy.io/?. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 20 — `js/93-token-pdpj-html.js` (era `js/lib/ferr/token-pdpj_html.js`, 3 linhas)

```text
Crie js/93-token-pdpj-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: ler, gravar, noPC, formatarPem, derLen, der, pkcs1para8, bytesDaChave, hasAlgOid, b64u, txt64, chave, gerarToken, copiar, pintarAba, endereco, buscar.
Ele chamava estes endereços: /proxy/pdpj. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 21 — `js/94-transcrever-html.js` (era `js/lib/ferr/transcrever_html.js`, 3 linhas)

```text
Crie js/94-transcrever-html.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: chavesDoApp, lerLocal, gravarLocal, chave, pintarChave, tamanho, relogio, sha256, duracao, tipoDe, pintar, transcrever, groq, gemini, texto, baixar.
Ele chamava estes endereços: https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 22 — `js/95-404.js` (era `404.html`, 34215 linhas)

```text
Crie js/95-404.js. Ele faz: SK Jurídico React 14/12-B — Bem-vindo ao HTML Playground.
No app original ele tinha estas funções/partes: aviso, desc, pulo, uid, abrirIDB, ponte, chamar, abrir, tabela, b64, chave, perfil, editado, montar, json, naoTem, idNovo, chaveId.
O original usava as bibliotecas mammoth, @tanstack/react-query, react, clsx, tailwind-merge, @radix-ui/react-toast, class-variance-authority, lucide-react, sk-mod:client, @radix-ui/react-tooltip, @radix-ui/react-slot, wouter, @radix-ui/react-tabs, @radix-ui/react-dialog, @radix-ui/react-toggle, @radix-ui/react-dropdown-menu, @tiptap/react, @tiptap/starter-kit, @tiptap/extension-paragraph, @tiptap/extension-heading, @tiptap/extension-text-align, @tiptap/extension-text-style, @tiptap/extension-color, @tiptap/extension-underline, @tiptap/extension-highlight, @tiptap/extension-link, @tiptap/extension-table, @tiptap/extension-table-row, @tiptap/extension-table-cell, @tiptap/extension-table-header, @radix-ui/react-slider, @radix-ui/react-select, @radix-ui/react-label, @radix-ui/react-checkbox, pdfjs-dist, @radix-ui/react-separator, react-dom: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/code-assistant, /api/code/run, /api/demo-key-status, /api/demo-key-config, /api/tts, /api/voice-chat, /api/doc-templates/upload-docx, /api/export/word-with-template, /api/jurisprudencia/buscar, /api/import/url, /api/upload/extract-text, /api/upload/transcribe, /api/ai/process, /api/ai/refine, /api/settings/drive-upload, /api/ai-usage-summary, /api/ai-usage-credit, /api/demo-key-test, /api/jwt/status, /api/jwt/generate. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 23 — `js/96-hub.js` (era `hub.html`, 81 linhas)

```text
Crie js/96-hub.js. Ele faz: SK-Juridico-React-APK — SK-Juridico-React-APK.
No app original ele tinha estas funções/partes: rec, esc, card, show.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 24 — `js/97-inicio.js` (era `index.html`, 34215 linhas)

```text
Crie js/97-inicio.js. Ele faz: SK Jurídico React 14/12-B — Bem-vindo ao HTML Playground.
No app original ele tinha estas funções/partes: aviso, desc, pulo, uid, abrirIDB, ponte, chamar, abrir, tabela, b64, chave, perfil, editado, montar, json, naoTem, idNovo, chaveId.
O original usava as bibliotecas mammoth, @tanstack/react-query, react, clsx, tailwind-merge, @radix-ui/react-toast, class-variance-authority, lucide-react, sk-mod:client, @radix-ui/react-tooltip, @radix-ui/react-slot, wouter, @radix-ui/react-tabs, @radix-ui/react-dialog, @radix-ui/react-toggle, @radix-ui/react-dropdown-menu, @tiptap/react, @tiptap/starter-kit, @tiptap/extension-paragraph, @tiptap/extension-heading, @tiptap/extension-text-align, @tiptap/extension-text-style, @tiptap/extension-color, @tiptap/extension-underline, @tiptap/extension-highlight, @tiptap/extension-link, @tiptap/extension-table, @tiptap/extension-table-row, @tiptap/extension-table-cell, @tiptap/extension-table-header, @radix-ui/react-slider, @radix-ui/react-select, @radix-ui/react-label, @radix-ui/react-checkbox, pdfjs-dist, @radix-ui/react-separator, react-dom: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: /api/code-assistant, /api/code/run, /api/demo-key-status, /api/demo-key-config, /api/tts, /api/voice-chat, /api/doc-templates/upload-docx, /api/export/word-with-template, /api/jurisprudencia/buscar, /api/import/url, /api/upload/extract-text, /api/upload/transcribe, /api/ai/process, /api/ai/refine, /api/settings/drive-upload, /api/ai-usage-summary, /api/ai-usage-credit, /api/demo-key-test, /api/jwt/status, /api/jwt/generate. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 25 — `js/99-app.js` e conferir

```text
Crie js/99-app.js: ele olha APP.modulos e monta o menu/abas com um botão para cada módulo. Depois, me mande o index.html atualizado com todos os <script src="js/…"> na ordem certa: js/00-core.js, js/10-ai-studio.js, js/15-banco-neon-html.js, js/20-calculadora-sentenca-html.js, js/25-colador-html.js, js/30-comunicacoes-html.js, js/35-conversor-indices-html.js, js/40-datajud-html.js, js/45-estudio-historias.js, js/50-extrator-html.js, js/55-extrator-juridico-html.js, js/60-extrator-regras-html.js, js/65-gerenciador-chaves-html.js, js/70-limpador-html.js, js/75-meu-chat.js, js/80-montador-html.js, js/85-montador-padroes-html.js, js/90-navegador-sk.js, js/91-perito-html.js, js/92-testar-ia-html.js, js/93-token-pdpj-html.js, js/94-transcrever-html.js, js/95-404.js, js/96-hub.js, js/97-inicio.js, js/99-app.js.
```

## 5. Conferir no final

- [ ] Abrir o index.html na prévia: aparece a tela sem erro (▤ console vazio)?
- [ ] Cada botão abre a sua parte?
- [ ] Fechar e abrir de novo: os dados continuam?
- [ ] Nada com "replit", "REPL_", "@workspace" no código (🏗️ Preparar confere).
- [ ] 📱 PWA → deixar instalável; 📦 APK ou 🖥️ .exe.
