# fakemon-arena

Spiel: https://diggimouse.github.io/fakemon-arena/

Das ganze Spiel steckt in `index.html`. GitHub Pages veröffentlicht jede Änderung auf `main` automatisch.

## Welt
- Das erste selbst erstellte Fakemon gehört sofort dem Spieler. Jedes weitere lebt danach in der Welt und muss gefangen werden. Diese Regel steht in `FREE_STARTS`.
- Wilde Fakemon sind eigene ungefangene, von Mitspielern freigelassene (Datenbankpfad `community`) und die eingebauten aus `COMMUNITY`. Der erste Typ bestimmt das Gebiet (`ZONES`).
- Eigene ungefangene Fakemon erscheinen immer auf Level 1.
- In den sechs Gebieten rund um Startheim steht je eine Arena (`GYMS`). Sechs Orden öffnen die Liga. Leiter nehmen einmal am Tag eine Revanche an.
- In der Welt kämpft jedes Fakemon höchstens mit dem Budget seiner Stufe (`capMon`, `CAP`). Für selbst erstellte gilt in jedem Kampf der engere Rahmen, siehe unten. Gespeicherte Werte bleiben unverändert.
- Das höchste Level ist `MAXLV` (150). `epNeed`, `epGain` und `epLohn` bestimmen, wie schnell Fakemon leveln. Der Bedarf wächst schneller als der Lohn: Auf Level 10 braucht es rund anderthalb Siege gegen gleich starke wilde Fakemon für ein Level, auf Level 50 rund drei, auf Level 100 fast sechs und kurz vor 150 acht. In der Welt gibt ein Sieg das Anderthalbfache, gegen Trainer, Arenen und in Missionen noch mehr. Ab Level 15 steigt der Lohn mit dem Level des Gegners. Wer nur zusieht, geht ohne EP-Teiler leer aus.
- In freien Kämpfen unter „Kämpfen“ zählt ein Gegner höchstens zwei Level über dem eigenen Fakemon, und eine Niederlage bringt fast nichts. Sonst wäre der Fairness-Modus ein Aufzug nach oben.
- Tagesfragen und Revanchen richten sich nach `dayKey`. Die Zeit dafür liest `Uhr` aus der Antwort des Servers, der die Seite ausliefert. Nur ohne Antwort gilt die Uhr des Geräts.
- Gegner: `aiChoose` nimmt meist die stärkste Attacke, wilde Fakemon handeln in drei von zehn Runden nach Gefühl. Arenaleiter spielen mit `denke` jede Möglichkeit mehrmals zu Ende, ohne deine Wahl zu kennen. In `GYMS` stehen dafür eigene Attacken (`team`, `:2` = zweimal einsetzbar), `klug` (Anteil der durchdachten Runden), `traenke`, `gern` (Lieblingsattacken), `taktik` und `tipp` für die Anzeige und Zurufe in `ruf`. Eingestellt ist das auf rund die Hälfte gewonnener Kämpfe mit einem zufälligen Dreierteam auf dem Level des Leiters.
- Gegenstände stehen in `ITEMS`, die Vorräte in `W.items`. `mitItem` wendet sie vor der Runde an, danach setzt die Seite aus. Das geht nur in Kämpfen der Welt (`state.tasche`), gegen Trainer höchstens `TASCHE_MAX`-mal. Online-Duelle kennen keine Gegenstände, darum bleibt `ENGINE_V` gleich.
- Der Beleber (`bluete`, früher Weckblüte) weckt ein erschöpftes Fakemon mit halber Kraft. Er kostet 5000 Münzen, vor dem Kauf fragt der Laden nach. Im ganzen Spiel gibt es rund sechzehn Stück zu gewinnen oder zu finden, dazu mit kleiner Chance bei Wüstentrainern (`lootOf`). Wer neue Belohnungen einbaut, sollte sparsam damit bleiben.
- Eine Niederlage gegen Trainer oder ein ganz erschöpftes Team kostet `verlust()`. Kämpfe der Geschichte und mit Linde kosten nichts.
- Jeder Sieg bringt Münzen (`PAY`, `lootOf`), Trainer, Arenaleiter und Mitspieler geben dazu Fangbälle. Der Laden (`shopSheet`, in Startheim, Muschelhafen und der Oase) verkauft Bälle zu den Preisen in `PACKS` und Gegenstände aus `ITEMS`. Neue Spieler starten mit `BALLS` Fangbällen und `COINS` Münzen. Die Heilstation heilt nur noch.
- Trainer und Arenaleiter zahlen einmal am Tag. Ein Mitspieler zahlt im Duell einmal am Tag voll, danach wie ein wildes Fakemon.

## Osten
- Die offene Welt ist `MW` × `KH` (120 × 56) Felder gross. Alles ab Spalte `OST` ist der Osten: Muschelhafen, Perlenstrand, Windfelder, Nebelmoor, Frostgipfel, Glutkrater und Sternengarten. Gebaut wird er in `osten`, nach allem anderen, damit im Westen jedes Feld an seinem Platz bleibt. Alte Spielstände merken sich ihren Ort in Feldern, darum darf sich dort nichts verschieben.
- Der Osten hat keine Arenen. In `ZONES` steht statt `t` die Liste `wer`: Wer einen dieser Typen hat, lebt dort im Gras. Eigene ungefangene und von Mitspielern freigelassene Reihen haben ihre Heimat weiter im Westen (`habitat`), `gast` nennt eingebaute Reihen, die sich zusätzlich in einem Gebiet wohlfühlen.
- Jedes Gebiet im Osten ist gesperrt, bis die Mission davor geschafft ist, siehe „Missionen im Osten“.
- Heilstation, Laden und Heim gibt es auch in Muschelhafen (`naechstes`, `hausOrt`). Wer schon dort war (`hafen` in `W.fund`) und im Osten verliert, wacht dort auf (`blackout`).
- `DEKO` stellt einzelne Dinge wie Schirme, Boote und Kisten auf, `MUEHLEN` die Windmühlen. Gesas Mühle dreht sich erst nach ihrer Mission.
- Neue Zeichen in `MAP`: `S` Steg, `v` Lava, `q` Platz für etwas aus `DEKO`, um das man herumläuft. `OSTWEG` merkt sich die neuen Wege im Westen, damit feste Trainer dort ihren alten Platz behalten.

