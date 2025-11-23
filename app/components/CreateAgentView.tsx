'use client';

import { useState } from 'react';
import { useSendTransaction, useSwitchChain, useAccount } from 'wagmi';
import { parseEther } from 'viem';
import { monadTestnet } from '../providers';
import { CloudArrowUpIcon, CodeBracketIcon, CubeIcon } from '@heroicons/react/24/outline';

export default function CreateAgentView() {
  const [agentName, setAgentName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('DeFi');
  const [price, setPrice] = useState('');
  const [royalty, setRoyalty] = useState('5');
  const [isMinting, setIsMinting] = useState(false);
  
  const { sendTransaction } = useSendTransaction();
  const { switchChain } = useSwitchChain();
  const { chain } = useAccount();

  const categories = ['DeFi', 'NFT', 'Trading', 'Utility', 'Gaming', 'Social'];

  const handleMintAgent = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsMinting(true);

    try {
      if (chain?.id !== monadTestnet.id) {
        await switchChain({ chainId: monadTestnet.id });
      }

      // Simulate minting transaction
      await sendTransaction({
        to: '0x0000000000000000000000000000000000000000' as `0x${string}`,
        value: parseEther('0.01'), // Minting fee
      });

      setTimeout(() => {
        setIsMinting(false);
        alert('Agent NFT minted successfully!');
        // Reset form
        setAgentName('');
        setDescription('');
        setPrice('');
        setRoyalty('5');
      }, 2000);
    } catch (error) {
      console.error('Minting failed:', error);
      setIsMinting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Create AI Agent</h2>
        <p className="text-gray-400">Build, tokenize, and monetize your autonomous AI agent</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mb-4">
            <CodeBracketIcon className="w-6 h-6 text-purple-400" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">1. Develop</h3>
          <p className="text-sm text-gray-400">Build your agent using our SDK and test in sandbox</p>
        </div>

        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mb-4">
            <CubeIcon className="w-6 h-6 text-purple-400" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">2. Tokenize</h3>
          <p className="text-sm text-gray-400">Mint your agent as an NFT with ownership rights</p>
        </div>

        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mb-4">
            <CloudArrowUpIcon className="w-6 h-6 text-purple-400" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">3. Deploy</h3>
          <p className="text-sm text-gray-400">List on marketplace and start earning</p>
        </div>
      </div>

      <form onSubmit={handleMintAgent} className="bg-gray-900 rounded-2xl border border-gray-800 p-8">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Agent Name
            </label>
            <input
              type="text"
              value={agentName}
              onChange={(e) => setAgentName(e.target.value)}
              placeholder="e.g., DeFi Yield Optimizer"
              required
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what your agent does and its key features..."
              required
              rows={4}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Price (MON)
              </label>
              <input
                type="number"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0.5"
                required
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Royalty Fee (%)
            </label>
            <input
              type="number"
              min="0"
              max="20"
              value={royalty}
              onChange={(e) => setRoyalty(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
            <p className="text-xs text-gray-500 mt-2">Percentage you'll earn on secondary sales</p>
          </div>

          <div className="border-2 border-dashed border-gray-700 rounded-lg p-8 text-center hover:border-purple-500/50 transition-all duration-300 cursor-pointer">
            <CloudArrowUpIcon className="w-12 h-12 text-gray-500 mx-auto mb-3" />
            <p className="text-gray-400 mb-1">Upload Agent Code</p>
            <p className="text-xs text-gray-600">Drag and drop or click to browse</p>
          </div>

          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <h4 className="text-sm font-medium text-white mb-2">Minting Fee</h4>
            <p className="text-2xl font-bold text-purple-400">0.01 MON</p>
            <p className="text-xs text-gray-500 mt-1">One-time fee to mint your agent NFT</p>
          </div>

          <button
            type="submit"
            disabled={isMinting}
            className="w-full bg-purple-500 hover:bg-purple-600 disabled:bg-gray-700 disabled:cursor-not-allowed text-white py-4 rounded-lg font-semibold transition-all duration-150 shadow-lg shadow-purple-500/20 text-lg"
          >
            {isMinting ? (
              <span className="flex items-center justify-center space-x-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Minting Agent NFT...</span>
              </span>
            ) : (
              'Mint Agent NFT'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
