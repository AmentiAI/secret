# The Secret Society - Bitcoin Ordinals Collection

![The Secret Society](https://img.shields.io/badge/Bitcoin-Ordinals-orange?style=for-the-badge&logo=bitcoin)
![Collection Size](https://img.shields.io/badge/Collection-1000%20NFTs-blue?style=for-the-badge)
![On-Chain](https://img.shields.io/badge/100%25-On--Chain%20SVG-green?style=for-the-badge)

## Overview

**The Secret Society** is a 1,000-piece generative Bitcoin Ordinals collection representing the **Anonymous Council** — the hidden architects of the Bitcoin revolution.

Each character is a unique, hooded figure rendered entirely in **SVG** and inscribed directly on Bitcoin. No IPFS, no external servers, pure on-chain permanence.

## 🎨 Features

### Generative Art System
- **1,000 unique characters** generated from 117,649 possible combinations
- **6 trait layers**: Background, Cloak, Mask, Eyes, Accessory, Effect
- **6 rarity tiers**: Common → Mythic
- **Deterministic generation**: Same ID always produces the same character
- **100% on-chain SVG**: Permanent, Bitcoin-native art

### Website Features
- ✅ **Homepage** - Project vision and utilities showcase
- ✅ **Gallery** - Browse all 1,000 characters with filtering
- ✅ **Generator** - Preview and download any character by ID
- ✅ **Rarity System** - Real-time rarity scoring and distribution
- 🔜 **Character Detail Pages** - In-depth view of each character
- 🔜 **Inscription Status** - Track Bitcoin inscription progress

## 🔧 Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **SVG Generation** - Pure JavaScript SVG creation
- **Seeded Random** - Reproducible trait generation

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/secret-society.git
cd secret-society

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📊 Trait System

### Background (7 variants)
| Trait | Rarity | Weight |
|-------|--------|--------|
| Void | Common | 50% |
| Matrix Rain | Uncommon | 20% |
| Orange Gradient | Uncommon | 15% |
| Circuit Board | Rare | 10% |
| Glitch Grid | Epic | 4% |
| Genesis Block | Legendary | 0.9% |
| Satoshi's Vision | Mythic | 0.1% |

### Cloak (6 variants)
| Trait | Rarity | Weight |
|-------|--------|--------|
| Standard Cloak | Common | 40% |
| Tech Fabric | Uncommon | 25% |
| Armored Cloak | Uncommon | 20% |
| Holo Cloak | Rare | 10% |
| Ghost Cloak | Epic | 4% |
| Bitcoin Cloak | Legendary | 1% |

### Mask (7 variants)
| Trait | Rarity | Weight |
|-------|--------|--------|
| Blank Mask | Common | 30% |
| V Mask | Uncommon | 25% |
| Cyber Mask | Uncommon | 20% |
| Skull Mask | Rare | 15% |
| Glitch Face | Epic | 7% |
| Bitcoin Mask | Legendary | 2.5% |
| Satoshi Mask | Mythic | 0.5% |

### Eyes (7 variants)
| Trait | Rarity | Weight |
|-------|--------|--------|
| No Eyes | Common | 35% |
| Orange Glow | Common | 30% |
| Green Code | Uncommon | 20% |
| Binary Eyes | Rare | 10% |
| Lightning Eyes | Epic | 4% |
| Red Alert | Legendary | 0.9% |
| All-Seeing | Mythic | 0.1% |

### Accessory (7 variants)
| Trait | Rarity | Weight |
|-------|--------|--------|
| None | Common | 40% |
| Bitcoin Chain | Uncommon | 25% |
| Key Fragment | Uncommon | 15% |
| Node Beacon | Rare | 10% |
| Lightning Bolt | Epic | 7% |
| Timestamp | Legendary | 2.5% |
| Genesis Coin | Mythic | 0.5% |

### Effect (7 variants)
| Trait | Rarity | Weight |
|-------|--------|--------|
| None | Common | 60% |
| Subtle Glow | Uncommon | 20% |
| Data Stream | Rare | 10% |
| Glitch Artifacts | Epic | 7% |
| Holo Aura | Legendary | 2% |
| Lightning Aura | Legendary | 0.9% |
| Legendary Aura | Mythic | 0.1% |

## 🎁 Utilities

### 1. The Council Room
Exclusive community access with weekly Bitcoin alpha drops, no shilling, real insights from industry insiders.

### 2. Inscription Credits
10 free Ordinals inscription credits per NFT. Transferable, never expires.

### 3. Community Treasury
50% of mint proceeds go to community-governed treasury for funding Bitcoin ecosystem projects.

### 4. Airdrop Priority
Early access to future Secret Society collections and partner Ordinals projects.

### 5. IRL Meetups
Quarterly secret gatherings at major Bitcoin conferences. Masks encouraged.

### 6. The Archive
Curated Bitcoin knowledge base: historical documents, whitepapers, technical deep-dives.

## 📁 Project Structure

```
secret-society/
├── app/
│   ├── page.tsx                 # Homepage
│   ├── gallery/
│   │   └── page.tsx            # Gallery view
│   ├── generate/
│   │   └── page.tsx            # Generator tool
│   └── character/
│       └── [id]/page.tsx       # Character detail (TODO)
├── lib/
│   ├── traits.ts               # Trait definitions & generation logic
│   └── svg-generator.ts        # SVG rendering functions
├── public/
│   └── ...                     # Static assets
├── PROJECT_VISION.md           # Detailed project vision
└── README.md                   # This file
```

## 🎯 Rarity Scoring

Each character's rarity score is calculated by summing the rarity values of its traits:

- Common trait = 1 point
- Uncommon trait = 2 points
- Rare trait = 3 points
- Epic trait = 4 points
- Legendary trait = 5 points
- Mythic trait = 6 points

**Maximum possible score:** 36 (all mythic traits)

**Overall rarity tiers:**
- **Common** (6-7 points): ~60%
- **Uncommon** (8-11 points): ~25%
- **Rare** (12-17 points): ~10%
- **Epic** (18-23 points): ~4%
- **Legendary** (24-29 points): ~0.9%
- **Mythic** (30-36 points): ~0.1%

## 🔜 Roadmap

### Phase 1: Genesis (Q1 2026)
- [x] Concept & design
- [x] Trait generation system
- [x] Website development
- [ ] Genesis drop (100 pieces @ 0.005 BTC)

### Phase 2: Expansion (Q2 2026)
- [ ] Phase 2 mint (400 pieces @ 0.01 BTC)
- [ ] Council Room community launch
- [ ] First treasury vote
- [ ] First IRL meetup (Bitcoin 2026)

### Phase 3: Utilities (Q3 2026)
- [ ] Phase 3 mint (500 pieces @ 0.015 BTC)
- [ ] Vanity address tool launch
- [ ] First airdrop to holders
- [ ] Archive content launch

### Phase 4: Evolution (Q4 2026)
- [ ] Derivative collection for OG holders
- [ ] Major Bitcoin conference sponsorship
- [ ] Open-source generative system
- [ ] L2 integrations exploration

## 🤝 Contributing

This is an open-source project. Contributions are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Links

- **Website:** [Coming Soon]
- **Twitter:** [Coming Soon]
- **Discord:** [Coming Soon]
- **Documentation:** [PROJECT_VISION.md](PROJECT_VISION.md)

## 🙏 Acknowledgments

Built for Bitcoin culture, by Bitcoin believers.

Inspired by the cypherpunk movement, Satoshi's vision, and the belief that **freedom through mathematics** is not just a dream—it's a reality we're building together.

---

**Built on Bitcoin. Governed by Bitcoin. For Bitcoin.** 🔶

---

## Developer Notes

### Generate All Characters

```typescript
import { generateAllCharacters } from '@/lib/traits';

const all = generateAllCharacters();
console.log(`Generated ${all.length} characters`);
```

### Generate Specific Character

```typescript
import { generateCharacter } from '@/lib/traits';
import { generateCharacterSVG } from '@/lib/svg-generator';

const character = generateCharacter(42);
const svg = generateCharacterSVG(character);
console.log(svg);
```

### Export All SVGs

```typescript
import fs from 'fs';
import { generateAllCharacters } from '@/lib/traits';
import { generateCharacterSVG } from '@/lib/svg-generator';

const characters = generateAllCharacters();
characters.forEach((char) => {
  const svg = generateCharacterSVG(char);
  fs.writeFileSync(`./output/character-${char.id}.svg`, svg);
});
```

---

*The Secret Society isn't a collection. It's a membership. And membership has privileges.*