## Missionen im Osten
- `MISSION` nennt die acht Missionen in ihrer Reihenfolge und das Gebiet, das jede öffnet: Ebba (Muschelhafen), Mette (Perlenstrand), Krall (Windfelder), Gesa (Nebelmoor), Walda (Frostgipfel), Yuna (Glutkrater), Esse (Sternengarten) und zuletzt Cosmo. Text, Lohn und empfohlenes Level (`lv`) stehen in `AUFGABEN`, dort sind Missionen an `m` zu erkennen.
- Die Sperren stehen in `SPERREN`. `orden` prüft bei ihnen `geschafft(…)` statt eines Ordens. `offenes` verlangt im Osten die ganze Kette, ein Gebiet ist also erst offen, wenn auch alle davor offen sind. Ein Zaun mit Tor trennt Hafen und Strand.
- Den Fortschritt speichert `W.serie`: 0 = noch nicht erzählt, 1 = angenommen, darüber je nach Mission, `voll` = geschafft. `W.quests` bleibt wie bei allen Aufgaben 1 (offen) oder 2 (belohnt).
- Die Prüfungen: `serieBiss` (drei Bisse am Stück), `briefeLegen` und `laufTakt` (Briefe gegen die Zeit, die Uhr richtet sich nach dem kürzesten Weg und wird nach jedem Fehlversuch grosszügiger), `mahlwerk` (vier Räder, vier Hebel in `HEBEL`), `laternenFolge` und `zettel` (Rätsel, je Trainername eine eigene, eindeutige Lösung), `gipfelAbbruch` (Yunas drei Kämpfe ohne Heilung) und `schmieden` (drei Schläge im richtigen Moment). `mahlwerk` und `schmieden` lassen sich unterbrechen und beginnen dann von vorn.
- Die Gegner stehen in `KAMPF`, die Wächter des Erzes in `FUNDE.….wache`. `missionKampf` startet den Kampf, eine Niederlage kostet keine Münzen. Eingestellt ist das auf rund 40 bis 80 % gewonnener Kämpfe mit einem zufälligen Team auf dem empfohlenen Level.
- Spielstände aus der Zeit vor den Missionen beginnen die Kette bei Ebba (`normMission`). Wer gerade im Osten stand, steht danach neben ihr (`heimholen`). Alles Gefangene und Gewonnene bleibt.

## Wüste
- Hinter dem Sonnentor in der Alten Ruine liegt die zweite Welt: Oase Palmenruh, Singende Dünen, Kaktustal, Salzsee, Echo-Canyon, Sturmplateau, Tal der Könige und Sonnentempel. Sie belegt auf der Karte die Zeilen `WY` bis `MH` und die ersten `WB` Spalten, unter den geheimen Orten. In `ZONES` tragen ihre Gebiete `wueste`. `reich` und `reichVon` sagen, in welchem abgeschlossenen Teil der Karte etwas liegt, `torNach` nennt das Tor dorthin, und `raus` führt zuerst hindurch, wenn ein Ziel auf der anderen Seite liegt.
- Das Tor (`SPERREN.sonnentor`, Fenster `torSheet`) öffnet sich für Champions mit mindestens zwei selbst erstellten Fakemon. `eigeneReihen` zählt sie: Jede Reihe zählt einmal, egal wie viele Stufen sie hat, und es genügt, sie erstellt zu haben. Gefangene Fakemon anderer Spieler, eingebaute und Floria zählen nicht. Einmal offen, bleibt es offen. `torRuf` ist die Szene, in der Valerian jeden Champion darauf hinweist, auch wer es schon vor der Wüste war. Für Champions geht der Weg in die Wüste der Geschichte vor: `nextGoal` zeigt zuerst das Tor, der offene Schritt der Geschichte steht unter „Aufgaben“. `torTipp` weist im Fenster der Liga und bei den Orden darauf hin. Fehlt nur noch das Finale mit Florajestät (`finale`), nimmt Valerian auch am selben Tag noch einmal an.
- Die sechs Wüstenarenen und die Wüstenliga stehen wie alle anderen in `GYMS`. `WARENEN` nennt die sechs, `LIGEN` alle Ligen, `wOrden` zählt die Wüstenorden, `wChamp` sagt, ob Zahra besiegt ist. Die Level steigen von Gebiet zu Gebiet gleichmässig von 48 bis 150. Zahra tritt nur mit Fakemon auf `MAXLV` an. `reif` sagt, ab welchem Level ein Ziel ohne den Rat zum Trainieren erscheint. Wilde Fakemon bringen ab Level 50 nicht mehr Münzen.
- Es gibt drei Championstitel (`TITEL`), einen je Welt. Wer alle sechs Arenaleiter und danach den Champion dieser Welt besiegt, trägt ihn. `titelHtml` zeigt sie über den Orden, `titelZahl` zählt sie.
- In der Wüste sind auch die Trainer eine Hürde: Ein Arenaleiter kämpft erst, wenn alle Trainer seines Gebiets besiegt sind, und Samira wartet auf die beiden in der Oase. `offeneTrainer` nennt, wer noch fehlt, `huerden` und `huerdenHtml` zeigen es im Arenafenster. Ist der Orden schon gewonnen, fehlt niemand mehr. Neue Trainer in der Wüste zählen von selbst mit.
- `WUESTE` nennt die elf neuen Reihen und ihre Gebiete. Sie erscheinen nur in der Wüste (`heiss`). Der Pokédex zählt sie mit.
- Zehn Missionen führen durch die Wüste (`MISSION2`, zusammen mit dem Osten in `MISSIONEN`), sieben davon öffnen das nächste Gebiet. Sperren, Fortschritt und Kämpfe funktionieren wie im Osten. Die Prüfungen: drei Kamelots suchen (`KAMELE`, eines will eine Heilbeere, eines wird belagert, eines läuft dreimal weg, `momoRennt`), Fährten lesen (`faehrten`), Reaktionsduell (`highNoon`), das echte Kamelot am Schatten erkennen (`fataMorgana`), Töne nachspielen, zuletzt rückwärts (`echoLied`), fünf Blitzableiter im Gewitter (`sturmStart`, `sturmTakt`) und zwei Spiegelrätsel (`spiegelgrab`). Die Rätsel in `KAMMERN` haben genau eine Lösung, neue bitte durchrechnen.
- Auf dem Sturmplateau stehen vor Blixas Arena drei Sturmprüfungen mit zusammen zwölf Kämpfen (`REIHEN`): drei bei Malika, vier bei Kasim, fünf bei Tamar. Die Kämpfe einer Prüfung kommen am Stück. Dazwischen verschnauft nur, wer noch wach ist (`RAST`), Umgefallene weckt allein ein Beleber. Eine Niederlage, ein Trank, die Heilstation oder das Verlassen des Plateaus beginnt die Prüfung von vorn (`reiheAbbruch`). Vor Tamars letztem Kampf muss das ganze Team wach sein (`alle`). `reiheSheet` ist das Fenster vor jedem Kampf. Wer Blixa besiegt hatte, bevor es die Prüfungen gab, kann sie freiwillig nachholen (`offeneMission`).
- `wuestenZiel` bestimmt das nächste Ziel: in der Wüste und nach dem Tor immer abwechselnd Mission, Trainer und Arena, zuletzt Zahra. Die Karte (`mapSheet`) hat für die Wüste ein eigenes Blatt mit eigenem Luftbild (`karte2`).
- Heilstation, Laden und Heim gibt es auch in der Oase. Wer in der Wüste verliert, wacht dort auf.

