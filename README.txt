SJAC website

Open: double-click index.html (internet needed for React, Tailwind, fonts and 3D).
Publish: upload everything in this folder to your web host.
WhatsApp number: edit NUM in js/app.js.
Products and prices: edit the DATA list in js/app.js.
Photos: replace files in images/ using the same names.
src/app.jsx is the readable source. After changing it, rebuild with:
  npx esbuild src/app.jsx --outfile=js/app.js
