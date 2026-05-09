import React, { useState } from 'react'
import { createNewWallet, importFromPrivateKey, importFromMnemonic } from '../utils/wallet'

export default function WalletSetup({ onWalletCreated }) {
  const [mode, setMode] = useState('menu') // menu, create, import-pk, import-mnemonic
  const [input, setInput] = useState('')
  const [error, setError] = useState('')
  const [newWallet, setNewWallet] = useState(null)

  const handleCreate = () => {
    const wallet = createNewWallet()
    setNewWallet(wallet)
    setMode('created')
  }

  const handleImportPK = () => {
    try {
      setError('')
      const wallet = importFromPrivateKey(input)
      onWalletCreated(wallet)
    } catch (err) {
      setError(err.message)
    }
  }

  const handleImportMnemonic = () => {
    try {
      setError('')
      const wallet = importFromMnemonic(input)
      onWalletCreated(wallet)
    } catch (err) {
      setError(err.message)
    }
  }

  const handleConfirmNew = () => {
    onWalletCreated(newWallet)
  }

  if (mode === 'created' && newWallet) {
    return (
      <div className="max-w-md mx-auto p-6 bg-gray-800 rounded-xl">
        <h2 className="text-xl font-bold text-green-400 mb-4">Wallet Berhasil Dibuat!</h2>
        <div className="bg-gray-900 p-4 rounded-lg mb-4">
          <p className="text-xs text-gray-400 mb-1">Address:</p>
          <p className="text-sm text-white break-all font-mono">{newWallet.address}</p>
        </div>
        <div className="bg-red-900/30 border border-red-500/50 p-4 rounded-lg mb-4">
          <p className="text-xs text-red-400 mb-1 font-bold">SIMPAN MNEMONIC INI (RAHASIA!):</p>
          <p className="text-sm text-white break-all font-mono">{newWallet.mnemonic}</p>
        </div>
        <div className="bg-red-900/30 border border-red-500/50 p-4 rounded-lg mb-4">
          <p className="text-xs text-red-400 mb-1 font-bold">PRIVATE KEY (RAHASIA!):</p>
          <p className="text-sm text-white break-all font-mono">{newWallet.privateKey}</p>
        </div>
        <p className="text-yellow-400 text-xs mb-4">
          Pastikan kamu sudah menyimpan mnemonic & private key di tempat aman sebelum lanjut!
        </p>
        <button
          onClick={handleConfirmNew}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition"
        >
          Sudah Disimpan, Lanjutkan
        </button>
      </div>
    )
  }

  if (mode === 'import-pk') {
    return (
      <div className="max-w-md mx-auto p-6 bg-gray-800 rounded-xl">
        <h2 className="text-xl font-bold mb-4">Import dari Private Key</h2>
        <input
          type="password"
          placeholder="Masukkan private key (0x...)"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white mb-3"
        />
        {error && <p className="text-red-400 text-sm mb-3">{error}</p>}
        <button
          onClick={handleImportPK}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition mb-2"
        >
          Import Wallet
        </button>
        <button
          onClick={() => { setMode('menu'); setError(''); setInput('') }}
          className="w-full bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded-lg transition"
        >
          Kembali
        </button>
      </div>
    )
  }

  if (mode === 'import-mnemonic') {
    return (
      <div className="max-w-md mx-auto p-6 bg-gray-800 rounded-xl">
        <h2 className="text-xl font-bold mb-4">Import dari Mnemonic</h2>
        <textarea
          placeholder="Masukkan 12/24 kata mnemonic..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white mb-3 h-24"
        />
        {error && <p className="text-red-400 text-sm mb-3">{error}</p>}
        <button
          onClick={handleImportMnemonic}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition mb-2"
        >
          Import Wallet
        </button>
        <button
          onClick={() => { setMode('menu'); setError(''); setInput('') }}
          className="w-full bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded-lg transition"
        >
          Kembali
        </button>
      </div>
    )
  }

  // Menu utama
  return (
    <div className="max-w-md mx-auto p-6 bg-gray-800 rounded-xl">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold mb-2">Web3 Wallet</h1>
        <p className="text-gray-400">Buat atau import wallet untuk memulai</p>
      </div>
      <div className="space-y-3">
        <button
          onClick={handleCreate}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-4 rounded-lg transition"
        >
          Buat Wallet Baru
        </button>
        <button
          onClick={() => setMode('import-pk')}
          className="w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-4 rounded-lg transition"
        >
          Import dari Private Key
        </button>
        <button
          onClick={() => setMode('import-mnemonic')}
          className="w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-4 rounded-lg transition"
        >
          Import dari Mnemonic
        </button>
      </div>
    </div>
  )
}
