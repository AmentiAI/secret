// REAL character SVG generation - Cyberpunk Bitcoin avatars
// Full body characters with distinct features

import { CharacterTraits } from './traits';

const WIDTH = 800;
const HEIGHT = 800;

// Skin tones
const skinTones = [
  '#FFE0BD', // Light
  '#F1C27D', // Medium light
  '#C68642', // Medium
  '#8D5524', // Medium dark
  '#5D3A1A', // Dark
];

function getSkinTone(id: number): string {
  return skinTones[id % skinTones.length];
}

// Background generators
function generateBackground(trait: string): string {
  switch (trait) {
    case 'Void':
      return `<rect width="${WIDTH}" height="${HEIGHT}" fill="#000000"/>`;
    
    case 'Matrix Rain':
      return `
        <rect width="${WIDTH}" height="${HEIGHT}" fill="#000000"/>
        <defs>
          <pattern id="matrix" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <text x="10" y="15" font-family="monospace" font-size="14" fill="#00ff00" opacity="0.4">01</text>
            <text x="25" y="35" font-family="monospace" font-size="14" fill="#00ff00" opacity="0.2">10</text>
          </pattern>
        </defs>
        <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#matrix)"/>
      `;
    
    case 'Orange Gradient':
      return `
        <defs>
          <linearGradient id="orangeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style="stop-color:#1a0e00;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#f7931a;stop-opacity:0.2" />
          </linearGradient>
        </defs>
        <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#orangeGrad)"/>
      `;
    
    case 'Circuit Board':
      return `
        <rect width="${WIDTH}" height="${HEIGHT}" fill="#0a0a0a"/>
        <g stroke="#f7931a" stroke-width="1" fill="none" opacity="0.3">
          <path d="M 100 100 L 300 100 L 300 200 M 300 150 L 500 150 L 500 300"/>
          <path d="M 200 400 L 400 400 L 400 600 M 500 500 L 700 500"/>
          <circle cx="300" cy="100" r="5" fill="#f7931a"/>
          <circle cx="500" cy="150" r="5" fill="#f7931a"/>
          <circle cx="400" cy="400" r="5" fill="#f7931a"/>
        </g>
      `;
    
    case 'Glitch Grid':
      return `
        <rect width="${WIDTH}" height="${HEIGHT}" fill="#000000"/>
        <g opacity="0.3">
          <rect x="0" y="150" width="${WIDTH}" height="2" fill="#ff0000"/>
          <rect x="0" y="350" width="${WIDTH}" height="2" fill="#00ff00"/>
          <rect x="0" y="550" width="${WIDTH}" height="2" fill="#0000ff"/>
          <rect x="200" y="0" width="2" height="${HEIGHT}" fill="#ff00ff"/>
          <rect x="600" y="0" width="2" height="${HEIGHT}" fill="#00ffff"/>
        </g>
      `;
    
    case 'Genesis Block':
      return `
        <rect width="${WIDTH}" height="${HEIGHT}" fill="#000000"/>
        <text x="400" y="400" text-anchor="middle" font-family="monospace" font-size="11" fill="#f7931a" opacity="0.15" transform="rotate(-45 400 400)">
          000000000019d6689c085ae165831e934ff763ae46a2a6c172b3f1b60a8ce26f
        </text>
      `;
    
    case "Satoshi's Vision":
      return `
        <rect width="${WIDTH}" height="${HEIGHT}" fill="#000000"/>
        <defs>
          <radialGradient id="visionGrad">
            <stop offset="0%" style="stop-color:#f7931a;stop-opacity:0.4" />
            <stop offset="100%" style="stop-color:#000000;stop-opacity:0" />
          </radialGradient>
        </defs>
        <circle cx="400" cy="400" r="350" fill="url(#visionGrad)"/>
        <circle cx="400" cy="400" r="250" fill="none" stroke="#f7931a" stroke-width="1" opacity="0.2"/>
      `;
    
    default:
      return `<rect width="${WIDTH}" height="${HEIGHT}" fill="#000000"/>`;
  }
}

