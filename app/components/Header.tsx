'use client';

import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { CubeIcon, PlusCircleIcon, RectangleStackIcon } from '@heroicons/react/24/outline';

interface HeaderProps {
  currentView: 'marketplace' | 'create' | 'myagents';
  setCurrentView: (view: 'marketplace' | 'create' | 'myagents') => void;
}

export default function Header({ currentView, setCurrentView }: HeaderProps) {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  return (
    <header className="border-b border-gray-800 bg-gray-900">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-yellow-500 rounded-lg flex items-center justify-center">
                <CubeIcon className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-yellow-400 bg-clip-text text-transparent">
                AgentForge
              </h1>
            </div>

            {isConnected && (
              <nav className="flex space-x-1">
                <button
                  onClick={() => setCurrentView('marketplace')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                    currentView === 'marketplace'
                      ? 'bg-purple-500 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800'
                  }`}
                >
                  Marketplace
                </button>
                <button
                  onClick={() => setCurrentView('create')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 flex items-center space-x-2 ${
                    currentView === 'create'
                      ? 'bg-purple-500 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800'
                  }`}
                >
                  <PlusCircleIcon className="w-4 h-4" />
                  <span>Create Agent</span>
                </button>
                <button
                  onClick={() => setCurrentView('myagents')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 flex items-center space-x-2 ${
                    currentView === 'myagents'
                      ? 'bg-purple-500 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800'
                  }`}
                >
                  <RectangleStackIcon className="w-4 h-4" />
                  <span>My Agents</span>
                </button>
              </nav>
            )}
          </div>

          <div>
            {!isConnected ? (
              <button
                onClick={() => connect({ connector: connectors[0] })}
                className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-2.5 rounded-lg font-medium transition-all duration-150 shadow-lg shadow-purple-500/20"
              >
                Connect Wallet
              </button>
            ) : (
              <div className="flex items-center space-x-4">
                <div className="bg-gray-800 px-4 py-2 rounded-lg border border-gray-700">
                  <p className="text-sm font-mono text-gray-300">
                    {address?.slice(0, 6)}...{address?.slice(-4)}
                  </p>
                </div>
                <button
                  onClick={() => disconnect()}
                  className="bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 border border-gray-700"
                >
                  Disconnect
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
