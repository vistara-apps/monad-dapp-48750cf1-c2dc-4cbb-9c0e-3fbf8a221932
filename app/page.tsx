'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import Header from './components/Header';
import MarketplaceView from './components/MarketplaceView';
import CreateAgentView from './components/CreateAgentView';
import MyAgentsView from './components/MyAgentsView';

type View = 'marketplace' | 'create' | 'myagents';

export default function Home() {
  const { isConnected } = useAccount();
  const [currentView, setCurrentView] = useState<View>('marketplace');

  return (
    <div className="min-h-screen bg-gray-950">
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        {!isConnected ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <div className="bg-gray-900 rounded-2xl p-12 max-w-md border border-gray-800">
              <h2 className="text-3xl font-semibold mb-4 text-purple-400">
                Welcome to AgentForge
              </h2>
              <p className="text-gray-400 mb-8 text-lg">
                Connect your wallet to create, tokenize, and trade autonomous AI agents on Monad.
              </p>
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-purple-500 to-yellow-500 rounded-xl flex items-center justify-center">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
          </div>
        ) : (
          <>
            {currentView === 'marketplace' && <MarketplaceView />}
            {currentView === 'create' && <CreateAgentView />}
            {currentView === 'myagents' && <MyAgentsView />}
          </>
        )}
      </main>
    </div>
  );
}