## Immergrün
- Dritte Welt hinter dem Blättertor im Sonnentempel: Moosheim, Blütenmeer, Pilzwald, Bambushain, Lianendschungel, Seerosensumpf, Dornenwald, Weltenbaum. Sie liegt ab Zeile `GY` auf derselben Karte. `ZONES[k].gruen` kennzeichnet ihre Gebiete, `fern` alles außerhalb der ersten Welt, `FERN` beschreibt beide fernen Welten und `weltAt(y)` sagt, in welcher man steht.
- Das Tor (`SPERREN.blaettertor`, Fenster `blattSheet`) öffnet sich für den Champion der Wüste mit mindestens vier selbst erstellten Fakemon (`eigeneReihen`).
- **Kein Feuer im Kampf:** `kuehl(m)` sagt, wer kämpfen darf, `aufgebot()` ist das Team ohne Feuer-Fakemon. Alle Kämpfe in Immergrün nehmen `aufgebot()`. Feuer-Fakemon laufen mit und zeigen „Pause“. Besteht das Team nur aus Feuer, erklärt `feuerSheet` das, das Ziel heißt „Team ändern“, und das Tor lässt so niemanden hinein. Neue Kampfarten müssen deshalb `aufgebot()` statt `team()` verwenden.
- Sechs Arenen (`GRUENARENEN`) und die Pflanzenliga (`weltbaum`) stehen in `GYMS`, `LIGA` nennt je Liga Name und Orden. Jeder Orden öffnet das nächste Gebiet (`KETTE3`, `SPERREN` hecke bis rindentor), Trainer sind wie in der Wüste eine Hürde. Reihenfolge in `GYMS` und Reihenfolge der Abzeichen in `bilder/orden.webp` gehören zusammen.
- Das Höchstlevel bleibt `MAXLV` = 150. Schwieriger wird es durch abgestimmte Teams, klügere Gegner und die Feuer-Regel.
- `GRUEN` verteilt die zwölf neuen Reihen (16 Fakemon, Nummern 280 bis 295) auf die Gebiete. Sylvahorn ist legendär (`SELTART` 5), lebt nur am Weltenbaum und kommt dort etwa bei jeder sechzigsten Begegnung. Kein Trainer hat es, nur Linnea und die Urwurzel.
- Acht freiwillige Nebenmissionen (`MISSION3`): Blumen gießen (`kanneStart`, `kanneTakt`), Paare finden (`bienenkoerbe`), Pilze sortieren (`pilzkorb`), Turm bauen (`bambusturm`), getarnte Blattoleons (`FUNDE` mit `busch`), Seerosen (`seerosenHuepfen`), vier Kämpfe am Stück (`REIHEN.hagen`) und nach dem Titel die Urwurzel (`KAMPF.iris`).
- `gruenZiel` bestimmt das nächste Ziel, `blattRuf` ruft neue und bestehende Wüstenchampions zum Tor. Häuser und Schmuck der Nachbarwelt blendet `hierDa` aus.

## Angeln
- Wasser-Fakemon (`istNass`, einer der Typen ist Wasser) erscheinen nie im hohen Gras, sie beissen nur an der Angel. `FISCH` nennt für die eingebauten Reihen die Gewässer. Eigene und von Mitspielern freigelassene beissen überall, sonst müsste man raten, wo sie sind.
- Die Angel ist der Lohn von Heins Aufgabe am Spiegelsee, dem Gebiet der dritten Arena (`AUFGABEN.hein`, drei Fundstücke am Ufer). Sie braucht kein eigenes Speicherfeld: `hatAngel` schaut, ob die Aufgabe erledigt ist.
- `angeln` wirft aus, sobald jemand am Ufer steht und A drückt oder aufs Wasser tippt (`zumWasser`). `W.angel` ist der laufende Wurf, `angelTakt` führt ihn in jedem Bild weiter, `anschlag` zieht an. Der Schwimmer zuckt manchmal nur. Wer dann zieht, ist zu früh. Taucht er unter, bleibt gut eine Sekunde, beim allerersten Mal zweieinhalb.
- `pickFisch` wählt, was beisst. Der erste Fisch ist ein eigenes Wasser-Fakemon oder Karpfino. Manchmal hängt stattdessen ein Fundstück am Haken (`FUSCH`).
- Die Fischerhütte in Muschelhafen zeigt, was wo beisst (`fischSheet`).

## Team und Heim
- Bis zu `TEAM_MAX` (sechs) Fakemon sind dabei (`S.team`), alle anderen wohnen im Heim (`imHeim`), das in Startheim, in Muschelhafen und in der Oase steht. Dafür gibt es keinen eigenen Speicher: Im Heim ist, wer zum Bestand gehört und nicht im Team steht. Ältere Spielstände brauchen darum keine Umstellung.
- `teamSheet` zeigt beides. Holen und ablegen geht nur im Dorf (`zuHause`), am Haus oder über das Team oben links. Unterwegs lässt sich nur die Reihenfolge ändern. Im Heim erholen sich Fakemon von selbst.
- Ein Fang kommt ins Team, solange Platz ist, sonst ins Heim (`adopt`). `platzMachen` fragt, wer dafür nach Hause geht.
- In Online-Duellen tritt das ganze Team an (`TEAM_MAX`). `duellTeam` verkleinert die Bilder so weit, dass auch sechs eigene unter die 200 000 Zeichen passen, die `database.rules.json` je Team erlaubt.
- Arenaleiter bringen ab vier starken eigenen Fakemon gleich viele mit (`dazu`, Verstärkung in `GYMS.….mehr`), Trainer eines mehr. Stark ist, wer mindestens 80 % des gegnerischen Levels hat (`starke`), damit Fakemon im Training den Kampf nicht schwerer machen. Ohne Verstärkung wären die Arenen mit sechs Fakemon fast immer gewonnen.

