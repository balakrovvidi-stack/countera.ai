Countera website, complete site, 11 Dec 2026

This folder is the whole countera.ai website. Upload everything in it to the
web root of countera.ai, keeping the folder structure and overwriting existing files.
Nothing on the server needs to be deleted.

What changed since the current live site:
  privacy.html (NEW)   Privacy Policy page; legal entity is Artha Retail Solutions Corporation.
  Every page           Legal entity updated from "Artha, Inc." to Artha Retail Solutions
                       Corporation; footer Privacy links now open privacy.html.
  products.html (NEW)  The Products page: eleven AI-native products, each integrating
                       with the Countera Platform Core or any other ERP.
  Every page           Mobile menu now opens and closes on phones, and the menu has a
                       new "Products" link.
  sherpa.html          New "Guides" section with 16 store guides.
  sherpa/guides/       NEW folder, 16 PDF guides linked from the Sherpa page.
  pricesentry.html     New "PriceSentry in 84 seconds" video section.
  pricesentry-explainer.mp4, pricesentry-explainer-poster.jpg  NEW, the video and its poster.
  sitemap.xml          Now lists products.html.

Unchanged files are included so the folder is a complete copy of the site:
  sherpa/manual.html, manual.css, manual.js, Countera_Store_Story_v2.mp4,
  story-poster-v2.jpg, forms.js, logo.png, favicons, robots.txt.

The server should keep serving /sherpa from sherpa.html, as it does today.

After uploading, check on a phone:
  https://countera.ai/products.html : tap the menu icon, then Products
  https://countera.ai/sherpa : open one of the guides
  https://countera.ai/pricesentry.html : play the video
