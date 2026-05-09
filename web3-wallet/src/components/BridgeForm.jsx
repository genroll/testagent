import React, { useState } from 'react'
import { bridgeTokens } from '../utils/transactions'
import { CHAINS } from '../utils/chains'

export default function BridgeForm({ wallet, chainKey, onSuccess }) {
  const [toChain, setToChain] = useState('')
  const [amount, setAmount] = useState('')
  const [bridgeContract, setBridgeContract] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const availableChains = Object.entries(CHAINS).filter(([key]) => key !== chainKey)

  const handleBridge = async () => {
    setLoading(true)
    setError('')
    setResult(null)
    try {
      const res = await bridgeTokens(
        wallet.privateKey,
        amount,
        chainKey,
        toChain,
        bridgeContract
      )
      setResult(res)
      onSuccess()
    } catch (err) {
      setError(err.message || 'Bridge gagal')
    }
    setLoading(false)
  }

  return (
    <div>
      <h3 className="font-bold mb-3">Bridge Token</h3>
      <p className="text-xs text-gray-400 mb-4">
        Transfer native token dari {CHAINS[chainKey]?.name} ke chain lain
      </p>

      {/* From Chain (current) */}
      <div className="mb-3">
        <label className="text-xs text-gray-400 block mb-1">Dari Chain</label>
        <div className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white text-sm">
          {CHAINS[chainKey]?.name} ({CHAINS[chainKey]?.symbol})
        </div>
      </div>

      {/* To Chain */}
      <div className="mb-3">
        <label className="text-xs text-gray-400 block mb-1">Ke Chain</label>
        <select
          value={toChain}
          onChange={(e) => setToChain(e.target.value)}
          className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white text-sm"
        >
          <option value="">Pilih chain tujuan...</option>
          {availableChains.map(([key, chain]) => (
            <option key={key} value={key}>{chain.name}</option>
          ))}
        </select>
      </div>

      {/* Bridge Contract */}
      <div className="mb-3">
        <label className="text-xs text-gray-400 block mb-1">Bridge Contract Address</label>
        <input
          type="text"
          placeholder="0x... (alamat bridge contract)"
          value={bridgeContract}
          onChange={(e) => setBridgeContract(e.target.value)}
          className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white text-sm"
        />
        <p className="text-xs text-gray-500 mt-1">
          Masukkan contract address bridge yang ingin digunakan (Stargate, Across, dll)
        </p>
      </div>

      {/* Amount */}
      <div className="mb-4">
        <label className="text-xs text-gray-400 block mb-1">
          Jumlah ({CHAINS[chainKey]?.symbol})
        </label>
        <input
          type="number"
          step="0.000001"
          placeholder="0.0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white text-sm"
        />
      </div>

      <button
        onClick={handleBridge}
        disabled={loading || !toChain || !amount || !bridgeContract}
        className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-gray-600 text-white font-bold py-3 rounded-lg transition"
      >
        {loading ? 'Bridging...' : 'Bridge'}
      </button>

      {error && (
        <div className="mt-3 p-3 bg-red-900/30 border border-red-500/50 rounded-lg">
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}

      {result && (
        <div className="mt-3 p-3 bg-green-900/30 border border-green-500/50 rounded-lg">
          <p className="text-green-400 text-sm font-bold">Bridge Berhasil!</p>
          <p className="text-xs text-gray-300 mt-1">
            {result.amount} {CHAINS[chainKey]?.symbol} → {CHAINS[toChain]?.name}
          </p>
          <p className="text-xs text-gray-300 mt-1">TX Hash:</p>
          <a
            href={`${CHAINS[chainKey]?.explorer}/tx/${result.hash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-blue-400 break-all"
          >
            {result.hash}
          </a>
        </div>
      )}
    </div>
  )
}
