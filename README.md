# Induktionskammer – Flucht aus dem Pixel-Tresor

Ein didaktisches, interaktives Escape-Room-Lernspiel zur **vollständigen Induktion** im Retro-Pixel-Art-Stil, vollständig konform als **SCORM-1.2-Paket direkt in Moodle importierbar**.

---

## Inhaltsverzeichnis
1. [Spielüberblick & Didaktik](#spielüberblick--didaktik)
2. [Die 3 Induktionskammern](#die-3-induktionskammern)
3. [Voraussetzungen](#voraussetzungen)
4. [Installation & Lokale Entwicklung](#installation--lokale-entwicklung)
5. [Produktions-Build & SCORM-1.2-Export](#produktions-build--scorm-12-export)
6. [Import in Moodle](#import-in-moodle)
7. [SCORM-1.2-Kommunikation & Notenbuch](#scorm-12-kommunikation--notenbuch)
8. [Architektur & Codequalität](#architektur--codequalität)

---

## 1. Spielüberblick & Didaktik

Die Lernenden befinden sich in einem verlassenen Pixel-Labor vor dem verschlossenen Pixel-Tresor. Drei schwere Sicherheitstore sind mit magischen Siegeln verriegelt, die nur durch eine lückenlose mathematische Beweisführung entsiegelt werden können.

Jede Kammer umfasst die 4 elementaren Stufen der vollständigen Induktion:
1. **Induktionsanfang (IA):** Verifikation des Basiswertes $n = 0 \in \mathbb{N}_0$.
2. **Induktionsvoraussetzung (IV):** Präzise algebraische Formulierung der Eigenschaft für ein beliebiges $n \in \mathbb{N}_0$.
3. **Induktionsschluss (IS):** Interaktiver Aufbau der Umformungskette für den Nachfolger $n+1$.
4. **Schlussfolgerung:** Saubere mathematische Folgerung (Q.E.D.).

### Didaktische Besonderheiten:
- **Gestuftes Feedback & Fehlerdiagnostik:** Keine Strafen, kein Game-Over. Falsche Antworten erklären, *warum* der Rechenschritt mathematisch unzulässig ist (z. B. unberechtigter Rest $+1$, falscher Hauptnenner oder Verwechslung von geraden/ungeraden Formen).
- **Abgestuftes Hinweissystem:** Stufe 1 (Allgemeiner Denkanstoß) $\to$ Stufe 2 (Konkreter Rechenhinweis) $\to$ Stufe 3 (Ausführliche Musterlösung).
- **Offline & Autark:** Alle Formeln (KaTeX), Soundeffekte (Web Audio Synthesizer) und Pixel-Grafiken laufen 100% offline ohne externe CDNs oder Serverabhängigkeiten.

---

## 2. Die 3 Induktionskammern

| Kammer | Name | Mathematische Behauptung | Punkte |
|---|---|---|---|
| **Kammer I** | Das Siegel der Ungerade | $\forall n \in \mathbb{N}_0: \; n^2 + n + 1 \text{ ist ungerade}$ | 10 PKT |
| **Kammer II** | Das Siegel der Geraden | $\forall n \in \mathbb{N}_0: \; n^2 + n \text{ ist gerade}$ | 10 PKT |
| **Kammer III** | Die Formelkammer | $\forall n \in \mathbb{N}_0: \; \sum_{k=0}^n k^2 = \frac{n(n+1)(2n+1)}{6}$ | 10 PKT |
| **Final** | **Der Pixel-Tresor** | **Extra Flucht-Bonus (Q.E.D.)** | **+10 PKT** |
| **Gesamt** | | | **40 PKT** |

---

## 3. Voraussetzungen

- **Node.js:** Version 18 oder höher (empfohlen: Node 20 LTS oder 22 LTS).
- **npm:** Version 9 oder höher.
- Ein moderner Webbrowser (Chrome, Firefox, Safari, Edge) bzw. eine Moodle-Installation mit aktiviertem SCORM-Modul.

---

## 4. Installation & Lokale Entwicklung

1. Repository klonen oder entpacken:
   ```bash
   cd induktionskammer
   ```

2. Abhängigkeiten installieren:
   ```bash
   npm install
   ```

3. Entwicklungsserver starten:
   ```bash
   npm run dev
   ```
   Die Anwendung läuft nun lokal unter `http://localhost:3000`.

---

## 5. Produktions-Build & SCORM-1.2-Export

### Methode A: Automatischer CLI-Export (Empfohlen)
Führe den kombinierten Build- und Pack-Befehl aus:
```bash
npm run build:scorm
```
Dieser Befehl:
1. Erstellt den optimierten Vite-Produktions-Build im Ordner `dist/` mit relativen Pfaden (`base: './'`).
2. Stellt sicher, dass `imsmanifest.xml` direkt im Stammverzeichnis von `dist/` liegt.
3. Packt den gesamten Inhalt in das fertige SCORM-1.2-ZIP-Archiv:
   **`induktionskammer-scorm12.zip`**

### Methode B: 1-Klick-Download direkt im Browser
Im Spiel befindet sich oben rechts und auf dem Startbildschirm die Schaltfläche **„SCORM ZIP“**. Ein Klick darauf generiert das Archiv direkt im Browser und lädt `induktionskammer-scorm12.zip` herunter.

---

## 6. Import in Moodle

1. Melde dich in Moodle als Trainer/Dozent an.
2. Navigiere in den gewünschten Kurs und aktiviere oben rechts **„Bearbeiten einschalten“**.
3. Klicke im gewünschten Kursabschnitt auf **„Aktivität oder Material anlegen“**.
4. Wähle **Lernpaket (SCORM)** aus.
5. Konfiguration der Aktivität:
   - **Name:** *Induktionskammer – Flucht aus dem Pixel-Tresor*
   - **Paketdatei:** Ziehe die Datei `induktionskammer-scorm12.zip` per Drag-and-Drop in den Dateibereich.
   - **Darstellung:**
     - *Neues Fenster:* Nein (im gleichen Fenster oder neues Fenster nach Wunsch)
     - *Breite:* 100%, *Höhe:* 750px
   - **Bewertung:**
     - *Bewertungsmethode:* Höchste Bewertung (oder Letzter Versuch)
     - *Höchstbewertung:* 40
   - **Aktivitätsabschluss:**
     - *Als abgeschlossen markieren, wenn:* Bedingungen erfüllt sind
     - *Bestehen erforderlich:* Ja (Mindestpunktzahl 30)
6. Klicke auf **„Speichern und zum Kurs“**.

---

## 7. SCORM-1.2-Kommunikation & Notenbuch

Die Anwendung implementiert einen fehlertoleranten SCORM-1.2-Treiber (`src/services/scorm12.ts`):

- **API-Suche:** Rekursive Suche nach `window.API` in `window`, über bis zu 15 Elternebenen (`parent`), im obersten Fenster (`top`) und im Opener-Fenster (`opener`).
- **Verwendete CMI-Elemente:**
  - `cmi.core.lesson_status`: `'incomplete'` (während des Spiels), `'passed'` (nach Abschluss aller Räume mit $\ge 30$ Punkten).
  - `cmi.core.score.raw`: Punktestand (0 bis 40).
  - `cmi.core.score.min`: `0`
  - `cmi.core.score.max`: `40`
  - `cmi.core.lesson_location`: Speichert den aktuellen Raum (`'room-1'`, `'room-2'`, `'room-3'`, `'map'`).
  - `cmi.suspend_data`: Kompaktes JSON (unter 4.096 Zeichen) mit gelösten Räumen, Einzelwertungen und Versuchen.
  - `cmi.core.exit`: `'suspend'` bei Unterbrechung, `''` bei vollem Abschluss.
- **Offline / LocalStorage Fallback:** Wird die Anwendung außerhalb eines LMS (z. B. im lokalen Browser) gestartet, schaltet sie automatisch auf `localStorage` um. Alle Spielfortschritte bleiben erhalten.
- **Sicherheitsvorkehrungen:** Vermeidet doppelte `LMSInitialize`-Aufrufe (React StrictMode-fest) und sichert den Spielstand bei `beforeunload` und `pagehide` per `LMSCommit` und `LMSFinish` ab.

---

## 8. Projektstruktur

```
├── public/
│   └── imsmanifest.xml           # SCORM 1.2 Manifest für Moodle
├── scripts/
│   └── build-scorm.js            # Node.js Packager-Skript für ZIP-Export
├── src/
│   ├── components/
│   │   ├── pixel/
│   │   │   ├── PixelDoor.tsx     # Animierte 16-Bit Pixel-Tür
│   │   │   ├── PixelChest.tsx    # Der finale Pixel-Tresor
│   │   │   ├── PixelKey.tsx      # Goldener Pixel-Schlüssel
│   │   │   └── PixelTorch.tsx    # Flackernde Dungeon-Fackel
│   │   ├── CompletionScreen.tsx  # Tresor-Öffnung & Abschlussauswertung
│   │   ├── FeedbackPanel.tsx     # Didaktisches Fehler- & Hinweissystem
│   │   ├── FormulaTile.tsx       # Interaktive KaTeX-Formelkarten
│   │   ├── InstructionModal.tsx  # Anleitung zur vollständigen Induktion
│   │   ├── MathFormula.tsx       # Lokaler KaTeX-Renderer
│   │   ├── ProofBuilder.tsx      # Beweisbaukasten für IA, IV, IS & Schluss
│   │   ├── RoomMap.tsx           # Raumkarte mit den 3 Portalen
│   │   ├── RoomScreen.tsx        # Aktive Induktionskammer
│   │   ├── RoomSuccessModal.tsx  # Sieges-Animation bei Kammerabschluss
│   │   ├── ScormExportModal.tsx  # In-Browser ZIP-Export & Moodle-Hilfe
│   │   └── StartScreen.tsx       # Startmenü mit Retro-Portal & Audio-Toggle
│   ├── data/
│   │   └── exercises.ts          # Exakte mathematische Formeln & Distraktoren
│   ├── services/
│   │   ├── scorm12.ts            # Vollständige SCORM 1.2 Moodle-API-Bridge
│   │   └── soundEffects.ts       # 8-Bit Web Audio API Synthesizer
│   ├── App.tsx                   # Spielzustand, Router & Persistenz
│   ├── index.css                 # Pixel-Border, Scanlines & Tailwind
│   └── main.tsx                  # Einstiegspunkt & KaTeX CSS
├── index.html                    # HTML5 Entrypoint mit relativen Pfaden
├── package.json
├── tsconfig.json
└── vite.config.ts                # base: './' für relatives Bundling
```