// Head/Face generator
function generateHead(trait: string, skinTone: string, id: number): string {
  const baseX = 400;
  const baseY = 250;
  
  switch (trait) {
    case 'Blank Mask':
      return `
        <!-- Head -->
        <ellipse cx="${baseX}" cy="${baseY}" rx="80" ry="100" fill="${skinTone}"/>
        <!-- Neck -->
        <rect x="${baseX - 25}" y="${baseY + 80}" width="50" height="50" fill="${skinTone}"/>
      `;
    
    case 'V Mask':
      return `
        <!-- Head -->
        <ellipse cx="${baseX}" cy="${baseY}" rx="80" ry="100" fill="#ffffff"/>
        <!-- Mustache -->
        <path d="M 360 ${baseY + 10} Q 400 ${baseY + 20} 440 ${baseY + 10}" stroke="#333333" stroke-width="3" fill="none"/>
        <!-- Goatee -->
        <ellipse cx="${baseX}" cy="${baseY + 30}" rx="15" ry="20" fill="#333333"/>
        <!-- Smile -->
        <path d="M 360 ${baseY + 50} Q 400 ${baseY + 70} 440 ${baseY + 50}" stroke="#f7931a" stroke-width="3" fill="none"/>
        <!-- Eyes -->
        <ellipse cx="370" cy="${baseY - 10}" rx="12" ry="8" fill="#000000"/>
        <ellipse cx="430" cy="${baseY - 10}" rx="12" ry="8" fill="#000000"/>
        <!-- Neck -->
        <rect x="${baseX - 25}" y="${baseY + 80}" width="50" height="50" fill="${skinTone}"/>
      `;
    
    case 'Cyber Mask':
      return `
        <!-- Head -->
        <ellipse cx="${baseX}" cy="${baseY}" rx="80" ry="100" fill="${skinTone}"/>
        <!-- Cyber visor -->
        <rect x="${baseX - 70}" y="${baseY - 20}" width="140" height="35" rx="5" fill="#00ff00" opacity="0.8"/>
        <!-- Visor lines -->
        <line x1="${baseX - 60}" y1="${baseY}" x2="${baseX + 60}" y2="${baseY}" stroke="#000000" stroke-width="1"/>
        <!-- Mouth guard -->
        <rect x="${baseX - 40}" y="${baseY + 30}" width="80" height="30" rx="5" fill="#333333"/>
        <line x1="${baseX - 30}" y1="${baseY + 45}" x2="${baseX + 30}" y2="${baseY + 45}" stroke="#00ff00" stroke-width="1"/>
        <!-- Neck -->
        <rect x="${baseX - 25}" y="${baseY + 80}" width="50" height="50" fill="${skinTone}"/>
      `;
    
    case 'Skull Mask':
      return `
        <!-- Head (white skull) -->
        <ellipse cx="${baseX}" cy="${baseY}" rx="80" ry="100" fill="#e0e0e0"/>
        <!-- Eye sockets -->
        <ellipse cx="370" cy="${baseY - 10}" rx="18" ry="25" fill="#000000"/>
        <ellipse cx="430" cy="${baseY - 10}" rx="18" ry="25" fill="#000000"/>
        <!-- Nose -->
        <path d="M 390 ${baseY + 20} L 400 ${baseY + 35} L 410 ${baseY + 20} Z" fill="#000000"/>
        <!-- Teeth -->
        <g fill="#000000">
          <rect x="370" y="${baseY + 50}" width="10" height="15" rx="2"/>
          <rect x="385" y="${baseY + 50}" width="10" height="15" rx="2"/>
          <rect x="405" y="${baseY + 50}" width="10" height="15" rx="2"/>
          <rect x="420" y="${baseY + 50}" width="10" height="15" rx="2"/>
        </g>
        <!-- Neck -->
        <rect x="${baseX - 25}" y="${baseY + 80}" width="50" height="50" fill="${skinTone}"/>
      `;
    
    case 'Glitch Face':
      return `
        <!-- Head -->
        <ellipse cx="${baseX}" cy="${baseY}" rx="80" ry="100" fill="${skinTone}"/>
        <!-- Glitch rectangles -->
        <rect x="350" y="${baseY - 30}" width="50" height="4" fill="#ff0000" opacity="0.8"/>
        <rect x="420" y="${baseY - 20}" width="40" height="4" fill="#00ff00" opacity="0.8"/>
        <rect x="340" y="${baseY + 10}" width="60" height="4" fill="#0000ff" opacity="0.8"/>
        <rect x="410" y="${baseY + 30}" width="50" height="4" fill="#ff00ff" opacity="0.8"/>
        <!-- Eyes (digital) -->
        <text x="370" y="${baseY}" font-family="monospace" font-size="20" fill="#00ff00">&#9632;</text>
        <text x="420" y="${baseY}" font-family="monospace" font-size="20" fill="#00ff00">&#9632;</text>
        <!-- Neck -->
        <rect x="${baseX - 25}" y="${baseY + 80}" width="50" height="50" fill="${skinTone}"/>
      `;
    
    case 'Bitcoin Mask':
      return `
        <!-- Head -->
        <ellipse cx="${baseX}" cy="${baseY}" rx="80" ry="100" fill="#f7931a" opacity="0.9"/>
        <!-- Bitcoin symbol -->
        <text x="${baseX}" y="${baseY + 20}" text-anchor="middle" font-family="Arial, sans-serif" font-size="80" font-weight="bold" fill="#000000">₿</text>
        <!-- Neck -->
        <rect x="${baseX - 25}" y="${baseY + 80}" width="50" height="50" fill="${skinTone}"/>
      `;
    
    case 'Satoshi Mask':
      return `
        <!-- Head (mystery) -->
        <ellipse cx="${baseX}" cy="${baseY}" rx="80" ry="100" fill="#000000"/>
        <!-- Question mark -->
        <text x="${baseX}" y="${baseY + 30}" text-anchor="middle" font-family="Arial, sans-serif" font-size="90" font-weight="bold" fill="#f7931a">?</text>
        <!-- Glow -->
        <circle cx="${baseX}" cy="${baseY}" r="95" fill="none" stroke="#f7931a" stroke-width="2" opacity="0.3"/>
        <!-- Neck -->
        <rect x="${baseX - 25}" y="${baseY + 80}" width="50" height="50" fill="${skinTone}"/>
      `;
    
    default:
      return `
        <!-- Head -->
        <ellipse cx="${baseX}" cy="${baseY}" rx="80" ry="100" fill="${skinTone}"/>
        <!-- Neck -->
        <rect x="${baseX - 25}" y="${baseY + 80}" width="50" height="50" fill="${skinTone}"/>
      `;
  }
}

