const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const srcPath = '/Users/adityarakapradana/.gemini/antigravity-ide/brain/27844bdc-194f-48e8-a0de-04685bfe378f/media__1785752274067.png';
const outDir = path.join(__dirname, '../public/icons');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// 8 Icons from user uploaded reference image
const icons = [
  { id: 'checklist', left: 20, top: 130, width: 170, height: 105 },
  { id: 'budget', left: 210, top: 130, width: 180, height: 105 },
  { id: 'mahar', left: 400, top: 130, width: 180, height: 105 },
  { id: 'guests', left: 590, top: 130, width: 180, height: 105 },
  { id: 'vendors', left: 780, top: 130, width: 175, height: 105 },

  { id: 'seserahan', left: 20, top: 365, width: 170, height: 185 },
  { id: 'kuadoc', left: 210, top: 365, width: 180, height: 185 },
  { id: 'doc', left: 400, top: 365, width: 180, height: 185 }
];

async function extract8Icons() {
  for (const item of icons) {
    const rawBuffer = await sharp(srcPath)
      .extract({ left: item.left, top: item.top, width: item.width, height: item.height })
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    const { data, info } = rawBuffer;

    // Make near-white background transparent (RGB > 235)
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      if (r > 235 && g > 238 && b > 235) {
        data[i + 3] = 0; // Alpha transparent
      }
    }

    const filename = item.id + '.png';
    await sharp(data, {
      raw: { width: info.width, height: info.height, channels: 4 }
    })
    .trim()
    .extend({
      top: 15,
      bottom: 15,
      left: 15,
      right: 15,
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    })
    .png()
    .toFile(path.join(outDir, filename));

    console.log('Saved unclipped 3D icon:', filename);
  }
}

extract8Icons().catch(console.error);
