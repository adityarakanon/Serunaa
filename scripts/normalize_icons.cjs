const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const basePath = '/Users/adityarakapradana/.gemini/antigravity-ide/brain/27844bdc-194f-48e8-a0de-04685bfe378f/';
const outDir = path.join(__dirname, '../public/icons');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const all8UserIcons = [
  { file: 'media__1785753400558.png', name: 'checklist.png' },
  { file: 'media__1785753400505.png', name: 'budget.png' },
  { file: 'media__1785753400856.png', name: 'mahar.png' },
  { file: 'media__1785754039210.png', name: 'guests.png' },
  { file: 'media__1785754039164.png', name: 'vendors.png' },
  { file: 'media__1785754039251.png', name: 'seserahan.png' },
  { file: 'media__1785753400722.png', name: 'kuadoc.png' },
  { file: 'media__1785753400617.png', name: 'doc.png' },
];

async function normalizeIcons() {
  for (const item of all8UserIcons) {
    const inputPath = path.join(basePath, item.file);
    const outputPath = path.join(outDir, item.name);

    // Step 1: Trim non-transparent content
    const trimmed = await sharp(inputPath).trim().toBuffer();

    // Step 2: Resize graphic into 160x160 canvas (aspect fit)
    const resized = await sharp(trimmed)
      .resize(160, 160, {
        fit: 'contain',
        background: { r: 0, g: 0, b: 0, alpha: 0 }
      })
      .toBuffer();

    // Step 3: Pad with 20px on all sides to make exact 200x200 canvas
    await sharp(resized)
      .extend({
        top: 20,
        bottom: 20,
        left: 20,
        right: 20,
        background: { r: 0, g: 0, b: 0, alpha: 0 }
      })
      .png()
      .toFile(outputPath);

    console.log('Normalized 200x200 icon:', item.name);
  }
}

normalizeIcons().catch(console.error);
