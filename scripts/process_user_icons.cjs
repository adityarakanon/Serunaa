const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const basePath = '/Users/adityarakapradana/.gemini/antigravity-ide/brain/27844bdc-194f-48e8-a0de-04685bfe378f/';
const outDir = path.join(__dirname, '../public/icons');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const all8UserIcons = [
  { file: 'media__1785753400505.png', name: 'budget.png' },
  { file: 'media__1785753400558.png', name: 'checklist.png' },
  { file: 'media__1785753400617.png', name: 'doc.png' },
  { file: 'media__1785753400722.png', name: 'kuadoc.png' },
  { file: 'media__1785753400856.png', name: 'mahar.png' },
  { file: 'media__1785754039164.png', name: 'vendors.png' },
  { file: 'media__1785754039210.png', name: 'guests.png' },
  { file: 'media__1785754039251.png', name: 'seserahan.png' },
];

async function processAll8Icons() {
  for (const item of all8UserIcons) {
    const inputPath = path.join(basePath, item.file);
    const outputPath = path.join(outDir, item.name);

    await sharp(inputPath)
      .trim() // trim transparent edges
      .extend({
        top: 15,
        bottom: 15,
        left: 15,
        right: 15,
        background: { r: 0, g: 0, b: 0, alpha: 0 }
      })
      .png()
      .toFile(outputPath);

    console.log('Saved high-res clean 3D icon:', item.name);
  }
}

processAll8Icons().catch(console.error);
