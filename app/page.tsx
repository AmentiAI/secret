import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-b from-orange-600/20 to-transparent"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="mb-6 inline-block">
            <div className="text-orange-500 text-sm font-mono mb-2">/// CLASSIFIED ///</div>
            <h1 className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-orange-500 to-orange-300 text-transparent bg-clip-text">
              THE SECRET SOCIETY
            </h1>
            <div className="text-orange-500 text-sm font-mono">/// BITCOIN ORDINALS ///</div>
          </div>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
            1,000 generative Bitcoin Ordinals representing the{' '}
            <span className="text-orange-500 font-semibold">Anonymous Council</span>
            {' '}— the hidden architects of the Bitcoin revolution.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              href="/gallery"
              className="px-8 py-4 bg-orange-600 hover:bg-orange-500 text-white font-semibold rounded-lg transition-colors"
            >
              View Gallery
            </Link>
            <Link
              href="/generate"
              className="px-8 py-4 border-2 border-orange-600 hover:bg-orange-600/10 text-orange-500 font-semibold rounded-lg transition-colors"
            >
              Generate Preview
            </Link>
          </div>
          
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto text-center">
            <div>
              <div className="text-3xl font-bold text-orange-500 mb-1">1,000</div>
              <div className="text-sm text-gray-400 uppercase">Unique Members</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-500 mb-1">100%</div>
              <div className="text-sm text-gray-400 uppercase">On-Chain SVG</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-500 mb-1">₿</div>
              <div className="text-sm text-gray-400 uppercase">Bitcoin Native</div>
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>
      
      {/* About Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-black to-zinc-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">The Anonymous Council</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              In the shadows of the Bitcoin network, a secret society operates. 
              They don't seek fame or fortune — they seek <span className="text-orange-500 font-semibold">freedom through mathematics</span>.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-orange-500">Fully On-Chain</h3>
              <p className="text-gray-300 mb-6">
                Every character is inscribed as pure SVG on Bitcoin. No IPFS, no external dependencies, no centralized servers. 
                When Bitcoin exists, so does The Secret Society.
              </p>
              
              <h3 className="text-2xl font-bold mb-4 text-orange-500">Generative Rarity</h3>
              <p className="text-gray-300 mb-6">
                1,000 unique characters generated from 6 trait layers with weighted rarity. 
                From common members to mythic legends, each seat at the Council table has a story.
              </p>
              
              <h3 className="text-2xl font-bold mb-4 text-orange-500">Real Utility</h3>
              <p className="text-gray-300">
                Not promises. Not roadmaps. Real, tangible utilities: exclusive access, Bitcoin alpha, 
                inscription credits, community treasury, and IRL meetups at Bitcoin conferences.
              </p>
            </div>
            
            <div className="bg-zinc-800 rounded-lg p-8 border border-orange-500/20">
              <h3 className="text-xl font-bold mb-4">Trait Layers</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Background</span>
                  <span className="text-orange-500 font-mono text-sm">7 variants</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Cloak</span>
                  <span className="text-orange-500 font-mono text-sm">6 variants</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Mask</span>
                  <span className="text-orange-500 font-mono text-sm">7 variants</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Eyes</span>
                  <span className="text-orange-500 font-mono text-sm">7 variants</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Accessory</span>
                  <span className="text-orange-500 font-mono text-sm">7 variants</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Effect</span>
                  <span className="text-orange-500 font-mono text-sm">7 variants</span>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-zinc-700">
                <div className="text-sm text-gray-400 mb-2">Possible combinations:</div>
                <div className="text-3xl font-bold text-orange-500">117,649</div>
                <div className="text-xs text-gray-500 mt-1">Only 1,000 will ever exist</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Utilities Section */}
      <section className="py-20 px-4 bg-zinc-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Membership Has Privileges</h2>
            <p className="text-xl text-gray-400">
              The Secret Society isn't a collection. It's a membership.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'The Council Room',
                desc: 'Exclusive community with weekly Bitcoin alpha, no shilling, just real insights from industry insiders.',
                icon: '🔒'
              },
              {
                title: 'Inscription Credits',
                desc: '10 free Ordinals inscription credits per NFT. Use them for your own projects or transfer to others.',
                icon: '⚡'
              },
              {
                title: 'Community Treasury',
                desc: '50% of mint proceeds go to a community-governed treasury. Vote on Bitcoin projects to fund.',
                icon: '🏛️'
              },
              {
                title: 'Airdrop Priority',
                desc: 'First access to future Secret Society collections and partner Ordinals projects.',
                icon: '🎁'
              },
              {
                title: 'IRL Meetups',
                desc: 'Quarterly secret gatherings at major Bitcoin conferences. Masks encouraged.',
                icon: '🎭'
              },
              {
                title: 'The Archive',
                desc: 'Curated Bitcoin knowledge base: historical documents, whitepapers, technical deep-dives.',
                icon: '📚'
              }
            ].map((util, i) => (
              <div key={i} className="bg-black border border-orange-500/20 rounded-lg p-6 hover:border-orange-500/40 transition-colors">
                <div className="text-4xl mb-4">{util.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-orange-500">{util.title}</h3>
                <p className="text-gray-400 text-sm">{util.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Rarity Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-zinc-900 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Rarity Tiers</h2>
          <p className="text-xl text-gray-400 mb-12">
            Each character's rarity is determined by the combination of traits. The rarer the traits, the higher the rank.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { tier: 'Common', percent: '~60%', color: 'text-gray-400' },
              { tier: 'Uncommon', percent: '~25%', color: 'text-green-400' },
              { tier: 'Rare', percent: '~10%', color: 'text-blue-400' },
              { tier: 'Epic', percent: '~4%', color: 'text-purple-400' },
              { tier: 'Legendary', percent: '~0.9%', color: 'text-orange-400' },
              { tier: 'Mythic', percent: '~0.1%', color: 'text-red-400' },
            ].map((tier) => (
              <div key={tier.tier} className="bg-zinc-900 border border-zinc-800 rounded-lg p-6">
                <div className={`text-2xl font-bold mb-2 ${tier.color}`}>{tier.tier}</div>
                <div className="text-gray-500 font-mono text-sm">{tier.percent}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 px-4 bg-black border-t border-orange-500/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Join The Council</h2>
          <p className="text-xl text-gray-400 mb-8">
            1,000 seats. No more, no less. Once they're filled, the doors close forever.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/gallery"
              className="px-8 py-4 bg-orange-600 hover:bg-orange-500 text-white font-semibold rounded-lg transition-colors"
            >
              Explore Gallery
            </Link>
            <Link
              href="/generate"
              className="px-8 py-4 border-2 border-orange-600 hover:bg-orange-600/10 text-orange-500 font-semibold rounded-lg transition-colors"
            >
              Generate Preview
            </Link>
          </div>
          
          <div className="mt-12 pt-12 border-t border-zinc-800">
            <p className="text-sm text-gray-500 font-mono">
              Built on Bitcoin. Governed by Bitcoin. For Bitcoin.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
