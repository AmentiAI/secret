// SVG generation for The Secret Society characters
// All characters are 800x800 SVG

import { CharacterTraits } from './traits';

const WIDTH = 800;
const HEIGHT = 800;

// Background SVG generators
function generateBackground(trait: string): string {
  switch (trait) {
    case 'Void':
      return `<rect width="${WIDTH}" height="${HEIGHT}" fill="#000000"/>`;
    
    case 'Matrix Rain':
      return `
        <rect width="${WIDTH}" height="${HEIGHT}" fill="#000000"/>
        <defs>
          <pattern id="matrix" x="0" y="0" width="20" height="40" patternUnits="userSpaceOnUse">
            <text x="5" y="15" font-family="monospace" font-size="12" fill="#00ff00" opacity="0.3">1</text>
            <text x="5" y="35" font-family="monospace" font-size="12" fill="#00ff00" opacity="0.2">0</text>
          </pattern>
        </defs>
        <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#matrix)"/>
      `;
    
    case 'Orange Gradient':
      return `
        <defs>
          <linearGradient id="orangeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style="stop-color:#000000;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#f7931a;stop-opacity:0.3" />
          </linearGradient>
        </defs>
        <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#orangeGrad)"/>
      `;
    
    case 'Circuit Board':
      return `
        <rect width="${WIDTH}" height="${HEIGHT}" fill="#0a0a0a"/>
        <g stroke="#333333" stroke-width="2" fill="none" opacity="0.4">
          <line x1="100" y1="0" x2="100" y2="${HEIGHT}"/>
          <line x1="300" y1="0" x2="300" y2="${HEIGHT}"/>
          <line x1="500" y1="0" x2="500" y2="${HEIGHT}"/>
          <line x1="700" y1="0" x2="700" y2="${HEIGHT}"/>
          <line x1="0" y1="150" x2="${WIDTH}" y2="150"/>
          <line x1="0" y1="350" x2="${WIDTH}" y2="350"/>
          <line x1="0" y1="550" x2="${WIDTH}" y2="550"/>
          <circle cx="200" cy="200" r="10" fill="#f7931a"/>
          <circle cx="600" cy="400" r="10" fill="#f7931a"/>
          <circle cx="400" cy="600" r="10" fill="#f7931a"/>
        </g>
      `;
    
    case 'Glitch Grid':
      return `
        <rect width="${WIDTH}" height="${HEIGHT}" fill="#000000"/>
        <g opacity="0.4">
          <rect x="50" y="100" width="200" height="3" fill="#00ff00"/>
          <rect x="400" y="250" width="150" height="3" fill="#ff0000"/>
          <rect x="200" y="500" width="300" height="3" fill="#0000ff"/>
          <rect x="100" y="650" width="100" height="3" fill="#ff00ff"/>
        </g>
      `;
    
    case 'Genesis Block':
      return `
        <rect width="${WIDTH}" height="${HEIGHT}" fill="#000000"/>
        <text x="400" y="400" text-anchor="middle" font-family="monospace" font-size="10" fill="#f7931a" opacity="0.2">
          000000000019d6689c085ae165831e934ff763ae46a2a6c172b3f1b60a8ce26f
        </text>
      `;
    
    case "Satoshi's Vision":
      return `
        <rect width="${WIDTH}" height="${HEIGHT}" fill="#000000"/>
        <circle cx="400" cy="400" r="300" fill="none" stroke="#f7931a" stroke-width="2" opacity="0.3"/>
        <circle cx="400" cy="400" r="200" fill="none" stroke="#f7931a" stroke-width="1" opacity="0.2"/>
        <circle cx="400" cy="400" r="100" fill="none" stroke="#f7931a" stroke-width="0.5" opacity="0.1"/>
      `;
    
    default:
      return `<rect width="${WIDTH}" height="${HEIGHT}" fill="#000000"/>`;
  }
}

