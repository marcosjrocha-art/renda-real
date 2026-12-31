# Renda Real

Site estático de educação financeira prática para **autônomos, motoristas de app, entregadores, MEIs e professores**: quanto sobra de verdade, salário fixo × renda variável, crédito consignado e ferramentas (calculadoras de motorista e consignado).

- 🌐 Publicação: **Cloudflare Pages** (projeto `renda-real`) — arquivos em `public/`, sem build.
- 🔎 SEO/GEO: sitemap.xml, robots.txt com bots de IA liberados, `llms.txt`/`llms-full.txt`, Open Graph e dados estruturados.
- 📄 Instruções originais do pacote: [`README-DEPLOY-CLOUDFLARE.md`](README-DEPLOY-CLOUDFLARE.md).

## Deploy

```bash
npx wrangler pages deploy public --project-name=renda-real --branch=main
```

> Pendente quando houver domínio próprio: trocar `https://renda-real.pages.dev` pelo domínio final nos arquivos (canonicals, OG, sitemap, robots, llms) e conectar em Pages → Custom domains. Depois, cadastrar o sitemap no Google Search Console e no Bing Webmaster Tools.
