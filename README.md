# Cinematic Website

Deutschsprachige, scrollbare Agenturseite. Der Arbeitsname steht nur in `src/config/site.ts`.

## Name und Kontakt ändern

In `src/config/site.ts`:

- `name` — erscheint in Navigation, Hero, Titel und Footer
- `contactEmail` — sobald gesetzt, öffnet das Formular ein Mailto
- `contactPhone`, `location` — optional

`index.html` zieht Titel und Beschreibung beim Build und im Dev-Server aus derselben Konfiguration.

## Entwicklung

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## Inhalt

Alle sichtbaren Texte liegen in `src/content/de.ts`. Die Beispielblöcke sind als illustrativ gekennzeichnet und enthalten keine Kundennamen oder Kennzahlen.

Die Landschaftsszenen liegen unter `public/illustrationen/`. Beim Scrollen wechselt die Seite von der Hügelkette über Streuobstwiese und Bachtal in den Nebel und weiter zum Aussichtsturm. Der Nebel verdichtet und lichtet sich mit der Scrollposition.
