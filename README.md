# Visite turistiche con Michela

Sito statico di www.visiteturisticheconmichela.it, pubblicato con GitHub Pages.

- Stessi percorsi del sito WordPress precedente (`/`, `/chisono/`, `/itinerari/`, `/altri_itinerari/`, `/tariffe/`, `/calendario/`, `/altri_luoghi/`) e stesso `sitemap.xml`.
- Testi copiati alla lettera dal sito originale; immagini originali negli stessi percorsi `/wp-content/uploads/...`.
- Grafica: brandbook 6 "Blu, evoluzione"; copertina della home: Busseto di notte (`assets/img/copertina.jpg`).
- Caratteri Inter e Playfair Display ospitati in locale (nessuna chiamata a Google Fonts), nessun cookie.

## Passaggio del dominio
1. Settings → Pages → Custom domain: `www.visiteturisticheconmichela.it` (crea il file CNAME).
2. DNS: `www` CNAME verso `pxcalleg.github.io`; dominio nudo con record A verso 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153. Non toccare i record MX.
3. Quando il certificato è pronto: attivare "Enforce HTTPS".
