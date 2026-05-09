import React, { useState } from 'react'
import { sendNativeToken, sendToken } from '../utils/transactions'
import { CHAINS } from '../utils/chains'

export default function SendForm({ wallet, chainKey, onSuccess }) {
  const [toAddress, setToAddress] = useState('')
  const [amount, setAmount] = useState('')
  const [tokenAddress, setTokenAddress] = useState('')
  const [isToken, setIsToken] = useState(false)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const handleSend = async () => {
    setLoading(true)
    setError('')
    setResult(null)
    try {
      let res
      if (isToken && tokenAddress) {
        res = await sendToken(wallet.privateKey, tokenAddress, toAddress, amount, chainKey)
      } else {
        res = await sendNativeToken(wallet.privateKey, toAddress, amount, chainKey)
      }
      setResult(res)
      onSuccess()
    } catch (err) {
      setError(err.message || 'Transaksi gagal')
    }
    setLoading(false)
  }

  return (
    <div>
      <h3 className="font-bold mb-3">Kirim Token</h3>
      
      {/* Toggle native/token */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setIsToken(false)}
          className={`flex-1 py-2 rounded-lg text-sm ${!isToken ? 'bg-blue-600' : 'bg-gray-700'}`}
        >
          {CHAINS[chainKey]?.symbol} (Native)
        </button>
        <button
          onClick={() => setIsToken(true)}
          className={`flex-1 py-2 rounded-lg text-sm ${isToken ? 'bg-blue-600' : 'bg-gray-700'}`}
        >
          ERC-20 Token
        </button>
      </div>

      {isToken && (
        <div className="mb-3">
          <label className="text-xs text-gray-400 block mb-1">Token Contract Address</label>
          <input
            type="text"
            placeholder="0x..."
            value={tokenAddress}
            onChange={(e) => setTokenAddress(e.target.value)}
            className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white text-sm"
          />
        </div>
      )}

      <div className="mb-3">
        <label className="text-xs text-gray-400 block mb-1">Alamat Tujuan</label>
        <input
          type="text"
          placeholder="0x..."
          value={toAddress}
          onChange={(e) => setToAddress(e.target.value)}
          className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white text-sm"
        />
      </div>

      <div className="mb-4">
        <label className="text-xs text-gray-400 block mb-1">
          Jumlah ({isToken ? 'Token' : CHAINS[chainKey]?.symbol})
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
        onClick={handleSend}
        disabled={loading || !toAddress || !amount}
        className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white font-bold py-3 rounded-lg transition"
      >
        {loading ? 'Mengirim...' : 'Kirim'}
      </button>

      {error && (
        <div className="mt-3 p-3 bg-red-900/30 border border-red-500/50 rounded-lg">
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}

      {result && (
        <div className="mt-3 p-3 bg-green-900/30 border border-green-500/50 rounded-lg">
          <p className="text-green-400 text-sm font-bold">Berhasil!</p>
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