// Body/Torso generator
function generateBody(cloakTrait: string): string {
  const baseX = 400;
  const baseY = 350;
  
  switch (cloakTrait) {
    case 'Standard Cloak':
      return `
        <!-- Torso -->
        <rect x="${baseX - 80}" y="${baseY}" width="160" height="200" rx="10" fill="#1a1a1a"/>
        <!-- Arms -->
        <rect x="${baseX - 120}" y="${baseY + 20}" width="35" height="150" rx="8" fill="#1a1a1a"/>
        <rect x="${baseX + 85}" y="${baseY + 20}" width="35" height="150" rx="8" fill="#1a1a1a"/>
        <!-- Belt -->
        <rect x="${baseX - 90}" y="${baseY + 100}" width="180" height="10" fill="#333333"/>
      `;
    
    case 'Tech Fabric':
      return `
        <!-- Torso -->
        <rect x="${baseX - 80}" y="${baseY}" width="160" height="200" rx="10" fill="#1a1a1a"/>
        <!-- Circuit patterns -->
        <g stroke="#00ff00" stroke-width="1" fill="none" opacity="0.5">
          <path d="M ${baseX - 60} ${baseY + 30} L ${baseX - 20} ${baseY + 30} L ${baseX - 20} ${baseY + 80}"/>
          <path d="M ${baseX + 60} ${baseY + 50} L ${baseX + 20} ${baseY + 50} L ${baseX + 20} ${baseY + 100}"/>
          <circle cx="${baseX - 20}" cy="${baseY + 30}" r="3" fill="#00ff00"/>
          <circle cx="${baseX + 20}" cy="${baseY + 50}" r="3" fill="#00ff00"/>
        </g>
        <!-- Arms -->
        <rect x="${baseX - 120}" y="${baseY + 20}" width="35" height="150" rx="8" fill="#1a1a1a"/>
        <rect x="${baseX + 85}" y="${baseY + 20}" width="35" height="150" rx="8" fill="#1a1a1a"/>
      `;
    
    case 'Armored Cloak':
      return `
        <!-- Torso -->
        <rect x="${baseX - 80}" y="${baseY}" width="160" height="200" rx="10" fill="#2a2a2a"/>
        <!-- Armor plates -->
        <rect x="${baseX - 70}" y="${baseY + 10}" width="140" height="40" rx="5" fill="#444444" stroke="#888888" stroke-width="2"/>
        <rect x="${baseX - 70}" y="${baseY + 60}" width="140" height="40" rx="5" fill="#444444" stroke="#888888" stroke-width="2"/>
        <rect x="${baseX - 70}" y="${baseY + 110}" width="140" height="40" rx="5" fill="#444444" stroke="#888888" stroke-width="2"/>
        <!-- Arms -->
        <rect x="${baseX - 120}" y="${baseY + 20}" width="35" height="150" rx="8" fill="#444444"/>
        <rect x="${baseX + 85}" y="${baseY + 20}" width="35" height="150" rx="8" fill="#444444"/>
      `;
    
    case 'Holo Cloak':
      return `
        <defs>
          <linearGradient id="holoBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#ff00ff;stop-opacity:0.6" />
            <stop offset="50%" style="stop-color:#00ffff;stop-opacity:0.6" />
            <stop offset="100%" style="stop-color:#ff00ff;stop-opacity:0.6" />
          </linearGradient>
        </defs>
        <!-- Torso -->
        <rect x="${baseX - 80}" y="${baseY}" width="160" height="200" rx="10" fill="url(#holoBodyGrad)"/>
        <!-- Shimmer lines -->
        <g stroke="#ffffff" stroke-width="1" opacity="0.4">
          <line x1="${baseX - 70}" y1="${baseY + 50}" x2="${baseX + 70}" y2="${baseY + 50}"/>
          <line x1="${baseX - 70}" y1="${baseY + 100}" x2="${baseX + 70}" y2="${baseY + 100}"/>
          <line x1="${baseX - 70}" y1="${baseY + 150}" x2="${baseX + 70}" y2="${baseY + 150}"/>
        </g>
        <!-- Arms -->
        <rect x="${baseX - 120}" y="${baseY + 20}" width="35" height="150" rx="8" fill="url(#holoBodyGrad)"/>
        <rect x="${baseX + 85}" y="${baseY + 20}" width="35" height="150" rx="8" fill="url(#holoBodyGrad)"/>
      `;
    
    case 'Ghost Cloak':
      return `
        <g opacity="0.4">
          <!-- Torso -->
          <rect x="${baseX - 80}" y="${baseY}" width="160" height="200" rx="10" fill="#1a1a1a" stroke="#666666" stroke-width="2"/>
          <!-- Arms -->
          <rect x="${baseX - 120}" y="${baseY + 20}" width="35" height="150" rx="8" fill="#1a1a1a" stroke="#666666" stroke-width="2"/>
          <rect x="${baseX + 85}" y="${baseY + 20}" width="35" height="150" rx="8" fill="#1a1a1a" stroke="#666666" stroke-width="2"/>
        </g>
      `;
    
    case 'Bitcoin Cloak':
      return `
        <!-- Torso -->
        <rect x="${baseX - 80}" y="${baseY}" width="160" height="200" rx="10" fill="#1a1a1a" stroke="#f7931a" stroke-width="3"/>
        <!-- Bitcoin symbol on chest -->
        <circle cx="${baseX}" cy="${baseY + 80}" r="40" fill="none" stroke="#f7931a" stroke-width="2"/>
        <text x="${baseX}" y="${baseY + 100}" text-anchor="middle" font-family="Arial, sans-serif" font-size="50" font-weight="bold" fill="#f7931a">₿</text>
        <!-- Arms -->
        <rect x="${baseX - 120}" y="${baseY + 20}" width="35" height="150" rx="8" fill="#1a1a1a" stroke="#f7931a" stroke-width="2"/>
        <rect x="${baseX + 85}" y="${baseY + 20}" width="35" height="150" rx="8" fill="#1a1a1a" stroke="#f7931a" stroke-width="2"/>
      `;
    
    default:
      return `
        <!-- Torso -->
        <rect x="${baseX - 80}" y="${baseY}" width="160" height="200" rx="10" fill="#1a1a1a"/>
        <!-- Arms -->
        <rect x="${baseX - 120}" y="${baseY + 20}" width="35" height="150" rx="8" fill="#1a1a1a"/>
        <rect x="${baseX + 85}" y="${baseY + 20}" width="35" height="150" rx="8" fill="#1a1a1a"/>
      `;
  }
}