## Andere Spieler herausfordern
- `Net` zeigt nach der Einführung jeden als online, der das Spiel offen hat, nur nicht beim Erstellen eines Fakemons (`worldNet`). `hierNeu` hält die Listen „Spieler online“ und „Gerade online“ aktuell.
- `greet` ist das Fenster eines Spielers. Es öffnet sich über die Liste, durch Antippen in der Welt aus jeder Entfernung, über den grünen Punkt auf der Karte und nach einem Duell. „Herausfordern“ nimmt die echten Level (`mode: 'welt'`), „Auf gleichem Level“ den Modus `fair` mit gleich vielen Fakemon auf beiden Seiten.
- `Net.challenge` legt das Duell an und schreibt die Anfrage nach `world/calls`, `Net.called` empfängt sie. Ist beim Empfänger ein Fenster offen, wartet die Frage, bis es zu ist, höchstens 45 Sekunden. Rufen sich zwei gegenseitig, tritt der mit der kleineren Kennung dem anderen bei.
- Wer in einem Duell gewinnt, bekommt Erfahrung nur für die Gegner, die wirklich besiegt sind. Sonst würde sich Aufgeben lohnen.

## Chat im Online-Duell

- `Chat` läuft vom Beginn des Duells, bis man die Arena verlässt, also auch noch auf der Ergebnisseite. Verlauf, Eingabefeld und Kurzworte (`CHATWORTE`, nach dem Kampf `CHATENDE`) stehen unter den Attacken. Neue Nachrichten erscheinen zusätzlich als Sprechblase im Kampfbild, auf anderen Seiten als Hinweis.
- Die Datenbankregeln sind dafür nicht geändert. Der Chat liegt neben den Runden: `turns/CODE/ch0`, `ch1` … gehört dem Gastgeber, `cg0`, `cg1` … dem Gast. Lesen darf man ein Fach erst, wenn man selbst etwas hineingelegt hat. Darum legt der Empfänger immer schon ein Zeichen in das nächste Fach (`hoeren`). Mitlesen können nur die beiden Spieler, `Online.cleanup` löscht alles nach einem Tag.
- Eine Nachricht hat höchstens `CHATLEN` Zeichen, ein Duell höchstens `CHATMAX` je Spieler, und es geht höchstens eine alle 0,7 Sekunden. Nach einem Neuladen liest `eigene` den Verlauf wieder ein.
- Der Knopf links neben dem Eingabefeld schaltet den anderen stumm. Wer jemanden ausgeblendet hat, sieht von Anfang an nichts von ihm.
- Hat der andere noch eine Fassung ohne Chat offen, fehlt sein Zeichen im ersten Fach. Dann steht im Chat, dass er die Seite neu laden muss (`versteht`).

## Erfahrung und EP-Teiler
- Der Levelunterschied zählt je Gegner (`epKluft`): bei gleichem Level 1, gegen Stärkere bis 1,6, gegen Schwächere bis hinunter zu 0,1. Verglichen wird das eigene Level jedes Fakemons mit dem des besiegten Gegners. Die Obergrenze verhindert grosse Sprünge durch einen einzigen Sieg. Bei Niederlagen gibt es keinen Zuschlag, im Fairness-Modus zählt der Unterschied nicht.
- EP und den Sieg für TM-Attacken bekommt nur, wer im Kampf war (`B.used` in `finish`). Wer eingewechselt wurde, zählt voll, die EP werden nicht geteilt.
- Der EP-Teiler (`ITEMS.teiler`) lässt zehn Kämpfe lang auch den Rest des Teams mitlernen, mit dem Anteil `TEIL`. `W.teiler` zählt die übrigen Kämpfe, jeder Kampf mit EP zieht einen ab. Mehrere verlängern die Wirkung. Steht dort -1, kam die Erklärung (`teilerNeu`) noch nicht.
- Solange der EP-Teiler wirkt, bekommt niemand EP, der am Ende des Kampfs keine KP mehr hat, weder Zuschauer noch Kämpfer (`fit` in `finish`). Den Sieg für TM-Attacken behalten Kämpfer. Ist das ganze Team erschöpft, wird kein Kampf abgezogen. Ohne EP-Teiler lernen auch erschöpfte Kämpfer.
- Es gibt ihn im Laden, bei jedem Orden, bei der täglichen Revanche, in einigen Truhen und als Pokédex-Belohnung. Den ersten bekommt jeder Spielstand geschenkt (`normItems`).
- Nach dem Kampf zeigt `xpAlle` die Erfahrung auf einer Seite, wenn mehrere gelernt haben. Einzeln erscheint nur, wer aufsteigt oder etwas lernt.
- Einsetzen lässt er sich im Beutel (`bagSheet`), beim Team (`teilerZeile`) und im Kampf (`taschenPanel`), dort kostet er keine Runde. Gegenstände, die eine Runde kosten, stehen in `KAMPFDINGE`.

## Entdecken
- `W.fund` ist die Liste von allem, was schon geöffnet, gefunden oder frei ist: Truhen (`TRUHEN`), Sperren (`SPERREN`), Fundstücke (`FUNDE`) und geheime Orte (`PLAETZE`). `hat` und `merke` lesen und schreiben sie.
- Die Karte hat unter der offenen Welt (`KH` Zeilen hoch) zwei abgetrennte Bereiche: Feenlichtung und Kristallhöhle. Sie sind Gebiete mit `geheim`, hinein führen nur die Tore in `TORE`. Die Kamera bleibt in ihrem Rand. Geheime Orte kommen beim Bau der Karte zuletzt (`stempel`), damit alles andere an seinem Platz bleibt.
- Sperren öffnen sich für immer, sobald jemand mit dem passenden Orden näher kommt (`oeffneSperre`). `ZUGANG` sagt, welche Sperre vor welchem Gebiet liegt. Wer beim Laden schon dahinter ist, behält den Weg (`alteWege`). Ein eigenes Fakemon wartet nie hinter einer Sperre (`ortVon`).
- Schnellreise: `W.orte` merkt sich besuchte Gebiete, `reiseFrage` prüft und fragt, `reiseOrt` nennt den Ankunftsort (vor der Arena, sonst auf der Strasse nahe der Mitte). Ältere Spielstände ohne `orte` bekommen ihre Orte aus Orden, Missionen und Geschichte (`normOrte`).
- Aufgaben stehen in `AUFGABEN`, ihr Stand in `W.quests` (1 angenommen, 2 erledigt). Lehrerin Ada fragt einmal am Tag nach der Typentabelle (`quiz`).
- Feste Trainer haben in `CPU` mehrere Sprüche. `W.siege` zählt, wie oft man sie besiegt hat, `spruch` wählt danach.
- Nach Änderungen an der Karte prüfen, ob jede Truhe, Person und jedes Fundstück erreichbar ist, auch ohne Orden.

