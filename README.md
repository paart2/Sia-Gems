# Sia Gems

An enquiry-first fine jewellery website and catalogue. The application uses React and Vite, with Express serving production pages and client service forms.

## Local development

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Vite proxies form requests to Express on port 5000. The contact page lists the business email address when forms are unavailable.

```sh
npm run lint
npm run build
npm start
```

The production server defaults to http://localhost:5000. The build creates crawlable HTML, the sitemap, and the static media in `dist/`.

## Production

Set environment values using the production host or a local `.env` copied from `.env.example`. Run `npm ci`, `npm run build`, then `npm start` on a Node host. Route HTTPS traffic for siagems.com to the configured `PORT`. Deploy the application with `dist/` and `src/data/catalogue.json`, which the enquiry server uses to look up product titles and references. Keep the Express service available for `/api/*` if the static files are served separately.

| Setting | Purpose |
| --- | --- |
| `PORT` | Express port. Defaults to `5000`. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE` | Mail relay host, port, and dedicated TLS setting. Defaults are port `587` and `false`. Set `true` for a relay that expects TLS on connection, typically port 465. |
| `SMTP_USER`, `SMTP_PASS` | Mail relay credentials where authentication is required. |
| `ENQUIRY_FROM` | Sender address authorized by the relay. |
| `ENQUIRY_TO` | Client service inbox. Defaults to `info@siagems.com`. |
| `VITE_WHATSAPP_NUMBER` | Optional verified company WhatsApp number with country code, configured at build time. |

Contact, product enquiry, bespoke design, and warranty forms report success only when the configured mail relay accepts the message. For local Gmail testing, enter the app password after `SMTP_PASS=` in the root `.env` file. Restart Express after editing the file. Keep the production SMTP account, sender and recipient in the hosting provider’s server environment variables.

Run `npm run mail:verify` to check the configured SMTP connection and authentication without sending a message. To check real delivery, submit a clearly labelled test enquiry and check the destination inbox, including Spam. SMTP acceptance confirms the relay accepted the email for processing.

## Catalogue and imagery

The product catalogue contains the 111 published Sia Gems product records and all 32 published collection categories. Product URLs retain their original slugs. Product titles, descriptions, and specifications come from the public WooCommerce catalogue, and the galleries use locally stored source photography. The gemstone journal and homepage use editorial illustrations for loose stones and lighting comparisons. The contact listing publishes `info@siagems.com`. Configure WhatsApp after confirming the business number.

`node scripts/import-catalogue.mjs` refreshes the catalogue from the public source while the WooCommerce API is available, using `curl`. Review source changes and publish a new build after an import. The privacy, shipping, terms, and returns pages carry the published policy copy for owner review before launch.