// Eyes generator (on top of head/mask)
function generateEyes(trait: string): string {
  const baseX = 400;
  const baseY = 240;
  
  switch (trait) {
    case 'No Eyes':
      return '';
    
    case 'Orange Glow':
      return `
        <ellipse cx="370" cy="${baseY}" rx="15" ry="10" fill="#f7931a" opacity="0.9"/>
        <ellipse cx="430" cy="${baseY}" rx="15" ry="10" fill="#f7931a" opacity="0.9"/>
        <ellipse cx="370" cy="${baseY}" rx="8" ry="6" fill="#ffffff"/>
        <ellipse cx="430" cy="${baseY}" rx="8" ry="6" fill="#ffffff"/>
      `;
    
    case 'Green Code':
      return `
        <rect x="360" y="${baseY - 8}" width="25" height="16" fill="#00ff00" opacity="0.8"/>
        <rect x="420" y="${baseY - 8}" width="25" height="16" fill="#00ff00" opacity="0.8"/>
        <text x="372" y="${baseY + 5}" font-family="monospace" font-size="12" fill="#000000">01</text>
        <text x="432" y="${baseY + 5}" font-family="monospace" font-size="12" fill="#000000">10</text>
      `;
    
    case 'Binary Eyes':
      return `
        <text x="370" y="${baseY + 5}" text-anchor="middle" font-family="monospace" font-size="16" fill="#ffffff" font-weight="bold">101</text>
        <text x="430" y="${baseY + 5}" text-anchor="middle" font-family="monospace" font-size="16" fill="#ffffff" font-weight="bold">010</text>
      `;
    
    case 'Lightning Eyes':
      return `
        <ellipse cx="370" cy="${baseY}" rx="15" ry="10" fill="#ffff00" opacity="0.9"/>
        <ellipse cx="430" cy="${baseY}" rx="15" ry="10" fill="#ffff00" opacity="0.9"/>
        <path d="M 365 ${baseY - 8} L 375 ${baseY} L 370 ${baseY} L 380 ${baseY + 8}" stroke="#ffffff" stroke-width="2" fill="none"/>
        <path d="M 425 ${baseY - 8} L 435 ${baseY} L 430 ${baseY} L 440 ${baseY + 8}" stroke="#ffffff" stroke-width="2" fill="none"/>
      `;
    
    case 'Red Alert':
      return `
        <ellipse cx="370" cy="${baseY}" rx="18" ry="12" fill="#ff0000" opacity="0.95"/>
        <ellipse cx="430" cy="${baseY}" rx="18" ry="12" fill="#ff0000" opacity="0.95"/>
        <ellipse cx="370" cy="${baseY}" rx="10" ry="8" fill="#ffffff"/>
        <ellipse cx="430" cy="${baseY}" rx="10" ry="8" fill="#ffffff"/>
        <circle cx="370" cy="${baseY}" r="22" fill="none" stroke="#ff0000" stroke-width="2" opacity="0.5"/>
        <circle cx="430" cy="${baseY}" r="22" fill="none" stroke="#ff0000" stroke-width="2" opacity="0.5"/>
      `;
    
    case 'All-Seeing':
      return `
        <circle cx="${400}" cy="${baseY}" r="35" fill="none" stroke="#f7931a" stroke-width="3"/>
        <circle cx="${400}" cy="${baseY}" r="25" fill="#f7931a"/>
        <circle cx="${400}" cy="${baseY}" r="15" fill="#000000"/>
        <circle cx="${400}" cy="${baseY}" r="5" fill="#ffffff"/>
        <line x1="365" y1="${baseY - 35}" x2="355" y2="${baseY - 50}" stroke="#f7931a" stroke-width="2"/>
        <line x1="435" y1="${baseY - 35}" x2="445" y2="${baseY - 50}" stroke="#f7931a" stroke-width="2"/>
        <line x1="400" y1="${baseY - 35}" x2="400" y2="${baseY - 55}" stroke="#f7931a" stroke-width="2"/>
      `;
    
    default:
      return '';
  }
}

