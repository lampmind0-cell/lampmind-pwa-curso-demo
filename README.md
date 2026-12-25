# Lista de Tarefas (PWA)

## Publicar no GitHub Pages
1. Copie os seis ficheiros da pasta `lista-de-tarefas` para a raiz do repositório.
2. Faça commit e push.
3. Em **Settings → Pages**, escolha **Deploy from a branch**, o ramo `main` e a pasta `/ (root)`.
4. Abra `https://UTILIZADOR.github.io/REPOSITORIO/` (com a barra no fim).

No plano gratuito do GitHub, o repositório tem de ser público.

## Instalar
- **Chrome ou Edge (Android e computador):** toque em **Instalar aplicação** ou use a opção de instalar do menu.
- **iPhone ou iPad:** no Safari, **Partilhar → Adicionar ao ecrã principal**.

## Testar offline
Abra a aplicação com Internet, aguarde uns segundos, desligue a rede e recarregue.

## Actualizar
Depois de alterar ficheiros, mude `VERSAO` em `sw.js` (por exemplo, para `v2`). Feche todas as janelas da aplicação e volte a abri-la.

## Testar no computador
Na pasta, execute `python -m http.server 8000` e abra `http://localhost:8000`. Abrir o `index.html` com duplo clique não activa a PWA.

## Dados
As tarefas ficam apenas neste navegador (`localStorage`). Limpar os dados do site apaga-as.


## Nota de revisão
Código inicial gerado no Claude Free. Para este repositório didáctico, isolámos a chave localStorage e ajustámos o README à publicação na raiz. Nenhum serviço pago ou dado pessoal é necessário.