## Sammeln
- **Seltene Farbe:** `funkelt` gibt einem von 64 wilden Fakemon `glanz: 1`, mit dem Glanzamulett einem von 32. Die Farbe entsteht beim ersten Anzeigen aus dem normalen Bild (`GLANZ` Farbton, Sättigung, Aufhellung je Bild, `faerbe`), es gibt also keine zusätzlichen Bilddateien. Hochgeladene Bilder bekommen den Farbton nach ihrem Typ. Werte und Attacken ändern sich nie.
- Beim eigenen Bestand steht `glanz` an der Reihe (`S.partners`), damit jede Stufe die Farbe behält. `matt` heißt: Der Spieler zeigt lieber die normale Farbe. Wer die Art schon hat, darf sie in der seltenen Farbe noch einmal fangen (`glanzNeu`), dann bekommt die vorhandene Reihe die Farbe und behält ihr Level.
- **Nacht:** `NACHTS` nennt die Fakemon, die nur von 20 bis 6 Uhr nach der Uhr des Geräts erscheinen, und ihre Gebiete.
- **Pokédex:** `DEX` sind alle mitgelieferten Fakemon. `W.dex` merkt je Bild 1 gesehen, 2 gefangen, 4 seltene Farbe. `dexAbgleich` trägt vor jedem Speichern nach, was jemand schon besitzt, darum füllt er sich auch bei alten Spielständen. `DEXLOHN` sind die Belohnungen, `W.dexlohn` zählt die abgeholten.
- **Als App:** `manifest.webmanifest` und die Symbole `bilder/app-*.png`. Es gibt absichtlich keinen Service Worker, damit niemand auf einer alten Fassung hängen bleibt. `Fassung` fragt höchstens alle zehn Minuten nach, ob auf dem Server eine neuere Datei liegt, und bietet dann „Neu laden“ an.

## Geschichte

- Abschnitt „8a. GESCHICHTE“ in `index.html`. Linde schenkt dir in Startheim eine Floria, danach führen drei Akte (`AKTE`) bis zur Sonnenkrone in der Liga. Die Geschichte hält das übrige Spiel nie auf.
- `W.story` liegt im Spielstand der Welt: `s` ist der Schritt (0 bis 8, Liste am Anfang des Abschnitts), `t` zählt, was Floria und du in dieser Stufe erlebt habt, `w` merkt sich die beiden Entscheidungen.
- Die Reihe `FLORIA` steht nicht im hohen Gras. Sie entwickelt sich nur, wenn Level und Vertrauen reichen. Was ein Blütenblatt öffnet, steht in `TATEN`, Dialog und Wahl der Entwicklungen in `MOMENT`.
- Alle Dialoge stehen in `TEXT`, das Kampfskript einer Arena in `GYMS.….skript` (vor dem Kampf, Zuruf beim Heilen, Zuruf bei sehr effektivem Treffer, Sieg, Niederlage). Eine Zeile passt bei 360 Pixel Breite in höchstens drei Textzeilen, ein Zuruf in zwei.
- `szene(zeilen, { akt, ort, mon })` spielt Zeilen mit Figur und Textbox ab.

## Einstieg und Bedienung
- Neue Fakemon entstehen auf einer Seite mit Bild, Name und Typ (`viewQuick`, Kennzeichen `quick` am Entwurf). `fillDraft` schlägt Werte, Attacken und Fähigkeit vor. „Anpassen“ und „Bearbeiten“ öffnen den ausführlichen Builder mit sechs Schritten.
- Alle drei Stufen einer Reihe entstehen in einem Zug. `S.draft` ist die Stufe, die gerade offen ist, `S.draft.mit` enthält die Entwürfe der anderen, `zuStufe` wechselt zwischen ihnen. „Fertig“ speichert alle zusammen, leere Plätze fallen weg. Was in einer Stufe fehlt (Name, Typ, Werte, Attacken), kommt aus `quelle`.
- Hat eine Stufe schon ein Bild, fragt `neuesFoto` nach, ob das neue Foto für eine freie Stufe ist oder das vorhandene ersetzt.
- Die Attackenliste zeigt zuerst „Deine Attacken“. `eigeneAttacken` sammelt sie aus allen selbst erstellten Fakemon, gefangene von anderen zählen nicht. Übernommen wird eine Kopie, spätere Änderungen gelten nur für das eine Fakemon.
- Wer ein Fakemon erst fangen muss, kann seine Stufen trotzdem schon ergänzen (`wildCards`). In `W.wild` stehen dann mehrere Einträge mit derselben `family`.
- Die Einführung läuft in der Welt mit (`W.tour`: 0 laufen, 1 ins Gras und fangen, 2 geschafft, 9 vorbei). `tourWild` wählt den ersten Gegner passend zum eigenen Typ, der Fangball trifft dabei immer. Trainer am Weg kommen nicht von selbst auf einen zu, man spricht sie mit A oder durch Antippen an (`talk`). Wer die Welt schon kannte, sieht die Einführung nicht.
- Die Figur läuft stufenlos in jede Richtung (`stride`, `walk`, Tempo in `SPEED`). Genauer Ort ist `W.P.px/py`; `W.P.x/y` ist das Feld darunter und gilt für Gras, Trainer, Spielstand und Netz. Wege (`pathTo`) sind Listen von Feldern.
- `nextGoal` bestimmt das eine Ziel, das in der Welt oben steht. Antippen läuft hin. Der Kasten öffnet sich bei einem neuen Ziel für ein paar Sekunden (`zielAuf`) und wird dann zur schmalen Zeile, der Pfeil rechts klappt ihn ganz ein (`zielklapp`).
- Rechts über dem A-Knopf liegen „Beutel“ und „Aufgaben“ (`aufgabenSheet`): nächstes Ziel, Aufträge, Missionen und Geschichte auf einem Blatt, mit „Hinlaufen“ (`zielVon`). Versteckte Fundorte verrät es nicht. Eine Zahl am Knopf zählt, was schon erfüllt ist.
- Meldungen (`toast`, `meldung`) liegen nie über Anzeigen: in der Welt unter dem Ziel, im Kampf zwischen den beiden Anzeigen, auf den Seiten unten. Ein Seitenwechsel räumt sie weg. `popover` hebt sie über offene Fenster.
- Ein wilder Kampf führt von selbst zurück in die Welt, EP und Münzen stehen dort kurz als Meldung (`epBand`). Ein Fenster gibt es nur bei Aufstieg, neuer Attacke, Fang oder Niederlage. `B.nach` hält die Knöpfe zurück, bis alles gezeigt ist.
- Kampftempo: `Tempo` und `kampfzeit` halbieren Bewegungen und Pausen, gespeichert in `fakemon.tempo`. Die Regeln bleiben gleich, Online-Duelle laufen immer normal.
- Oben links stehen Team, Fangbälle und Münzen (ab vier Fakemon in zwei Zeilen, Klasse `voll`), rechts Karte, Orden und Profil (`drawWHud`). Der Ring um das Profilbild zeigt die gewonnenen Orden. Mitspieler, Ton und Trainername liegen im Profil (`profilSheet`), „online“ steht nur in der Welt, wenn wirklich jemand da ist.
- Die Navigation hat drei Punkte. Zu „Kämpfen“ (`#lobby`) gehören `#computer`, `#freunde` und der laufende Kampf `#arena`.
- Im Kampf stehen nur KP, Attacke und Wirkung. Fairness, genaue Werte, Einsätze (AP), Verlauf und Schadensrechnung zeigt `battleSheet` unter „Details“.

