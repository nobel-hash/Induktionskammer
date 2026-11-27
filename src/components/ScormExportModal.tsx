import React, { useState } from 'react';
import JSZip from 'jszip';
import { X, Download, CheckCircle, FileText, Terminal, Layers } from 'lucide-react';
import { sound } from '../services/soundEffects';

interface ScormExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ScormExportModal: React.FC<ScormExportModalProps> = ({ isOpen, onClose }) => {
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [downloadSuccess, setDownloadSuccess] = useState<boolean>(false);

  if (!isOpen) return null;

  // In-browser client-side generator for immediate standalone download of SCORM package bundle
  const handleClientExport = async () => {
    try {
      setIsExporting(true);
      sound.playClick();

      const zip = new JSZip();

      // Fetch or assemble imsmanifest.xml
      const manifestXml = `<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="com.induktionskammer.escaperoom" version="1.0"
          xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"
          xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"
          xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
          xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd
                              http://www.imsglobal.org/xsd/imsmd_rootv1p2p1 imsmd_rootv1p2p1.xsd
                              http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">
  <metadata>
    <schema>ADL SCORM</schema>
    <schemaversion>1.2</schemaversion>
  </metadata>
  <organizations default="org_induktionskammer">
    <organization identifier="org_induktionskammer">
      <title>Induktionskammer – Flucht aus dem Pixel-Tresor</title>
      <item identifier="item_induktionskammer_sco" identifierref="res_induktionskammer_sco">
        <title>Induktionskammer – Flucht aus dem Pixel-Tresor</title>
        <adlcp:masteryscore>30</adlcp:masteryscore>
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="res_induktionskammer_sco" type="webcontent" adlcp:scormtype="sco" href="index.html">
      <file href="index.html"/>
    </resource>
  </resources>
</manifest>`;

      zip.file('imsmanifest.xml', manifestXml);

      // Fetch current HTML page
      let indexHtml = '';
      try {
        const resp = await fetch(window.location.href);
        if (resp.ok) {
          indexHtml = await resp.text();
        }
      } catch (e) {
        console.warn('Could not fetch current HTML:', e);
      }

      if (!indexHtml) {
        indexHtml = document.documentElement.outerHTML;
      }

      zip.file('index.html', indexHtml);

      // Add readme with installation instructions
      const readmeText = `# Induktionskammer – Flucht aus dem Pixel-Tresor (SCORM 1.2)

## Moodle-Importanleitung
1. Gehe in deinen Moodle-Kurs.
2. Schalte die Bearbeitung ein („Bearbeiten einschalten“).
3. Klicke auf „Aktivität oder Material anlegen“ und wähle **Lernpaket (SCORM)** aus.
4. Gib als Name ein: **Induktionskammer – Flucht aus dem Pixel-Tresor**.
5. Lade diese ZIP-Datei in das Dateifeld hoch.
6. Unter **Bewertung**:
   - Bewertungsmethode: Höchste Bewertung
   - Höchstbewertung: 40 (30 Punkte aus 3 Kammern + 10 Punkte Tresor-Bonus)
7. Speichern und anzeigen – fertig!
`;
      zip.file('README-MOODLE.txt', readmeText);

      // Generate the ZIP
      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'induktionskammer-scorm12.zip';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      sound.playStepSuccess();
      setDownloadSuccess(true);
    } catch (err) {
      console.error('Export error:', err);
      sound.playError();
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-[#13162b] border-4 border-black rounded-xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto text-slate-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-700 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Download className="w-5 h-5 text-cyan-400" />
            <h2 className="font-pixel text-sm sm:text-base text-yellow-300">
              SCORM 1.2 PAKET FÜR MOODLE
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Info */}
        <div className="mb-6 space-y-4">
          <div className="bg-[#181d36] border border-cyan-500/40 rounded-lg p-4 text-xs sm:text-sm text-slate-300">
            <p className="font-semibold text-white mb-1">
              Direkt importierbares Lernpaket für Moodle:
            </p>
            <p>
              Dieses Paket enthält die Spezifikation <strong>SCORM 1.2</strong> inklusive{' '}
              <code className="bg-black/50 px-1 py-0.5 rounded text-amber-300">imsmanifest.xml</code> im
              Wurzelverzeichnis und synchronisiert Punkte (0–40), Status (passed/incomplete) und den
              gespeicherten Spielstand mit dem Moodle-Notenbuch.
            </p>
          </div>

          {/* Option A: Direct Download */}
          <div className="bg-[#151930] border border-slate-700 rounded-lg p-4">
            <div className="flex items-center gap-2 font-pixel text-xs text-amber-300 mb-2">
              <Download className="w-4 h-4" />
              OPTION 1: DIREKTER BROWSER-DOWNLOAD
            </div>
            <p className="text-xs text-slate-400 mb-3 font-sans">
              Erstelle das SCORM-1.2-ZIP-Paket sofort mit einem Klick lokal in deinem Browser.
            </p>
            <button
              type="button"
              disabled={isExporting}
              onClick={handleClientExport}
              className="pixel-btn px-6 py-2.5 bg-cyan-500 hover:bg-cyan-400 active:bg-cyan-600 text-black font-pixel text-xs font-bold rounded border-2 border-black flex items-center gap-2 shadow-[0_4px_0_0_#0e7490] transition disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              {isExporting ? 'ERSTELLE ZIP...' : 'induktionskammer-scorm12.zip HERUNTERLADEN'}
            </button>
            {downloadSuccess && (
              <div className="mt-2 text-xs text-emerald-400 flex items-center gap-1 font-sans">
                <CheckCircle className="w-4 h-4" />
                ZIP-Datei erfolgreich generiert und heruntergeladen!
              </div>
            )}
          </div>

          {/* Option B: Terminal Build */}
          <div className="bg-[#151930] border border-slate-700 rounded-lg p-4">
            <div className="flex items-center gap-2 font-pixel text-xs text-cyan-300 mb-2">
              <Terminal className="w-4 h-4" />
              OPTION 2: CLI-BUILD IM PROJEKT
            </div>
            <p className="text-xs text-slate-400 mb-2 font-sans">
              Um die Produktionsdateien mit Vite zu kompilieren und das SCORM-Paket über Node.js zu bündeln:
            </p>
            <div className="bg-black/70 border border-slate-800 p-3 rounded font-mono text-xs text-emerald-300 space-y-1">
              <div># 1. SCORM-Build & Verpackung ausführen:</div>
              <div className="text-yellow-300 font-bold">npm run build:scorm</div>
              <div className="text-slate-400"># Erzeugt: ./induktionskammer-scorm12.zip</div>
            </div>
          </div>

          {/* Moodle Upload Steps */}
          <div className="bg-[#151930] border border-slate-700 rounded-lg p-4 text-xs font-sans space-y-1.5 text-slate-300">
            <div className="font-pixel text-[11px] text-amber-300 mb-2 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              SCHRITTE ZUM MOODLE-IMPORT:
            </div>
            <div>1. Öffne deinen Kurs in Moodle und aktiviere den Bearbeitungsmodus.</div>
            <div>2. Wähle <em>Aktivität anlegen → Lernpaket (SCORM)</em>.</div>
            <div>3. Gib den Titel „Induktionskammer – Flucht aus dem Pixel-Tresor“ ein.</div>
            <div>4. Ziehe die Datei <strong className="text-amber-300">induktionskammer-scorm12.zip</strong> in das Paketfeld.</div>
            <div>5. Stelle bei <em>Bewertung → Höchstbewertung</em> den Wert <strong>300</strong> ein.</div>
            <div>6. Klicke auf <em>Speichern und zum Kurs</em>.</div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end pt-3 border-t border-slate-700">
          <button
            type="button"
            onClick={onClose}
            className="pixel-btn px-6 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-pixel text-xs rounded border border-slate-600"
          >
            SCHLIESSEN
          </button>
        </div>
      </div>
    </div>
  );
};
