'use client';

import { useState } from 'react';
import { useSendTransaction, useSwitchChain, useAccount } from 'wagmi';
import { parseEther } from 'viem';
import { monadTestnet } from '../providers';
import { StarIcon, ShoppingCartIcon, CheckCircleIcon } from '@heroicons/react/24/solid';
import { Cog6ToothIcon } from '@heroicons/react/24/outline';

interface Agent {
  id: number;
  name: string;
  description: string;
  price: string;
  creator: string;
  category: string;
  rating: number;
  sales: number;
  image: string;
}

interface AgentCardProps {
  agent: Agent;
  variant: 'marketplace' | 'myagents';
}

export default function AgentCard({ agent, variant }: AgentCardProps) {
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [isDeployed, setIsDeployed] = useState(false);
  const { sendTransaction } = useSendTransaction();
  const { switchChain } = useSwitchChain();
  const { chain } = useAccount();

  const handlePurchase = async () => {
    setIsPurchasing(true);
    try {
      if (chain?.id !== monadTestnet.id) {
        await switchChain({ chainId: monadTestnet.id });
      }
      
      await sendTransaction({
        to: agent.creator as `0x${string}`,
        value: parseEther(agent.price),
      });
      
      setTimeout(() => {
        setIsPurchasing(false);
        alert('Agent purchased successfully!');
      }, 2000);
    } catch (error) {
      console.error('Purchase failed:', error);
      setIsPurchasing(false);
    }
  };

  const handleDeploy = () => {
    setIsDeployed(!isDeployed);
  };

  return (
    <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden hover:border-purple-500/50 transition-all duration-300 shadow-lg hover:shadow-purple-500/10">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-yellow-500 rounded-xl flex items-center justify-center text-2xl">
              {agent.image}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">{agent.name}</h3>
              <span className="inline-block px-2 py-1 bg-gray-800 text-purple-400 text-xs rounded-md mt-1">
                {agent.category}
              </span>
            </div>
          </div>
        </div>

        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{agent.description}</p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-1">
            <StarIcon className="w-4 h-4 text-yellow-500" />
            <span className="text-sm font-medium text-white">{agent.rating}</span>
            <span className="text-xs text-gray-500">({agent.sales} sales)</span>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">Price</p>
            <p className="text-lg font-bold text-purple-400">{agent.price} MON</p>
          </div>
        </div>

        <div className="text-xs text-gray-500 mb-4">
          Creator: <span className="font-mono text-gray-400">{agent.creator}</span>
        </div>

        {variant === 'marketplace' ? (
          <button
            onClick={handlePurchase}
            disabled={isPurchasing}
            className="w-full bg-purple-500 hover:bg-purple-600 disabled:bg-gray-700 disabled:cursor-not-allowed text-white py-3 rounded-lg font-medium transition-all duration-150 flex items-center justify-center space-x-2 shadow-lg shadow-purple-500/20"
          >
            {isPurchasing ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Processing...</span>
              </>
            ) : (
              <>
                <ShoppingCartIcon className="w-5 h-5" />
                <span>Purchase Agent</span>
              </>
            )}
          </button>
        ) : (
          <div className="space-y-2">
            <button
              onClick={handleDeploy}
              className={`w-full py-3 rounded-lg font-medium transition-all duration-150 flex items-center justify-center space-x-2 ${
                isDeployed
                  ? 'bg-green-500 hover:bg-green-600 text-white shadow-lg shadow-green-500/20'
                  : 'bg-purple-500 hover:bg-purple-600 text-white shadow-lg shadow-purple-500/20'
              }`}
            >
              {isDeployed ? (
                <>
                  <CheckCircleIcon className="w-5 h-5" />
                  <span>Active</span>
                </>
              ) : (
                <>
                  <Cog6ToothIcon className="w-5 h-5" />
                  <span>Deploy Agent</span>
                </>
              )}
            </button>
            {isDeployed && (
              <button className="w-full bg-gray-800 hover:bg-gray-700 text-gray-300 py-2 rounded-lg text-sm font-medium transition-all duration-150 border border-gray-700">
                Configure Settings
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