## Rahmen für selbst erstellte Fakemon
- `rahmen(m)` bringt selbst erstellte Fakemon auf das Mass der eingebauten. `forMode` und `capMon` rufen es bei jedem Kampf auf, im Online-Duell auf beiden Geräten für beide Teams. Veränderte Spielstände helfen darum niemandem. `istEingebaut` erkennt eingebaute an Bild, Typ, Werten, Fähigkeiten und Attacken zusammen.
- `RAHMEN` wird beim Laden aus `COMMUNITY` und `FLORIA` berechnet: `sum` = 96 % (`FREI`) des Durchschnitts der Stufe, `stat` = höchster Einzelwert, `min` = üblicher tiefster Wert. Zurzeit 310, 415 und 505 Punkte. Werte unter `min` zählen als `min` (`punkte`), sonst gäbe man einen Angriff auf, den man nie benutzt. Neue eingebaute Fakemon verschieben den Rahmen, dann auch `ENGINE_V` erhöhen.
- Eine Stufe zählt erst ab Level 16 und 36 voll (`REIF`), die Stärke von Attacken und Heilung wächst mit dem Level (`WUCHT`, `HEILT`). `imZug` hält eigene Attacken in den Grenzen der Liste `MOVES`. Je eine Attacke mit fremdem Typ und eine, die heilt, zählt voll, und es wirkt eine Fähigkeit. Die Seltenheit spielt keine Rolle.
- Der Builder lässt nichts über dem Rahmen eingeben (`grenze`, `zuegeln`). Was schon so gespeichert ist, bleibt, bis jemand es ändert. Der Steckbrief zeigt unter „Balancing“, was im Kampf weniger zählt (`gekuerzt`).

## Wirkung der Attacken
- `wirkung(typ, fakemon)` sagt, wie eine Attacke auf ein bestimmtes Fakemon wirkt. Im Kampf immer diese Funktion nehmen: `effect` kennt nur die Typentabelle und weiss nichts vom Schweben.
- Schwebende trifft keine Boden-Attacke (`schwebt`). Bei eingebauten Fakemon steht das in `SCHWEBT`, je Bild. Bei selbst erstellten zählt das Feld `schwebt` je Stufe, der Haken steht beim Typ (`schwebtPick`). Fehlt das Feld, schweben nur Geister. So brauchen alte Spielstände keine Umstellung.
- `FEST` nennt die Typen, die ein Statusproblem nicht bekommen können (Drachen etwa verbrennen nie, Feuer trifft sie aber weiter schwach), `prallt` gilt für Status-Attacken vom Typ Elektro und Boden. Feuer taut Eingefrorene auf, und wer sich eingegraben hat, wird von physischen Boden-Attacken trotzdem getroffen.
- Kann keine Attacke dem Gegner schaden (`machtlos`), steht zusätzlich der Verzweifler zur Wahl. Gegner wechseln dann, wenn jemand im Team mehr ausrichtet.

