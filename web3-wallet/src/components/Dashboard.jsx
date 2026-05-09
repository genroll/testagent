import React, { useState, useEffect } from 'react'
import { getBalance } from '../utils/wallet'
import { CHAINS } from '../utils/chains'
import SendForm from './SendForm'
import SwapForm from './SwapForm'
import BridgeForm from './BridgeForm'
import MintForm from './MintForm'

export default function Dashboard({ wallet, onLogout }) {
  const [activeTab, setActiveTab] = useState('wallet')
  const [selectedChain, setSelectedChain] = useState('ethereum')
  const [balance, setBalance] = useState('0')
  const [loading, setLoading] = useState(false)

  const fetchBalance = async () => {
    setLoading(true)
    try {
      const bal = await getBalance(wallet.address, selectedChain)
      setBalance(bal)
    } catch (err) {
      console.error('Error fetching balance:', err)
      setBalance('Error')
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchBalance()
  }, [selectedChain])

  const tabs = [
    { id: 'wallet', label: 'Wallet', icon: '💰' },
    { id: 'send', label: 'Send', icon: '📤' },
    { id: 'swap', label: 'Swap', icon: '🔄' },
    { id: 'bridge', label: 'Bridge', icon: '🌉' },
    { id: 'mint', label: 'Mint', icon: '🎨' },
  ]

  const shortenAddress = (addr) => `${addr.slice(0, 6)}...${addr.slice(-4)}`

  return (
    <div className="max-w-lg mx-auto">
      {/* Header */}
      <div className="bg-gray-800 rounded-xl p-4 mb-4">
        <div className="flex justify-between items-center mb-3">
          <h1 className="text-lg font-bold">Web3 Wallet</h1>
          <button
            onClick={onLogout}
            className="text-red-400 hover:text-red-300 text-sm"
          >
            Logout
          </button>
        </div>
        
        {/* Address */}
        <div className="bg-gray-900 rounded-lg p-3 mb-3">
          <p className="text-xs text-gray-400">Address</p>
          <p className="text-sm font-mono text-blue-400">{shortenAddress(wallet.address)}</p>
          <button
            onClick={() => navigator.clipboard.writeText(wallet.address)}
            className="text-xs text-gray-500 hover:text-white mt-1"
          >
            Copy full address
          </button>
        </div>

        {/* Chain Selector */}
        <div className="flex items-center gap-2 mb-3">
          <label className="text-xs text-gray-400">Chain:</label>
          <select
            value={selectedChain}
            onChange={(e) => setSelectedChain(e.target.value)}
            className="bg-gray-900 border border-gray-600 rounded-lg px-3 py-1 text-sm text-white flex-1"
          >
            {Object.entries(CHAINS).map(([key, chain]) => (
              <option key={key} value={key}>{chain.name}</option>
            ))}
          </select>
        </div>

        {/* Balance */}
        <div className="text-center py-2">
          <p className="text-xs text-gray-400">Balance</p>
          <p className="text-2xl font-bold">
            {loading ? '...' : `${parseFloat(balance).toFixed(6)}`}
            <span className="text-lg text-gray-400 ml-2">
              {CHAINS[selectedChain]?.symbol}
            </span>
          </p>
          <button
            onClick={fetchBalance}
            className="text-xs text-blue-400 hover:text-blue-300 mt-1"
          >
            Refresh
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-gray-800 rounded-xl p-1 mb-4 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-2 px-2 rounded-lg text-xs font-medium transition whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-blue-600 text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <span className="mr-1">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-gray-800 rounded-xl p-4">
        {activeTab === 'wallet' && (
          <div>
            <h3 className="font-bold mb-3">Info Wallet</h3>
            <div className="space-y-2 text-sm">
              <div className="bg-gray-900 p-3 rounded-lg">
                <p className="text-gray-400 text-xs">Full Address</p>
                <p className="font-mono break-all">{wallet.address}</p>
              </div>
              <div className="bg-gray-900 p-3 rounded-lg">
                <p className="text-gray-400 text-xs">Network</p>
                <p>{CHAINS[selectedChain]?.name} (Chain ID: {CHAINS[selectedChain]?.chainId})</p>
              </div>
              <div className="bg-gray-900 p-3 rounded-lg">
                <p className="text-gray-400 text-xs">Explorer</p>
                <a
                  href={`${CHAINS[selectedChain]?.explorer}/address/${wallet.address}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300"
                >
                  Lihat di Explorer
                </a>
              </div>
            </div>
          </div>
        )}
        {activeTab === 'send' && (
          <SendForm wallet={wallet} chainKey={selectedChain} onSuccess={fetchBalance} />
        )}
        {activeTab === 'swap' && (
          <SwapForm wallet={wallet} chainKey={selectedChain} onSuccess={fetchBalance} />
        )}
        {activeTab === 'bridge' && (
          <BridgeForm wallet={wallet} chainKey={selectedChain} onSuccess={fetchBalance} />
        )}
        {activeTab === 'mint' && (
          <MintForm wallet={wallet} chainKey={selectedChain} onSuccess={fetchBalance} />
        )}
      </div>
    </div>
  )
}
