// Export all 1000 characters as SVG files
// Run with: tsx scripts/export-all.ts

import fs from 'fs';
import path from 'path';
import { generateAllCharacters } from '../lib/traits';
import { generateCharacterSVG, generateOptimizedSVG } from '../lib/svg-generator';

const OUTPUT_DIR = path.join(process.cwd(), 'output', 'svgs');
const METADATA_FILE = path.join(process.cwd(), 'output', 'metadata.json');

// Create output directory
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

console.log('🎨 Generating all 1,000 characters...');

const characters = generateAllCharacters();
const metadata: any[] = [];

let totalSize = 0;
let minSize = Infinity;
let maxSize = 0;

characters.forEach((char, index) => {
  // Generate optimized SVG
  const svg = generateOptimizedSVG(char);
  const filename = `secret-society-${String(char.id).padStart(4, '0')}.svg`;
  const filepath = path.join(OUTPUT_DIR, filename);
  
  // Write SVG file
  fs.writeFileSync(filepath, svg);
  
  // Calculate size
  const size = Buffer.byteLength(svg, 'utf8');
  totalSize += size;
  minSize = Math.min(minSize, size);
  maxSize = Math.max(maxSize, size);
  
  // Build metadata
  metadata.push({
    id: char.id,
    filename,
    traits: {
      background: char.background,
      cloak: char.cloak,
      mask: char.mask,
      eyes: char.eyes,
      accessory: char.accessory,
      effect: char.effect,
    },
    rarity: {
      tier: char.rarityTier,
      score: char.rarityScore,
    },
    size,
  });
  
  // Progress indicator
  if ((index + 1) % 100 === 0) {
    console.log(`✓ Generated ${index + 1}/1000 characters`);
  }
});

// Write metadata file
fs.writeFileSync(METADATA_FILE, JSON.stringify(metadata, null, 2));

// Calculate statistics
const avgSize = totalSize / characters.length;
const rarityDistribution = characters.reduce((acc: any, char) => {
  acc[char.rarityTier] = (acc[char.rarityTier] || 0) + 1;
  return acc;
}, {});

// Print summary
console.log('\n✅ Export Complete!');
console.log('\n📊 Statistics:');
console.log(`Total characters: ${characters.length}`);
console.log(`Total size: ${(totalSize / 1024).toFixed(2)} KB`);
console.log(`Average size: ${(avgSize / 1024).toFixed(2)} KB`);
console.log(`Min size: ${(minSize / 1024).toFixed(2)} KB`);
console.log(`Max size: ${(maxSize / 1024).toFixed(2)} KB`);
console.log('\n🎭 Rarity Distribution:');
Object.entries(rarityDistribution).forEach(([tier, count]) => {
  const percentage = ((count as number / characters.length) * 100).toFixed(1);
  console.log(`${tier.padEnd(12)}: ${count} (${percentage}%)`);
});

console.log(`\n📁 Files saved to: ${OUTPUT_DIR}`);
console.log(`📄 Metadata saved to: ${METADATA_FILE}`);

// Estimate inscription costs (approximate)
const estimatedBytesPerInscription = avgSize + 200; // SVG + overhead
const estimatedSatsPerByte = 10; // Assume 10 sats/byte (adjust based on current fees)
const estimatedCostPerInscription = estimatedBytesPerInscription * estimatedSatsPerByte;
const estimatedTotalCost = estimatedCostPerInscription * characters.length;

console.log('\n💰 Estimated Inscription Costs (at 10 sats/byte):');
console.log(`Per inscription: ~${(estimatedCostPerInscription / 100000000).toFixed(6)} BTC`);
console.log(`Total (1000): ~${(estimatedTotalCost / 100000000).toFixed(4)} BTC`);
console.log('\n(Note: Actual costs vary based on network fees and batch optimization)');
