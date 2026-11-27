# Induktionskammer – Flucht aus dem Pixel-Tresor

Ein didaktisches, interaktives Escape-Room-Lernspiel zur **vollständigen Induktion** im Retro-Pixel-Art-Stil.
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