// Accessory generator
function generateAccessory(trait: string): string {
  const baseX = 400;
  
  switch (trait) {
    case 'None':
      return '';
    
    case 'Bitcoin Chain':
      return `
        <!-- Chain -->
        <path d="M 350 340 Q 400 360 450 340" stroke="#f7931a" stroke-width="4" fill="none"/>
        <!-- Pendant -->
        <circle cx="400" cy="370" r="25" fill="#f7931a"/>
        <text x="400" y="383" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#000000">₿</text>
      `;
    
    case 'Key Fragment':
      return `
        <!-- Key hanging from neck -->
        <g transform="translate(450, 360)">
          <rect x="0" y="0" width="60" height="8" rx="4" fill="#888888"/>
          <circle cx="5" cy="4" r="6" fill="none" stroke="#888888" stroke-width="2"/>
          <rect x="50" y="-5" width="4" height="8" fill="#888888"/>
          <rect x="56" y="-5" width="4" height="8" fill="#888888"/>
        </g>
      `;
    
    case 'Node Beacon':
      return `
        <!-- Beacon on shoulder -->
        <circle cx="330" cy="370" r="12" fill="#00ff00" opacity="0.8"/>
        <circle cx="330" cy="370" r="18" fill="none" stroke="#00ff00" stroke-width="2" opacity="0.4"/>
        <circle cx="330" cy="370" r="24" fill="none" stroke="#00ff00" stroke-width="1" opacity="0.2"/>
      `;
    
    case 'Lightning Bolt':
      return `
        <!-- Lightning emblem on chest -->
        <path d="M 420 420 L 435 450 L 425 450 L 440 480" stroke="#ffff00" stroke-width="4" fill="none"/>
      `;
    
    case 'Timestamp':
      return `
        <!-- Block height tattoo on neck -->
        <text x="400" y="340" text-anchor="middle" font-family="monospace" font-size="14" fill="#f7931a" font-weight="bold">840000</text>
      `;
    
    case 'Genesis Coin':
      return `
        <!-- Coin in hand -->
        <circle cx="500" cy="450" r="28" fill="#f7931a"/>
        <circle cx="500" cy="450" r="24" fill="none" stroke="#000000" stroke-width="2"/>
        <text x="500" y="462" text-anchor="middle" font-family="Arial, sans-serif" font-size="32" font-weight="bold" fill="#000000">₿</text>
      `;
    
    default:
      return '';
  }
}

