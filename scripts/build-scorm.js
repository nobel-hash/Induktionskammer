/**
 * SCORM 1.2 Packager script for "Induktionskammer – Flucht aus dem Pixel-Tresor"
 * Bundles the dist/ directory into induktionskammer-scorm12.zip ready for direct Moodle import.
 */
import fs from 'node:fs';
import path from 'node:path';
import JSZip from 'jszip';

const DIST_DIR = path.resolve('dist');
const OUTPUT_ZIP = path.resolve('induktionskammer-scorm12.zip');

async function addFolderToZip(zip, folderPath, currentRelativePath = '') {
  const items = fs.readdirSync(folderPath);

  for (const item of items) {
    const itemPath = path.join(folderPath, item);
    const itemRelativePath = currentRelativePath ? `${currentRelativePath}/${item}` : item;
    const stat = fs.statSync(itemPath);

    if (stat.isDirectory()) {
      const folderZip = zip.folder(item);
      if (folderZip) {
        await addFolderToZip(folderZip, itemPath, itemRelativePath);
      }
    } else {
      const fileContent = fs.readFileSync(itemPath);
      zip.file(item, fileContent);
    }
  }
}

async function buildScormZip() {
  console.log('📦 Erstelle SCORM 1.2 ZIP-Paket für Moodle...');

  if (!fs.existsSync(DIST_DIR)) {
    console.error('❌ Fehler: dist/-Verzeichnis nicht gefunden. Bitte zuerst `npm run build` ausführen.');
    process.exit(1);
  }

  const manifestPath = path.join(DIST_DIR, 'imsmanifest.xml');
  if (!fs.existsSync(manifestPath)) {
    console.warn('⚠️ imsmanifest.xml nicht in dist/ gefunden. Kopiere aus public/ ...');
    const publicManifest = path.resolve('public', 'imsmanifest.xml');
    if (fs.existsSync(publicManifest)) {
      fs.copyFileSync(publicManifest, manifestPath);
    } else {
      console.error('❌ Fehler: public/imsmanifest.xml existiert nicht.');
      process.exit(1);
    }
  }

  const zip = new JSZip();
  await addFolderToZip(zip, DIST_DIR);

  const buffer = await zip.generateAsync({
    type: 'nodebuffer',
    compression: 'DEFLATE',
    compressionOptions: { level: 9 },
  });

  fs.writeFileSync(OUTPUT_ZIP, buffer);
  const sizeKb = (buffer.length / 1024).toFixed(1);
  console.log(`✅ SCORM 1.2 Paket erfolgreich erstellt: ${OUTPUT_ZIP} (${sizeKb} KB)`);
  console.log('🚀 Dieses ZIP-Archiv kann direkt in Moodle als SCORM-Lernpaket hochgeladen werden.');
}

buildScormZip().catch((err) => {
  console.error('Fehler beim Erstellen des SCORM-Pakets:', err);
  process.exit(1);
});
