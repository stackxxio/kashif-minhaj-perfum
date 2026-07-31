import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const inputDir = path.resolve('public/herosection');
const totalFrames = 300;

console.log('Starting conversion of 300 PNG frames to WebP...');

async function convertAll() {
  const startTime = Date.now();
  let completed = 0;

  const batchSize = 15;
  for (let i = 1; i <= totalFrames; i += batchSize) {
    const promises = [];
    for (let j = i; j < i + batchSize && j <= totalFrames; j++) {
      const numStr = String(j).padStart(3, '0');
      const inputPath = path.join(inputDir, `ezgif-frame-${numStr}.png`);
      const outputPath = path.join(inputDir, `frame_${numStr}.webp`);

      if (fs.existsSync(inputPath)) {
        promises.push(
          sharp(inputPath)
            .webp({ quality: 85, effort: 4 })
            .toFile(outputPath)
            .then(() => {
              completed++;
            })
            .catch((err) => console.error(`Error on frame ${numStr}:`, err))
        );
      }
    }
    await Promise.all(promises);
    process.stdout.write(`\rProgress: ${completed}/${totalFrames} frames converted`);
  }

  const duration = ((Date.now() - startTime) / 1000).toFixed(2);
  console.log(`\nCompleted ${completed} frames in ${duration}s!`);
}

convertAll();
