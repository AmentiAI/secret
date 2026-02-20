'use client';

import { useState } from 'react';
import { generateCharacter } from '@/lib/traits';
import { generateCharacterSVG } from '@/lib/svg-generator';
import Link from 'next/link';

export default function GeneratePage() {
  const [currentId, setCurrentId] = useState(1);
  const [character, setCharacter] = useState(() => generateCharacter(1));
  const [svgCode, setSvgCode] = useState(() => generateCharacterSVG(generateCharacter(1)));
  
  const handleGenerate = () => {
    const randomId = Math.floor(Math.random() * 1000) + 1;
    const newChar = generateCharacter(randomId);
    const newSvg = generateCharacterSVG(newChar);
    setCurrentId(randomId);
    setCharacter(newChar);
    setSvgCode(newSvg);
  };
  
  const handleSpecificId = (id: number) => {
    if (id >= 1 && id <= 1000) {
      const newChar = generateCharacter(id);
      const newSvg = generateCharacterSVG(newChar);
      setCurrentId(id);
      setCharacter(newChar);
      setSvgCode(newSvg);
    }
  };
  
  const handleDownload = () => {
    const blob = new Blob([svgCode], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `secret-society-${character.id}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };
  
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-900/50 sticky top-0 z-50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-orange-500">
              THE SECRET SOCIETY
            </Link>
            <nav className="flex gap-6">
              <Link href="/gallery" className="text-gray-400 hover:text-white">
                Gallery
              </Link>
              <Link href="/generate" className="text-orange-500 hover:text-orange-400">
                Generate
              </Link>
            </nav>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Character Generator</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Preview any character from the collection. Each ID generates a deterministic, unique character.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8">
          {/* SVG Preview */}
          <div className="bg-zinc-900 rounded-lg p-6 border border-zinc-800">
            <div className="aspect-square bg-black rounded-lg overflow-hidden mb-4">
              <div
                dangerouslySetInnerHTML={{ __html: svgCode }}
                className="w-full h-full"
              />
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={handleGenerate}
                className="flex-1 px-6 py-3 bg-orange-600 hover:bg-orange-500 text-white font-semibold rounded-lg transition-colors"
              >
                Random Character
              </button>
              <button
                onClick={handleDownload}
                className="px-6 py-3 border-2 border-orange-600 hover:bg-orange-600/10 text-orange-500 font-semibold rounded-lg transition-colors"
              >
                Download SVG
              </button>
            </div>
          </div>
          
          {/* Traits Info */}
          <div className="space-y-6">
            {/* ID Input */}
            <div className="bg-zinc-900 rounded-lg p-6 border border-zinc-800">
              <label className="block text-sm text-gray-400 mb-2">Character ID</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min="1"
                  max="1000"
                  value={currentId}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    setCurrentId(val);
                    if (val >= 1 && val <= 1000) {
                      handleSpecificId(val);
                    }
                  }}
                  className="flex-1 px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-orange-600"
                />
                <button
                  onClick={() => handleSpecificId(currentId)}
                  className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-white rounded-lg transition-colors"
                >
                  Load
                </button>
              </div>
            </div>
            
            {/* Rarity Info */}
            <div className="bg-zinc-900 rounded-lg p-6 border border-zinc-800">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">Rarity</h3>
                <div className={`px-3 py-1 rounded-lg font-bold text-sm ${
                  character.rarityTier === 'mythic' ? 'bg-red-500' :
                  character.rarityTier === 'legendary' ? 'bg-orange-500' :
                  character.rarityTier === 'epic' ? 'bg-purple-500' :
                  character.rarityTier === 'rare' ? 'bg-blue-500' :
                  character.rarityTier === 'uncommon' ? 'bg-green-500' :
                  'bg-gray-500'
                }`}>
                  {character.rarityTier.toUpperCase()}
                </div>
              </div>
              <div className="text-3xl font-bold text-orange-500 mb-2">
                {character.rarityScore} / 36
              </div>
              <div className="w-full bg-zinc-800 rounded-full h-3 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-orange-600 to-orange-400"
                  style={{ width: `${(character.rarityScore / 36) * 100}%` }}
                />
              </div>
            </div>
            
            {/* Traits */}
            <div className="bg-zinc-900 rounded-lg p-6 border border-zinc-800">
              <h3 className="text-xl font-bold mb-4">Traits</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-zinc-800">
                  <span className="text-gray-400">Background</span>
                  <span className="font-semibold text-white">{character.background}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-zinc-800">
                  <span className="text-gray-400">Cloak</span>
                  <span className="font-semibold text-white">{character.cloak}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-zinc-800">
                  <span className="text-gray-400">Mask</span>
                  <span className="font-semibold text-white">{character.mask}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-zinc-800">
                  <span className="text-gray-400">Eyes</span>
                  <span className="font-semibold text-white">{character.eyes}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-zinc-800">
                  <span className="text-gray-400">Accessory</span>
                  <span className="font-semibold text-white">{character.accessory}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-400">Effect</span>
                  <span className="font-semibold text-white">{character.effect}</span>
                </div>
              </div>
            </div>
            
            {/* SVG Code */}
            <div className="bg-zinc-900 rounded-lg p-6 border border-zinc-800">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">SVG Code</h3>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(svgCode);
                  }}
                  className="text-sm text-orange-500 hover:text-orange-400"
                >
                  Copy
                </button>
              </div>
              <div className="bg-zinc-800 rounded p-4 overflow-x-auto">
                <pre className="text-xs text-gray-400 font-mono whitespace-pre-wrap break-all">
                  {svgCode}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
