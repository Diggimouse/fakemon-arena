# fakemon-arena

Spiel: https://diggimouse.github.io/fakemon-arena/

Das ganze Spiel steckt in `index.html`. GitHub Pages veröffentlicht jede Änderung auf `main` automatisch.

## Welt
- Das erste selbst erstellte Fakemon gehört sofort dem Spieler. Jedes weitere lebt danach in der Welt und muss gefangen werden. Diese Regel steht in `FREE_STARTS`.
- Wilde Fakemon sind eigene ungefangene, von Mitspielern freigelassene (Datenbankpfad `community`) und die sechs Beispiele aus `COMMUNITY`. Der erste Typ bestimmt das Gebiet (`ZONES`).
- Eigene ungefangene Fakemon erscheinen immer auf Level 1.
- Spielstand: `fakemon.v1` (Bestand), `fakemon.welt` (Ungefangene, Herkunft, KP, Bälle), `fakemon.pos` (Standort).

## Datenbankregeln
`database.rules.json` wird nicht automatisch übernommen. Nach einer Änderung den Inhalt in der Firebase-Konsole unter Realtime Database, Regeln einfügen und veröffentlichen. Ohne den Abschnitt `world` läuft das Spiel weiter, Mitspieler sehen sich aber nicht live in der Welt.

Wer Kampfregeln ändert, die auch in Online-Duellen gelten, erhöht `ENGINE_V`.
