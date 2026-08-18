const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const iconsDir = path.join(__dirname, '../public/icons');
const files = ['pria_3d.png', 'cewe_3d.png', 'bersama_3d.png', 'semua_3d.png'];

async function makeTransparent(file) {
  const filePath = path.join(iconsDir, file);
  if (!fs.existsSync(filePath)) return;

  const image = sharp(filePath);
  const { data, info } = await image.raw().toBuffer({ resolveWithObject: true });

  const width = info.width;
  const height = info.height;
  const channels = info.channels;

  // Sample top-left corner pixel color
  const bgR = data[0];
  const bgG = data[1];
  const bgB = data[2];

  console.log(`Processing ${file} (${width}x${height}), corner BG color: rgb(${bgR}, ${bgG}, ${bgB})`);

  // Flood fill / color distance threshold to remove background
  const threshold = 35; // Tolerance for light grey variations

  for (let i = 0; i < data.length; i += channels) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    const dist = Math.sqrt(
      (r - bgR) * (r - bgR) +
      (g - bgG) * (g - bgG) +
      (b - bgB) * (b - bgB)
    );

    if (dist < threshold) {
      if (channels === 4) {
        data[i + 3] = 0; // Set alpha to 0
      }
    }
  }

  await sharp(data, {
    raw: {
      width,
      height,
      channels
    }
  })
  .png()
  .toFile(path.join(iconsDir, `clean_${file}`));

  fs.renameSync(path.join(iconsDir, `clean_${file}`), filePath);
  console.log(`Saved transparent ${file}`);
}

async function run() {
  for (const f of files) {
    await makeTransparent(f);
  }
}

run().catch(console.error);
