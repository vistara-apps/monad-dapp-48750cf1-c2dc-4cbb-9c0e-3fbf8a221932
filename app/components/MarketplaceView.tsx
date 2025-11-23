'use client';

import { useState } from 'react';
import AgentCard from './AgentCard';
import { MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/outline';

const MOCK_AGENTS = [
  {
    id: 1,
    name: 'DeFi Yield Optimizer',
    description: 'Automatically finds and executes optimal yield farming strategies across multiple protocols',
    price: '0.5',
    creator: '0x1234...5678',
    category: 'DeFi',
    rating: 4.8,
    sales: 234,
    image: '🌾',
  },
  {
    id: 2,
    name: 'NFT Sniper Pro',
    description: 'Monitors NFT marketplaces and executes instant purchases based on rarity and price criteria',
    price: '0.3',
    creator: '0x8765...4321',
    category: 'NFT',
    rating: 4.6,
    sales: 189,
    image: '🎯',
  },
  {
    id: 3,
    name: 'Portfolio Rebalancer',
    description: 'Maintains optimal portfolio allocation by automatically rebalancing assets based on market conditions',
    price: '0.4',
    creator: '0x9876...1234',
    category: 'DeFi',
    rating: 4.9,
    sales: 312,
    image: '⚖️',
  },
  {
    id: 4,
    name: 'Gas Price Optimizer',
    description: 'Queues and executes transactions at optimal gas prices to minimize costs',
    price: '0.2',
    creator: '0x5432...8765',
    category: 'Utility',
    rating: 4.7,
    sales: 456,
    image: '⛽',
  },
  {
    id: 5,
    name: 'Arbitrage Hunter',
    description: 'Identifies and executes profitable arbitrage opportunities across DEXs in real-time',
    price: '0.8',
    creator: '0x3456...7890',
    category: 'Trading',
    rating: 4.9,
    sales: 167,
    image: '🔍',
  },
  {
    id: 6,
    name: 'Liquidity Manager',
    description: 'Optimizes liquidity provision positions and automatically compounds rewards',
    price: '0.6',
    creator: '0x7890...3456',
    category: 'DeFi',
    rating: 4.5,
    sales: 203,
    image: '💧',
  },
];

export default function MarketplaceView() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'DeFi', 'NFT', 'Trading', 'Utility'];

  const filteredAgents = MOCK_AGENTS.filter(agent => {
    const matchesSearch = agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         agent.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || agent.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Agent Marketplace</h2>
          <p className="text-gray-400">Discover and deploy autonomous AI agents</p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="relative flex-1 md:w-80">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="text"
              placeholder="Search agents..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-900 border border-gray-800 rounded-lg pl-10 pr-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-2 overflow-x-auto pb-2">
        <FunnelIcon className="w-5 h-5 text-gray-400 flex-shrink-0" />
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-150 ${
              selectedCategory === category
                ? 'bg-purple-500 text-white'
                : 'bg-gray-900 text-gray-400 hover:text-white hover:bg-gray-800 border border-gray-800'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAgents.map((agent) => (
          <AgentCard key={agent.id} agent={agent} variant="marketplace" />
        ))}
      </div>

      {filteredAgents.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-500 text-lg">No agents found matching your criteria</p>
        </div>
      )}
    </div>
  );
}