## Bilder
- Alle Seiten teilen sich Farben, Karten und Schatten aus den Variablen in `:root` (`--karte`, `--kante`, `--wurf`, `--rot`). `skin(m)` gibt zu einem Fakemon die Typfarben und mit `--land` seine Landschaft. `hintergrund.webp` ist die unscharfe Wiese hinter allen Seiten, `orden.webp` enthält die vierzehn Orden in der Reihenfolge von `GYMS`.
- Der Ordner `bilder/` enthält fertige Bilder (WebP). In Kämpfen, Listen und Bildnissen haben Fakemon und Trainer glatte Flächen, gemalte Augen, zwei Lichtstufen und eine feine Kontur. `bild(name)` gibt den Pfad samt `STAND`. Wer ein Bild ändert, erhöht `STAND` (auch in den Bildadressen im CSS), sonst zeigt der Browser bis zu zehn Minuten lang alte Bilder mit neuen Ausschnitten, `pic(name)` lädt eines und behält es in `PIC`.
- Mitgelieferte Fakemon stehen in `BILD`, je drei Dateien: `name` (vorn), `name-r` (hinten), `name-z` (Augen zu). Fehlt eine Datei, erscheint die Zeichnung aus `ART`. Die gemalten Originale der Barbison-Reihe stehen in `PAINT` und springen genauso ein.
- Hochgeladene Bilder rechnet `plastik` im Browser in den Fakemon-Look um: Die Zeichnung bleibt erhalten und bekommt dasselbe zweistufige Licht wie die gerechneten Bilder, bei den Typen in `GLATT` mit Glanz. Gespeichert und übertragen wird immer das Original, `LOOKS` nennt die wählbaren Darstellungen. Bilder mit unruhigem Hintergrund werden zum Kissen.
- Jede Reihe hat eine Seltenheit von 1 bis 5 (`SELTENHEIT`: Häufig, Normal, Selten, Sehr selten, Legendär). `selten` bestimmt, wie oft man sie trifft (`grasGewicht`, `angelGewicht`), `fang`, wie schwer sie zu fangen ist (`catchChance`). Schläft ein wildes Fakemon, kann es sich nicht befreien, dann hält jeder Fangball. Beim Erstellen setzt ein Knopf beides, unter „Anpassen“ geht es getrennt. Die Werte gelten für alle Stufen und wandern beim Freilassen zu anderen Spielern mit. Alte Fakemon haben 2 (Normal), eingebaute stehen in `SELTART`.
- `cutout` entfernt beim Hochladen nur einen einfarbigen Hintergrund. `randFarbe` schätzt ihn aus dem Bildrand, auch mit Verlauf. Danach prüft die Funktion ihr Ergebnis (`teile`, `ZERFRANST`): Zerfällt das Fakemon in Fetzen oder hebt es sich am Rand nicht klar ab, bleibt das Bild ganz, mit runden Ecken. `istHeil` erkennt Bilder, die frühere Versionen durchlöchert haben, und bittet auf der Fakemon-Seite und im Entwurf um ein neues Bild.
- Ist der Hintergrund gemalt, liefert `cutout` null und `ausschneiden` übernimmt: Der Worker `figur/figur.js` lässt ein Erkennungsmodell (`modell-1.onnx`, ONNX Runtime Web) über das Bild laufen, ganz auf dem Gerät. Beim ersten Mal lädt er rund 60 MB und legt sie in den Vorrat `figur-1` des Browsers. Ist das Modell unsicher, rechnet es ein zweites Mal mit anderer Helligkeit. `ausMaske` füllt Löcher, entfernt Krümel und lehnt unklare Ergebnisse ab. Dann bleibt das Bild wie bisher ganz. `fakemon.figur` steht im Speicher, solange gerechnet wird: Stürzt die Seite dabei ab, überspringt der nächste Versuch das Ausschneiden. Herkunft und Lizenzen: `figur/LIZENZEN.md`.
- `istEckig` findet gespeicherte Bilder, die noch als Rechteck samt Hintergrund im Spiel stehen. `eckKarte` bittet auf der Fakemon-Seite darum, sie neu zu wählen.
- `readDex` liest Pokédex-Texte. Zeilen „Stufe 1“ bis „Stufe 3“ wechseln die Stufe der Reihe, „Alle Stufen“ oder „Attacken“ gilt wieder für alle. `attackeAus` liest Tabellenzeilen aus Level, Name, Typ, Kategorie, Stärke, Genauigkeit, AP, Tempo und Effekt.
- Kurok, Umbrion und Erebos (Kennungen `schattkatz`, `nachtatz`, `erebos`) sind aus gemalten Bildern ausgeschnitten. Es gibt nur eine Ansicht: Rückseite und Seitenansicht sind gespiegelt. `umbenannt` stellt Spielstände mit den früheren Namen Schattkatz und Nachtatz um, `syncCaught` reicht Erebos nach.
- Fakemon ohne eigenes Bild bekommen ein Ersatzwesen (`ohne0` bis `ohne2`), das `ersatz` in den Typfarben einfärbt.
- Die Spielwelt ist gemalt: feine braune Kontur (`#3d2c22`), warme Farben, Licht von vorn links. Schatten fallen überall gleich, je Bildpunkt Höhe 0,5 nach rechts und 0,2 nach oben (`wurf`). Neue Bilder müssen sich daran halten, sonst wirkt die Welt zusammengesetzt.
- Kamera: `paintWelt` schaut rund 55° geneigt von hinten auf die Figur. `NEIG` sagt, wie flach der Boden liegt, `FLUCHT`, wie schnell Dinge mit dem Abstand kleiner werden. `ort(x, y)` rechnet ein Feld in Bildpunkte und Massstab um, `trafo` stellt die Zeichenfläche dafür ein, `vorn` ist die Umkehrung für das Antippen. Der Boden wird flach gebaut, die Grafikkarte legt ihn schräg. `STAUCH` gleicht dabei aus, dass flache Dinge wie Brücke, Beet und Steinplatten gestaucht werden.
- `rahmen` rückt die Kamera leicht zur Seite, damit Häuser ganz oder gar nicht im Bild sind. Steht die eigene Figur hinter einem Haus, wird es durchsichtig. `HAUSMASS` nennt Tür, Fenster, Kamin und Laterne in Feldern vom Fusspunkt aus.
- `Maler` setzt alles auf den Bildschirm. `MalerGL` nutzt WebGL 2: Boden, Pflanzen, Häuser, Figuren, Namen und Lichter gehen gesammelt an die Grafikkarte, auch das Mischen der Bodenstücke (`bodenbau`). Die Fläche bleibt über Kämpfe und Menüs hinweg dieselbe (`malerGL`). Ohne WebGL 2 springt `Maler2D` ein und zeichnet dieselben Bilder langsamer. Neues in der Welt darum immer über `bild`, `teil` oder `viereck` zeichnen, kleine Formen einmal als `stempel` malen.
- Schafft das Handy die Bilder nicht flüssig (im Schnitt über 21 Millisekunden), macht `leichter` die Welt stufenweise einfacher: erst ohne Milchglas, dann gröber (`STUFEN`). Bringt eine Stufe nichts, gilt wieder die vorige.
- Steuerung: Das Steuerkreuz reagiert auch knapp neben dem Kreis. Auf der Welt läuft kurzes Tippen dorthin, Ziehen steuert wie das Steuerkreuz. Loslassen hält sofort an, die Kamera bewegt sich nur, während die Figur läuft.
- `TEILE` nennt die Ausschnitte in `natur`, `haeuser`, `geheim` und `schatten`. `bodenStueck` mischt den Boden in Stücken von 8 × 8 Feldern, `STEHT(y)` listet alles, was in einer Zeile darauf steht, auch jenseits der Karte, von links nach rechts geordnet. `steheVon` liest davon nur den Teil, der im Bild liegt. `bildAt` und `bildZone` sorgen dafür, dass offene Welt und geheime Orte einander nicht zeigen. `schwung` verschiebt Wege und hohes Gras gemeinsam ein wenig, damit man das Raster nicht sieht. Begehbar bleibt, was `MAP` sagt. Ein siebter Wert in `TEILE` nennt die Bildpunkte je Feld, ohne ihn gelten 128.
- `gewächs` entscheidet für jedes Baumfeld, ob dort ein Baum, ein Busch, ein Zaun (`zaunAn`) oder eine Bank steht. `LAND` nennt die Pflanzen je Gebiet, im Osten auch eigenes Gras (`o`) und eigene Farben für Wege und Ufer (`w`).
- `figur-l` und `leiter-l` zeigen Linde, `figur-r` und `leiter-r` Kilian. Beide stehen nur, darum hat ihr Bogen eine Spalte.
- `figur-a`, `-b`, `-k` sind Spielfiguren mit neun Schritten in fünf Richtungen, jede Zelle 168 × 212 bei 108 Bildpunkten je Feld (`FW`, `FH`, `FP`), der Fusspunkt liegt `FU` über dem Rand. Die Dateien mit `-m` zeigen, welche Stellen `umfaerben` einfärbt, sie müssen verlustfrei bleiben. `leiter-a`, `-c`, `-k` zeigen sie gross für Avatar und Arena. `szene-…` sind die Kampflandschaften.
- `welt-NAME` zeigt ein Fakemon für die Spielwelt seitlich (nach rechts), von vorn und von hinten nebeneinander, mit Breite in Feldern und Bodenhöhe in `WESEN`. `gang-NAME` enthält stattdessen echte Laufbilder, acht je Schritt und eine Zeile je Ansicht (`GANG`), bisher für Kragbär. Bei allen anderen hebt `schrittVon` abwechselnd den linken und den rechten Fuss. Eigene Fakemon zeigen in der Welt ihr eigenes Bild.
- `ball` und `muenze` sind die Symbole für Beutel, Laden und Belohnung. `dinge` zeigt die Gegenstände nebeneinander in der Reihenfolge von `ITEMS`.
- `geheim` enthält Truhen, Sperren, Tore, Kristalle und Pilze samt Schatten (Namen mit `x_` in `TEILE`), `funde` die großen Bilder der Fundstücke in der Reihenfolge von `FUNDBILD`, `funde2` und `funde3` die aus dem Osten (`FUNDBILD2`, `FUNDBILD3`).
- `ost` enthält alles, was nur im Osten steht, samt Schatten (Namen mit `o_` und `s_o_` in `TEILE`). Dinge ohne eigenen Schatten (`o_saum_…`, `o_zier_…`, Seerosen, Steg) gehören in den Boden, nicht in `STEHT`.
- `wueste` enthält alles, was nur in der Wüste steht, samt Schatten (Namen mit `w_` und `s_w_` in `TEILE`), `boden-…` die Böden ihrer Gebiete, `sonnentor` das Tor von beiden Seiten.
- `gruen` enthält alles, was nur in Immergrün steht (Namen mit `p_` und `s_p_`), `blaettertor` das Tor (`b_`). Beide laden erst mit der jeweiligen Welt (`FERNBILDER`).
- `karte` ist ein Luftbild der Welt, `karte2` das der Wüste, `karte3` das von Immergrün. Wer `ZONES`, `HOUSES` oder die Wege ändert, muss es neu erzeugen, sonst zeigt die Karte den alten Stand. Geheime Orte fehlen darauf mit Absicht.

