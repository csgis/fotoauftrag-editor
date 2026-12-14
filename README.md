# Fotoauftrag-Editor

Web form of the Landesamt für Denkmalpflege Baden-Württemberg for photo orders
(Fotoaufträge). It checks the entries and downloads them as a CSV file, e.g.
`Foto_2026_0123_MaxMustermann_27_10_2026.csv`.

Live: https://csgis.github.io/fotoauftrag-editor/

## Usage

```bash
npm install
npm run dev                    # development server
npm run build                  # build -> dist/ (relative paths, runs in any folder)
npm run build:gh-pages         # same, plus 404.html and .nojekyll for GitHub Pages
npm run thesauri:datierungen   # data/thes_datierung.csv -> public/thesauri/datierungen.json
```

The form fields are defined in `src/config/schemes/fotometadaten.config.js`.
The filename format is defined in `src/config/doc.config.js`.
