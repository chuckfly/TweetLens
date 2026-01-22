import sharp from 'sharp';
import { mkdir } from 'fs/promises';

const sizes = [16, 48, 128];

async function generateIcons() {
  await mkdir('assets/icons', { recursive: true });
  
  for (const size of sizes) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#1da1f2;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#0d8bd9;stop-opacity:1" />
        </linearGradient>
      </defs>
      <circle cx="${size/2}" cy="${size/2}" r="${size/2 - 1}" fill="url(#grad)"/>
      <circle cx="${size * 0.38}" cy="${size * 0.38}" r="${size * 0.2}" fill="none" stroke="white" stroke-width="${size * 0.08}"/>
      <line x1="${size * 0.52}" y1="${size * 0.52}" x2="${size * 0.7}" y2="${size * 0.7}" stroke="white" stroke-width="${size * 0.1}" stroke-linecap="round"/>
    </svg>`;
    
    await sharp(Buffer.from(svg))
      .png()
      .toFile(`assets/icons/icon${size}.png`);
    
    console.log(`Generated icon${size}.png`);
  }
}

generateIcons().catch(console.error);
