# ysmund-site

De openbare website van **Ysmund: The Dark Beacon**, op https://ysmund.app. Het spel zelf staat in de repo `ysmund`.

- `public/`: de hele site. Gewone HTML, CSS en een klein beetje JavaScript, zonder bouwstap.
- `public/_headers`: regels voor Cloudflare (veiligheid en bewaren van beelden en letters).
- `hosting/site.json`: instellingen voor Cloudflare.
- `.github/workflows/cloudflare.yml`: zet `public/` online na elke merge naar `main`.

**Zelf bekijken:** `npx wrangler dev --config hosting/site.json`

**Secrets** (Settings > Secrets and variables > Actions): `CLOUDFLARE_API_TOKEN` en `CLOUDFLARE_ACCOUNT_ID`.

**Afspraken:** Brits Engels, geen link naar het spel zolang er "Coming soon" staat, en geen beloftes over prijs, datum of leeftijd die nog niet vastliggen. Andere plaatsen dan Ysmund krijgen geen naam, beeld of uitleg, ook niet in schermafbeeldingen. De teksten van de Sunken Quay komen uit hoofdstuk 1.