## Figuren, Effekte und Ton
- Android räumt im Hintergrund den Speicher der Grafikkarte leer, danach ist jedes `<canvas>` durchsichtig. `canvas()` legt darum alles Aufgehobene in eine OffscreenCanvas im Arbeitsspeicher, `leinwand()` ist nur für die Anzeige und für `toDataURL`. Einmal gemalte Flächen malen sich mit `oncontextrestored` neu. Kommt die Grafikkarte nicht wieder, baut sich die Welt nach zwei Sekunden neu auf.
- `Soft` und `Puppet` legen jedes Bild auf ein weiches Gitter (WebGL). So atmen und schwingen auch hochgeladene Bilder. Ohne WebGL bewegt sich das Bild als Ganzes, bei „Bewegung reduzieren“ steht es still.
- `particles` zeichnet die Attacken, `backdrop` die Landschaft im Kampf, `paintWelt` die Karte. Tag und Nacht folgen der Uhr des Geräts (`nightness`).
- `Sound` erzeugt Musik, Effekte und Rufe im Browser. Es gibt keine Tondateien.
- `ansage` zeigt den Namen jeder Attacke in ihrer Farbe neben der Figur, die sie einsetzt. Ist auf dem Gerät „Bewegung reduzieren“ eingestellt, ersetzt `ruhig` die Bewegungen durch einen Lichtfleck und die Schadenszahl.
- `paintArena` legt die Figuren immer neu an. Steht die Arena schon, ruft `resumeTurns` nur `drawHud` und `drawPanel` auf. Vorher verlor ein Online-Duell nach dem Verbinden seine Figuren, und keine Attacke war zu sehen.

## Spielstand
- Im Browser: `fakemon.v1` (Bestand), `fakemon.welt` (Ungefangene, Herkunft, KP, Bälle, Münzen, Gegenstände, Orden, Entdecktes, Aufgaben), `fakemon.pos` (Standort), `fakemon.cloud` (Sicherungscode), `fakemon.hide` (Ausgeblendetes), `fakemon.ton`, `fakemon.tempo`.
- Online: `Cloud` sichert den Stand unter `saves/CODE`. Der zwölfstellige Code ist der einzige Schlüssel, wer ihn kennt, kann den Stand laden und überschreiben.
- Alte Fassungen: Beim Laden bringen die Schritte „Fassung 2“ bis „Fassung 5“ jeden früheren `fakemon.v1` auf den neuen Stand. Wer am Format etwas ändert, prüft vorher mit Ständen aus allen bisherigen Fassungen. `loadText` liest Sicherungstexte aus jeder Fassung, auch im Feld auf der Startseite.

## Melden
Meldungen stehen unter `reports/EINTRAG/SPIELER`. Ab drei Meldungen blendet das Spiel ein freigelassenes Fakemon für alle aus. Aus der Datenbank löschen kann es nur der Erschaffer oder jemand in der Firebase-Konsole.

## Datenbankregeln
`database.rules.json` wird nicht automatisch übernommen. Nach einer Änderung den Inhalt in der Firebase-Konsole unter Realtime Database, Regeln einfügen und veröffentlichen. Mit älteren Regeln läuft das Spiel weiter, es fehlen dann nur die neuen Teile: ohne `world` die Live-Treffen, ohne `saves` die Online-Sicherung, ohne `reports` das Melden.

Wer Kampfregeln ändert, die auch in Online-Duellen gelten, erhöht `ENGINE_V`.
