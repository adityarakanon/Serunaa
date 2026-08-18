const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const srcPath = '/Users/adityarakapradana/.gemini/antigravity-ide/brain/27844bdc-194f-48e8-a0de-04685bfe378f/media__1785751609918.png';
const outDir = path.join(__dirname, '../public/icons');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// 1024 x 682 image coordinates
const icons = [
  { id: 'checklist', label: 'Checklist', path: '/checklist', left: 40, top: 15, width: 160, height: 195 },
  { id: 'budget', label: 'Budget', path: '/budget', left: 230, top: 15, width: 160, height: 195 },
  { id: 'mahar', label: 'Mahar', path: '/mahar', left: 420, top: 15, width: 160, height: 195 },
  { id: 'guests', label: 'Tamu', path: '/guests', left: 605, top: 15, width: 160, height: 195 },
  { id: 'vendors', label: 'Vendor', path: '/vendors', left: 795, top: 15, width: 160, height: 195 },

  { id: 'seserahan', label: 'Seserahan', path: '/seserahan', left: 40, top: 335, width: 160, height: 195 },
  { id: 'jadwal', label: 'Administrasi', path: '/administrasi', left: 230, top: 335, width: 160, height: 195 },
  { id: 'galeri', label: 'Timeline', path: '/timeline', left: 420, top: 335, width: 160, height: 195 },
  { id: 'catatan', label: 'Catatan', path: '/checklist', left: 605, top: 335, width: 160, height: 195 },
  { id: 'diskusi', label: 'Diskusi', path: '/notifications', left: 795, top: 335, width: 160, height: 195 }
];

async function cropAndMakeTransparent() {
  for (const item of icons) {
    const rawBuffer = await sharp(srcPath)
      .extract({ left: item.left, top: item.top, width: item.width, height: item.height })
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    const { data, info } = rawBuffer;

    // Make near-white background transparent (RGB > 240)
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      if (r > 238 && g > 240 && b > 238) {
        data[i + 3] = 0; // Alpha transparent
      }
    }

    const filename = item.id + '.png';
    await sharp(data, {
      raw: { width: info.width, height: info.height, channels: 4 }
    })
    .trim()
    .png()
    .toFile(path.join(outDir, filename));

    console.log('Saved transparent icon:', filename);
  }
}

cropAndMakeTransparent().catch(console.error);