// Effect layer
function generateEffect(trait: string): string {
  switch (trait) {
    case 'None':
      return '';
    
    case 'Subtle Glow':
      return `
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
      `;
    
    case 'Data Stream':
      return `
        <g opacity="0.3" font-family="monospace" font-size="12" fill="#00ff00">
          <text x="100" y="150">01010101</text>
          <text x="650" y="300">11001100</text>
          <text x="120" y="600">10101010</text>
          <text x="600" y="650">01110011</text>
        </g>
      `;
    
    case 'Glitch Artifacts':
      return `
        <g opacity="0.6">
          <rect x="250" y="200" width="80" height="4" fill="#ff0000"/>
          <rect x="500" y="400" width="100" height="4" fill="#00ff00"/>
          <rect x="350" y="550" width="60" height="4" fill="#0000ff"/>
        </g>
      `;
    
    case 'Holo Aura':
      return `
        <defs>
          <linearGradient id="holoAuraGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#ff00ff;stop-opacity:0.2" />
            <stop offset="50%" style="stop-color:#00ffff;stop-opacity:0.2" />
            <stop offset="100%" style="stop-color:#ff00ff;stop-opacity:0.2" />
          </linearGradient>
        </defs>
        <circle cx="400" cy="400" r="350" fill="none" stroke="url(#holoAuraGrad)" stroke-width="4"/>
      `;
    
    case 'Lightning Aura':
      return `
        <circle cx="400" cy="400" r="360" fill="none" stroke="#ffff00" stroke-width="3" opacity="0.4"/>
        <g opacity="0.5">
          <path d="M 400 40 L 415 80 L 405 80 L 425 120" stroke="#ffff00" stroke-width="3" fill="none"/>
          <path d="M 700 400 L 660 415 L 660 405 L 620 425" stroke="#ffff00" stroke-width="3" fill="none"/>
        </g>
      `;
    
    case 'Legendary Aura':
      return `
        <defs>
          <radialGradient id="legendAuraGrad">
            <stop offset="0%" style="stop-color:#f7931a;stop-opacity:0" />
            <stop offset="70%" style="stop-color:#f7931a;stop-opacity:0.1" />
            <stop offset="100%" style="stop-color:#f7931a;stop-opacity:0.4" />
          </radialGradient>
        </defs>
        <circle cx="400" cy="400" r="390" fill="url(#legendAuraGrad)"/>
        <circle cx="400" cy="400" r="370" fill="none" stroke="#f7931a" stroke-width="2" opacity="0.3"/>
      `;
    
    default:
      return '';
  }
}

