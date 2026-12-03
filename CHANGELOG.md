# Änderungshistorie

## Update Version 2 – 03.12.2026

### Neu

- **Jugendmannschaft unter „Meine“ wählen**
  Unter dem Reiter „Meine“ gibt es eine Auswahlliste mit allen Jugendmannschaften
  des Vereins, gruppiert von A- bis F-Jugend. Die Wahl wird auf dem Gerät gespeichert
  und gilt auch für Tabelle und Spielplan.

- **Spielernamen im Liveticker**
  Wie im Original-Ticker von Handball4All werden den Trikotnummern jetzt Vor- und
  Nachnamen aus der Aufstellung zugeordnet („N.N.“ wird ausgeblendet).
  - Namen erscheinen im Spielverlauf und in der Torschützenliste.
  - Neuer Tab **„Aufstellung“** mit Toren, 7m, Verwarnungen, 2-Minuten-Strafen und
    Disqualifikationen je Spieler; Offizielle A–D werden erkannt.
  - Die Aufstellung wird lokal gespeichert.

### Verbessert

- **Laden der Aufstellung**
  Beim Öffnen des Tickers wird die Aufstellung sofort geladen. Nachgeladen wird nur
  während des Spiels (1. Halbzeit, Halbzeitpause, 2. Halbzeit): alle 5 Minuten,
  solange noch keine Aufstellung vorliegt jede Minute. Vor dem Anpfiff und nach
  Spielende wird nicht nachgeladen; nach Spielende reicht die gespeicherte Aufstellung.

### Behoben

- **Statistik bei langen Vereinsnamen**
  Die Tabelle wird bei langen Vereinsnamen nicht mehr breiter als der Bildschirm.

### Sonstiges

- Demo-Modus und Tests enthalten erfundene Spielernamen für die Aufstellung.
- Spezifikation (F-13, Kapitel 9) und README an die neuen Funktionen angepasst.
- Eine zwischenzeitlich eingebaute manuelle Namenszuordnung (Tab „Namen“) wurde
  wieder entfernt und durch die automatische Aufstellung ersetzt.

## Version 1 – 21.11.2026

- Erste Version der Web-App: Wochenübersicht, Liveticker, Staffel und Demo-Modus.
- GitHub Pages: Jekyll abgeschaltet (23.11.2026).
