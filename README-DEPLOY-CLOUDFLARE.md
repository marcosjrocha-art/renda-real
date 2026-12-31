# Como publicar o site Renda Real na Cloudflare Pages

Este pacote é **100% estático** (HTML5 + CSS + JS puro) — não precisa de build (`npm run build`), roda direto na borda da Cloudflare com altíssima velocidade e pontuação excelente de Core Web Vitals, SEO e GEO.

## Opção 1 — Upload direto pelo painel da Cloudflare (mais fácil)
1. Acesse o painel da Cloudflare (`dash.cloudflare.com`) → **Workers & Pages** → **Create** → aba **Pages**.
2. Escolha **Upload assets** (Direct Upload).
3. Dê um nome ao projeto (ex.: `renda-real`) e clique em **Create project**.
4. Envie este arquivo `.zip` (ou arraste os arquivos descompactados).
5. Clique em **Deploy site**. Pronto! Seu site estará no ar em segundos.

## Opção 2 — Via Wrangler CLI
```bash
npx wrangler pages deploy . --project-name=renda-real
```

## Checklist antes de divulgar
1. **Troque o domínio:** faça uma busca e substituição global por `https://rendareal.com.br` pelo seu domínio real em todos os arquivos (`*.html`, `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`).
2. **Conecte seu domínio próprio** em *Pages → Custom domains*.
3. **Cadastre o sitemap** no **Google Search Console** e no **Bing Webmaster Tools**: `https://seudominio.com.br/sitemap.xml`.
4. **Confira o `llms.txt`** no ar em `https://seudominio.com.br/llms.txt` — ele ajuda mecanismos de IA (ChatGPT, Perplexity, Gemini) a entender e citar suas fórmulas e guias.
5. **Adicione Analytics leve** (opcional): Cloudflare Web Analytics (gratuito e sem cookies) pelo próprio painel da Cloudflare.