// Cloak SVG generators
function generateCloak(trait: string): string {
  const baseCloak = `
    <path d="M 400 150 Q 300 250 280 500 L 280 ${HEIGHT} L 520 ${HEIGHT} L 520 500 Q 500 250 400 150 Z" 
          fill="{{FILL}}" stroke="{{STROKE}}" stroke-width="2"/>
    <ellipse cx="400" cy="150" rx="70" ry="90" fill="{{FILL}}" stroke="{{STROKE}}" stroke-width="2"/>
  `;

  switch (trait) {
    case 'Standard Cloak':
      return baseCloak.replace(/{{FILL}}/g, '#1a1a1a').replace(/{{STROKE}}/g, '#333333');
    
    case 'Tech Fabric':
      return `
        <defs>
          <pattern id="techPattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="20" y2="20" stroke="#00ff00" stroke-width="0.5" opacity="0.3"/>
          </pattern>
        </defs>
        ${baseCloak.replace(/{{FILL}}/g, 'url(#techPattern)').replace(/{{STROKE}}/g, '#00ff00')}
      `;
    
    case 'Armored Cloak':
      return `
        ${baseCloak.replace(/{{FILL}}/g, '#2a2a2a').replace(/{{STROKE}}/g, '#666666')}
        <rect x="350" y="300" width="100" height="80" fill="#444444" stroke="#888888" stroke-width="2"/>
        <rect x="350" y="400" width="100" height="80" fill="#444444" stroke="#888888" stroke-width="2"/>
      `;
    
    case 'Holo Cloak':
      return `
        <defs>
          <linearGradient id="holoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#ff00ff;stop-opacity:0.3" />
            <stop offset="50%" style="stop-color:#00ffff;stop-opacity:0.3" />
            <stop offset="100%" style="stop-color:#ff00ff;stop-opacity:0.3" />
          </linearGradient>
        </defs>
        ${baseCloak.replace(/{{FILL}}/g, 'url(#holoGrad)').replace(/{{STROKE}}/g, '#00ffff')}
      `;
    
    case 'Ghost Cloak':
      const ghostCloak = baseCloak.replace(/{{FILL}}/g, '#1a1a1a').replace(/{{STROKE}}/g, '#666666');
      return `<g opacity="0.4">${ghostCloak}</g>`;
    
    case 'Bitcoin Cloak':
      return `
        ${baseCloak.replace(/{{FILL}}/g, '#1a1a1a').replace(/{{STROKE}}/g, '#f7931a')}
        <text x="400" y="400" text-anchor="middle" font-family="monospace" font-size="60" fill="#f7931a" opacity="0.3">₿</text>
      `;
    
    default:
      return baseCloak.replace(/{{FILL}}/g, '#1a1a1a').replace(/{{STROKE}}/g, '#333333');
  }
}

// Mask SVG generators
function generateMask(trait: string): string {
  switch (trait) {
    case 'Blank Mask':
      return `<ellipse cx="400" cy="180" rx="60" ry="70" fill="#0a0a0a" stroke="#333333" stroke-width="2"/>`;
    
    case 'V Mask':
      return `
        <ellipse cx="400" cy="180" rx="60" ry="70" fill="#ffffff" stroke="#333333" stroke-width="2"/>
        <path d="M 370 190 L 400 220 L 430 190" stroke="#f7931a" stroke-width="3" fill="none"/>
      `;
    
    case 'Cyber Mask':
      return `
        <ellipse cx="400" cy="180" rx="60" ry="70" fill="#1a1a1a" stroke="#00ff00" stroke-width="2"/>
        <line x1="370" y1="180" x2="430" y2="180" stroke="#00ff00" stroke-width="2"/>
      `;
    
    case 'Skull Mask':
      return `
        <ellipse cx="400" cy="180" rx="60" ry="70" fill="#d0d0d0" stroke="#333333" stroke-width="2"/>
        <ellipse cx="385" cy="170" rx="10" ry="15" fill="#000000"/>
        <ellipse cx="415" cy="170" rx="10" ry="15" fill="#000000"/>
        <path d="M 385 195 Q 400 200 415 195" stroke="#000000" stroke-width="2" fill="none"/>
      `;
    
    case 'Glitch Face':
      return `
        <ellipse cx="400" cy="180" rx="60" ry="70" fill="#1a1a1a" stroke="#ff00ff" stroke-width="2"/>
        <rect x="380" y="170" width="40" height="3" fill="#00ff00"/>
        <rect x="370" y="185" width="60" height="3" fill="#ff0000"/>
        <rect x="385" y="200" width="30" height="3" fill="#0000ff"/>
      `;
    
    case 'Bitcoin Mask':
      return `
        <ellipse cx="400" cy="180" rx="60" ry="70" fill="#1a1a1a" stroke="#f7931a" stroke-width="2"/>
        <text x="400" y="195" text-anchor="middle" font-family="monospace" font-size="40" fill="#f7931a">₿</text>
      `;
    
    case 'Satoshi Mask':
      return `
        <ellipse cx="400" cy="180" rx="60" ry="70" fill="#000000" stroke="#f7931a" stroke-width="3"/>
        <text x="400" y="190" text-anchor="middle" font-family="monospace" font-size="20" fill="#f7931a">?</text>
      `;
    
    default:
      return `<ellipse cx="400" cy="180" rx="60" ry="70" fill="#0a0a0a" stroke="#333333" stroke-width="2"/>`;
  }
}

