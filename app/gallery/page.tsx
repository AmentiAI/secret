'use client';

import { useState, useMemo } from 'react';
import { generateAllCharacters, CharacterTraits } from '@/lib/traits';
import Link from 'next/link';

export default function GalleryPage() {
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  
  const allCharacters = useMemo(() => generateAllCharacters(), []);
  
  const filteredCharacters = useMemo(() => {
    let filtered = allCharacters;
    
    // Filter by rarity tier
    if (filter !== 'all') {
      filtered = filtered.filter((char) => char.rarityTier === filter);
    }
    
    // Search by ID
    if (search) {
      const searchNum = parseInt(search);
      if (!isNaN(searchNum)) {
        filtered = filtered.filter((char) => char.id === searchNum);
      }
    }
    
    return filtered;
  }, [allCharacters, filter, search]);
  
  const stats = useMemo(() => {
    const distribution = {
      common: 0,
      uncommon: 0,
      rare: 0,
      epic: 0,
      legendary: 0,
      mythic: 0,
    };
    
    allCharacters.forEach((char) => {
      distribution[char.rarityTier]++;
    });
    
    return distribution;
  }, [allCharacters]);
  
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
              <Link href="/gallery" className="text-orange-500 hover:text-orange-400">
                Gallery
              </Link>
              <Link href="/generate" className="text-gray-400 hover:text-white">
                Generate
              </Link>
            </nav>
          </div>
        </div>
      </header>
      
      {/* Stats Bar */}
      <section className="bg-zinc-900 border-b border-zinc-800 py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4 text-center">
            <div>
              <div className="text-sm text-gray-400 mb-1">Common</div>
              <div className="text-2xl font-bold text-gray-400">{stats.common}</div>
            </div>
            <div>
              <div className="text-sm text-green-400 mb-1">Uncommon</div>
              <div className="text-2xl font-bold text-green-400">{stats.uncommon}</div>
            </div>
            <div>
              <div className="text-sm text-blue-400 mb-1">Rare</div>
              <div className="text-2xl font-bold text-blue-400">{stats.rare}</div>
            </div>
            <div>
              <div className="text-sm text-purple-400 mb-1">Epic</div>
              <div className="text-2xl font-bold text-purple-400">{stats.epic}</div>
            </div>
            <div>
              <div className="text-sm text-orange-400 mb-1">Legendary</div>
              <div className="text-2xl font-bold text-orange-400">{stats.legendary}</div>
            </div>
            <div>
              <div className="text-sm text-red-400 mb-1">Mythic</div>
              <div className="text-2xl font-bold text-red-400">{stats.mythic}</div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Filters */}
      <section className="py-6 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            <div className="flex gap-2 flex-wrap">
              {['all', 'mythic', 'legendary', 'epic', 'rare', 'uncommon', 'common'].map((tier) => (
                <button
                  key={tier}
                  onClick={() => setFilter(tier)}
                  className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                    filter === tier
                      ? 'bg-orange-600 text-white'
                      : 'bg-zinc-800 text-gray-400 hover:bg-zinc-700'
                  }`}
                >
                  {tier.charAt(0).toUpperCase() + tier.slice(1)}
                </button>
              ))}
            </div>
            
            <input
              type="text"
              placeholder="Search by ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-orange-600"
            />
          </div>
          
          <div className="mt-4 text-sm text-gray-400">
            Showing {filteredCharacters.length} of {allCharacters.length} characters
          </div>
        </div>
      </section>
      
      {/* Gallery Grid */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {filteredCharacters.map((char) => (
              <Link
                key={char.id}
                href={`/character/${char.id}`}
                className="group bg-zinc-900 rounded-lg overflow-hidden border border-zinc-800 hover:border-orange-500/50 transition-all hover:scale-105"
              >
                <div className="aspect-square bg-zinc-800 relative">
                  {/* Placeholder - will be replaced with actual SVG */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-4xl text-gray-700">#{char.id}</div>
                  </div>
                  
                  {/* Rarity badge */}
                  <div className={`absolute top-2 right-2 px-2 py-1 rounded text-xs font-bold ${
                    char.rarityTier === 'mythic' ? 'bg-red-500' :
                    char.rarityTier === 'legendary' ? 'bg-orange-500' :
                    char.rarityTier === 'epic' ? 'bg-purple-500' :
                    char.rarityTier === 'rare' ? 'bg-blue-500' :
                    char.rarityTier === 'uncommon' ? 'bg-green-500' :
                    'bg-gray-500'
                  }`}>
                    {char.rarityTier.toUpperCase()}
                  </div>
                </div>
                
                <div className="p-4">
                  <div className="font-bold text-white mb-2">#{char.id}</div>
                  <div className="text-xs text-gray-400 space-y-1">
                    <div className="truncate">🎨 {char.background}</div>
                    <div className="truncate">👘 {char.cloak}</div>
                    <div className="truncate">🎭 {char.mask}</div>
                  </div>
                  <div className="mt-2 text-xs text-orange-500 font-mono">
                    Score: {char.rarityScore}
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          {filteredCharacters.length === 0 && (
            <div className="text-center py-20">
              <div className="text-gray-500 text-xl">No characters found</div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