// Main character generator
export function generateCharacterSVG(traits: CharacterTraits): string {
  const skinTone = getSkinTone(traits.id);
  
  const background = generateBackground(traits.background);
  const effect = generateEffect(traits.effect);
  const body = generateBody(traits.cloak);
  const head = generateHead(traits.mask, skinTone, traits.id);
  const eyes = generateEyes(traits.eyes);
  const accessory = generateAccessory(traits.accessory);
  
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <title>The Secret Society #${traits.id}</title>
  <desc>Background: ${traits.background} | Cloak: ${traits.cloak} | Mask: ${traits.mask} | Eyes: ${traits.eyes} | Accessory: ${traits.accessory} | Effect: ${traits.effect} | Rarity: ${traits.rarityTier}</desc>
  
  <!-- Background -->
  ${background}
  
  <!-- Effect (behind character) -->
  ${effect}
  
  <!-- Body/Torso -->
  ${body}
  
  <!-- Head/Face -->
  ${head}
  
  <!-- Eyes (on top of head) -->
  ${eyes}
  
  <!-- Accessories -->
  ${accessory}
  
  <!-- Metadata -->
  <text x="10" y="${HEIGHT - 10}" font-family="monospace" font-size="12" fill="#666666" opacity="0.7">#${traits.id} | ${traits.rarityTier.toUpperCase()}</text>
</svg>`;
}

// Optimized version
export function generateOptimizedSVG(traits: CharacterTraits): string {
  const svg = generateCharacterSVG(traits);
  return svg
    .replace(/\s+/g, ' ')
    .replace(/>\s+</g, '><')
    .trim();
}
