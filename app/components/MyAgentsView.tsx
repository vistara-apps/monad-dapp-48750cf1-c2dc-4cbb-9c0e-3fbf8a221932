'use client';

import AgentCard from './AgentCard';
import { RocketLaunchIcon } from '@heroicons/react/24/outline';

const MOCK_OWNED_AGENTS = [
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
];

export default function MyAgentsView() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">My Agents</h2>
          <p className="text-gray-400">Manage and deploy your AI agents</p>
        </div>
        <div className="bg-gray-900 rounded-lg px-4 py-2 border border-gray-800">
          <p className="text-sm text-gray-400">Total Agents</p>
          <p className="text-2xl font-bold text-purple-400">{MOCK_OWNED_AGENTS.length}</p>
        </div>
      </div>

      {MOCK_OWNED_AGENTS.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_OWNED_AGENTS.map((agent) => (
            <AgentCard key={agent.id} agent={agent} variant="myagents" />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-gray-900 rounded-2xl border border-gray-800">
          <RocketLaunchIcon className="w-16 h-16 text-gray-700 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No Agents Yet</h3>
          <p className="text-gray-500 mb-6">Purchase agents from the marketplace to get started</p>
          <button className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-lg font-medium transition-all duration-150 shadow-lg shadow-purple-500/20">
            Browse Marketplace
          </button>
        </div>
      )}
    </div>
  );
}