// Eyes SVG generators
function generateEyes(trait: string): string {
  switch (trait) {
    case 'No Eyes':
      return '';
    
    case 'Orange Glow':
      return `
        <ellipse cx="380" cy="175" rx="8" ry="12" fill="#f7931a" opacity="0.8"/>
        <ellipse cx="420" cy="175" rx="8" ry="12" fill="#f7931a" opacity="0.8"/>
      `;
    
    case 'Green Code':
      return `
        <text x="380" y="180" text-anchor="middle" font-family="monospace" font-size="12" fill="#00ff00">1</text>
        <text x="420" y="180" text-anchor="middle" font-family="monospace" font-size="12" fill="#00ff00">0</text>
      `;
    
    case 'Binary Eyes':
      return `
        <text x="380" y="180" text-anchor="middle" font-family="monospace" font-size="10" fill="#ffffff">101</text>
        <text x="420" y="180" text-anchor="middle" font-family="monospace" font-size="10" fill="#ffffff">010</text>
      `;
    
    case 'Lightning Eyes':
      return `
        <path d="M 375 165 L 385 175 L 380 175 L 390 185" stroke="#ffff00" stroke-width="2" fill="none"/>
        <path d="M 425 165 L 415 175 L 420 175 L 410 185" stroke="#ffff00" stroke-width="2" fill="none"/>
      `;
    
    case 'Red Alert':
      return `
        <ellipse cx="380" cy="175" rx="10" ry="14" fill="#ff0000" opacity="0.9"/>
        <ellipse cx="420" cy="175" rx="10" ry="14" fill="#ff0000" opacity="0.9"/>
      `;
    
    case 'All-Seeing':
      return `
        <circle cx="400" cy="175" r="25" fill="none" stroke="#f7931a" stroke-width="2"/>
        <circle cx="400" cy="175" r="15" fill="#f7931a"/>
        <circle cx="400" cy="175" r="8" fill="#000000"/>
      `;
    
    default:
      return '';
  }
}

// Accessory SVG generators
function generateAccessory(trait: string): string {
  switch (trait) {
    case 'None':
      return '';
    
    case 'Bitcoin Chain':
      return `
        <line x1="350" y1="250" x2="450" y2="250" stroke="#f7931a" stroke-width="3"/>
        <circle cx="400" cy="260" r="15" fill="none" stroke="#f7931a" stroke-width="2"/>
        <text x="400" y="267" text-anchor="middle" font-family="monospace" font-size="16" fill="#f7931a">₿</text>
      `;
    
    case 'Key Fragment':
      return `
        <rect x="420" y="240" width="50" height="5" fill="#888888"/>
        <circle cx="445" cy="242" r="8" fill="none" stroke="#888888" stroke-width="2"/>
      `;
    
    case 'Node Beacon':
      return `
        <circle cx="350" cy="300" r="8" fill="#00ff00" opacity="0.6"/>
        <circle cx="350" cy="300" r="12" fill="none" stroke="#00ff00" stroke-width="1" opacity="0.4"/>
      `;
    
    case 'Lightning Bolt':
      return `
        <path d="M 450 280 L 460 300 L 455 300 L 465 320" stroke="#ffff00" stroke-width="3" fill="none"/>
      `;
    
    case 'Timestamp':
      return `
        <text x="400" y="260" text-anchor="middle" font-family="monospace" font-size="10" fill="#666666">840000</text>
      `;
    
    case 'Genesis Coin':
      return `
        <circle cx="470" cy="260" r="20" fill="#f7931a" opacity="0.8"/>
        <text x="470" y="268" text-anchor="middle" font-family="monospace" font-size="20" fill="#000000">₿</text>
      `;
    
    default:
      return '';
  }
}

