import React, { useState, useEffect } from 'react'
import WalletSetup from './components/WalletSetup'
import Dashboard from './components/Dashboard'
import { saveWallet, loadWallet, clearWallet } from './utils/storage'

export default function App() {
  const [wallet, setWallet] = useState(null)

  useEffect(() => {
    const saved = loadWallet()
    if (saved) {
      setWallet(saved)
    }
  }, [])

  const handleWalletCreated = (walletData) => {
    setWallet(walletData)
    saveWallet(walletData)
  }

  const handleLogout = () => {
    clearWallet()
    setWallet(null)
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4">
      {wallet ? (
        <Dashboard wallet={wallet} onLogout={handleLogout} />
      ) : (
        <WalletSetup onWalletCreated={handleWalletCreated} />
      )}
    </div>
  )
}
