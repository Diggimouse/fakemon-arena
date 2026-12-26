# fakemon-arena

Spiel: https://diggimouse.github.io/fakemon-arena/

Das ganze Spiel steckt in `index.html`. GitHub Pages veröffentlicht jede Änderung auf `main` automatisch.

## Welt
- Das erste selbst erstellte Fakemon gehört sofort dem Spieler. Jedes weitere lebt danach in der Welt und muss gefangen werden. Diese Regel steht in `FREE_STARTS`.
- Wilde Fakemon sind eigene ungefangene, von Mitspielern freigelassene (Datenbankpfad `community`) und die eingebauten aus `COMMUNITY`. Der erste Typ bestimmt das Gebiet (`ZONES`).
- Eigene ungefangene Fakemon erscheinen immer auf Level 1.
- In jedem Gebiet steht eine Arena (`GYMS`). Sechs Orden öffnen die Liga. Leiter nehmen einmal am Tag eine Revanche an.
- In der Welt kämpft jedes Fakemon höchstens mit dem Budget seiner Stufe (`capMon`, `CAP`). Gespeicherte Werte bleiben unverändert, im Freien Showkampf der Lobby gelten sie weiterhin voll.
- `epNeed` und `epGain` bestimmen, wie schnell Fakemon leveln.

## Figuren, Effekte und Ton
- `Soft` und `Puppet` legen jedes Bild auf ein weiches Gitter (WebGL). So atmen und schwingen auch hochgeladene Bilder. Ohne WebGL bewegt sich das Bild als Ganzes, bei „Bewegung reduzieren“ steht es still.
- `particles` zeichnet die Attacken, `backdrop` die Landschaft im Kampf, `paintWelt` die Karte. Tag und Nacht folgen der Uhr des Geräts (`nightness`).
- `Sound` erzeugt Musik, Effekte und Rufe im Browser. Es gibt keine Tondateien.

## Spielstand
- Im Browser: `fakemon.v1` (Bestand), `fakemon.welt` (Ungefangene, Herkunft, KP, Bälle, Orden), `fakemon.pos` (Standort), `fakemon.cloud` (Sicherungscode), `fakemon.hide` (Ausgeblendetes), `fakemon.ton`.
- Online: `Cloud` sichert den Stand unter `saves/CODE`. Der zwölfstellige Code ist der einzige Schlüssel, wer ihn kennt, kann den Stand laden und überschreiben.

## Melden
Meldungen stehen unter `reports/EINTRAG/SPIELER`. Ab drei Meldungen blendet das Spiel ein freigelassenes Fakemon für alle aus. Aus der Datenbank löschen kann es nur der Erschaffer oder jemand in der Firebase-Konsole.

## Datenbankregeln
`database.rules.json` wird nicht automatisch übernommen. Nach einer Änderung den Inhalt in der Firebase-Konsole unter Realtime Database, Regeln einfügen und veröffentlichen. Mit älteren Regeln läuft das Spiel weiter, es fehlen dann nur die neuen Teile: ohne `world` die Live-Treffen, ohne `saves` die Online-Sicherung, ohne `reports` das Melden.

Wer Kampfregeln ändert, die auch in Online-Duellen gelten, erhöht `ENGINE_V`.