// Effect SVG generators
function generateEffect(trait: string): string {
  switch (trait) {
    case 'None':
      return '';
    
    case 'Subtle Glow':
      return `
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
      `;
    
    case 'Data Stream':
      return `
        <g opacity="0.3">
          <text x="100" y="100" font-family="monospace" font-size="10" fill="#00ff00">0101010</text>
          <text x="150" y="600" font-family="monospace" font-size="10" fill="#00ff00">1101001</text>
          <text x="600" y="300" font-family="monospace" font-size="10" fill="#00ff00">1010111</text>
        </g>
      `;
    
    case 'Glitch Artifacts':
      return `
        <rect x="200" y="150" width="50" height="3" fill="#ff0000" opacity="0.6"/>
        <rect x="500" y="400" width="70" height="3" fill="#00ff00" opacity="0.6"/>
        <rect x="300" y="600" width="40" height="3" fill="#0000ff" opacity="0.6"/>
      `;
    
    case 'Holo Aura':
      return `
        <circle cx="400" cy="400" r="350" fill="none" stroke="url(#holoGrad)" stroke-width="2" opacity="0.3"/>
      `;
    
    case 'Lightning Aura':
      return `
        <circle cx="400" cy="400" r="330" fill="none" stroke="#ffff00" stroke-width="3" opacity="0.4"/>
        <path d="M 400 70 L 410 100 L 405 100 L 415 130" stroke="#ffff00" stroke-width="2" fill="none" opacity="0.6"/>
      `;
    
    case 'Legendary Aura':
      return `
        <defs>
          <radialGradient id="legendGrad">
            <stop offset="0%" style="stop-color:#f7931a;stop-opacity:0" />
            <stop offset="100%" style="stop-color:#f7931a;stop-opacity:0.3" />
          </radialGradient>
        </defs>
        <circle cx="400" cy="400" r="380" fill="url(#legendGrad)"/>
      `;
    
    default:
      return '';
  }
}

// Main function to generate complete SVG
export function generateCharacterSVG(traits: CharacterTraits): string {
  const background = generateBackground(traits.background);
  const cloak = generateCloak(traits.cloak);
  const mask = generateMask(traits.mask);
  const eyesSVG = generateEyes(traits.eyes);
  const accessory = generateAccessory(traits.accessory);
  const effect = generateEffect(traits.effect);
  
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <title>The Secret Society #${traits.id}</title>
  <desc>Background: ${traits.background} | Cloak: ${traits.cloak} | Mask: ${traits.mask} | Eyes: ${traits.eyes} | Accessory: ${traits.accessory} | Effect: ${traits.effect} | Rarity: ${traits.rarityTier}</desc>
  
  <!-- Background Layer -->
  ${background}
  
  <!-- Effect Layer (behind) -->
  ${effect}
  
  <!-- Cloak Layer -->
  ${cloak}
  
  <!-- Mask Layer -->
  ${mask}
  
  <!-- Eyes Layer -->
  ${eyesSVG}
  
  <!-- Accessory Layer -->
  ${accessory}
  
  <!-- Metadata -->
  <text x="10" y="${HEIGHT - 10}" font-family="monospace" font-size="10" fill="#666666" opacity="0.5">#${traits.id} | ${traits.rarityTier.toUpperCase()}</text>
</svg>`;
}

// Generate optimized SVG (remove whitespace)
export function generateOptimizedSVG(traits: CharacterTraits): string {
  const svg = generateCharacterSVG(traits);
  return svg
    .replace(/\s+/g, ' ') // Replace multiple spaces with single space
    .replace(/>\s+</g, '><') // Remove spaces between tags
    .trim();
}
