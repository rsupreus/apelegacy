# Ape Legacy Transport, LLC website

A plain HTML, CSS and JavaScript site. There is nothing to install or build:
open `index.html` in a browser, or upload the whole folder to any web host.

| To change | Edit |
| --- | --- |
| Services | `data/services.js` |
| Licensing and insurance documents | Put files in `documents/`, then list them in `data/credentials.js` |
| Contact details and page text | `index.html`, `credentials.html` |
| Colours, fonts and layout | `css/styles.css` |
| Quote form behaviour | `js/main.js` |
| Logo | `assets/logo.png` and `assets/logo.webp` (transparent, for dark backgrounds) |
| Browser tab icon | `assets/icon.png` |

The quote form opens the visitor's own email app with the request filled in.
The address it uses is the `data-to` value on the form in `index.html`.

Fonts (Josefin Sans and Barlow) are included in `assets/fonts` with their licences.
