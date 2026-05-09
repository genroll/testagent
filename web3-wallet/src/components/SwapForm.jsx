import React, { useState } from 'react'
import { swapETHForTokens, swapTokensForETH, swapTokensForTokens } from '../utils/transactions'
import { CHAINS } from '../utils/chains'

export default function SwapForm({ wallet, chainKey, onSuccess }) {
  const [swapType, setSwapType] = useState('eth-to-token') // eth-to-token, token-to-eth, token-to-token
  const [tokenIn, setTokenIn] = useState('')
  const [tokenOut, setTokenOut] = useState('')
  const [amount, setAmount] = useState('')
  const [slippage, setSlippage] = useState(5)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const handleSwap = async () => {
    setLoading(true)
    setError('')
    setResult(null)
    try {
      let res
      switch (swapType) {
        case 'eth-to-token':
          res = await swapETHForTokens(wallet.privateKey, amount, tokenOut, slippage, chainKey)
          break
        case 'token-to-eth':
          res = await swapTokensForETH(wallet.privateKey, tokenIn, amount, slippage, chainKey)
          break
        case 'token-to-token':
          res = await swapTokensForTokens(wallet.privateKey, tokenIn, tokenOut, amount, slippage, chainKey)
          break
      }
      setResult(res)
      onSuccess()
    } catch (err) {
      setError(err.message || 'Swap gagal')
    }
    setLoading(false)
  }

  return (
    <div>
      <h3 className="font-bold mb-3">Swap Token</h3>

      {/* Swap Type */}
      <div className="flex gap-1 mb-4 bg-gray-900 p-1 rounded-lg">
        <button
          onClick={() => setSwapType('eth-to-token')}
          className={`flex-1 py-2 rounded text-xs ${swapType === 'eth-to-token' ? 'bg-blue-600' : ''}`}
        >
          {CHAINS[chainKey]?.symbol} → Token
        </button>
        <button
          onClick={() => setSwapType('token-to-eth')}
          className={`flex-1 py-2 rounded text-xs ${swapType === 'token-to-eth' ? 'bg-blue-600' : ''}`}
        >
          Token → {CHAINS[chainKey]?.symbol}
        </button>
        <button
          onClick={() => setSwapType('token-to-token')}
          className={`flex-1 py-2 rounded text-xs ${swapType === 'token-to-token' ? 'bg-blue-600' : ''}`}
        >
          Token → Token
        </button>
      </div>

      {/* Token In (untuk token-to-eth dan token-to-token) */}
      {(swapType === 'token-to-eth' || swapType === 'token-to-token') && (
        <div className="mb-3">
          <label className="text-xs text-gray-400 block mb-1">Token Input Address</label>
          <input
            type="text"
            placeholder="0x... (contract address token input)"
            value={tokenIn}
            onChange={(e) => setTokenIn(e.target.value)}
            className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white text-sm"
          />
        </div>
      )}

      {/* Amount */}
      <div className="mb-3">
        <label className="text-xs text-gray-400 block mb-1">
          Jumlah ({swapType === 'eth-to-token' ? CHAINS[chainKey]?.symbol : 'Token'})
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

      {/* Token Out (untuk eth-to-token dan token-to-token) */}
      {(swapType === 'eth-to-token' || swapType === 'token-to-token') && (
        <div className="mb-3">
          <label className="text-xs text-gray-400 block mb-1">Token Output Address</label>
          <input
            type="text"
            placeholder="0x... (contract address token output)"
            value={tokenOut}
            onChange={(e) => setTokenOut(e.target.value)}
            className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white text-sm"
          />
        </div>
      )}

      {/* Slippage */}
      <div className="mb-4">
        <label className="text-xs text-gray-400 block mb-1">Slippage Tolerance (%)</label>
        <div className="flex gap-2">
          {[0.5, 1, 2, 5].map((s) => (
            <button
              key={s}
              onClick={() => setSlippage(s)}
              className={`flex-1 py-2 rounded-lg text-xs ${
                slippage === s ? 'bg-blue-600' : 'bg-gray-900 border border-gray-600'
              }`}
            >
              {s}%
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleSwap}
        disabled={loading || !amount}
        className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 text-white font-bold py-3 rounded-lg transition"
      >
        {loading ? 'Swapping...' : 'Swap'}
      </button>

      {error && (
        <div className="mt-3 p-3 bg-red-900/30 border border-red-500/50 rounded-lg">
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}

      {result && (
        <div className="mt-3 p-3 bg-green-900/30 border border-green-500/50 rounded-lg">
          <p className="text-green-400 text-sm font-bold">Swap Berhasil!</p>
          <p className="text-xs text-gray-300 mt-1">Expected Output: {result.expectedOut}</p>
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
