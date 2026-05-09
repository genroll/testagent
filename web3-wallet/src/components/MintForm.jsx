import React, { useState } from 'react'
import { mintNFT, mintToken } from '../utils/transactions'
import { CHAINS } from '../utils/chains'

export default function MintForm({ wallet, chainKey, onSuccess }) {
  const [mintType, setMintType] = useState('nft') // nft, token
  const [contractAddress, setContractAddress] = useState('')
  const [quantity, setQuantity] = useState('1')
  const [mintPrice, setMintPrice] = useState('0')
  const [amount, setAmount] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const handleMint = async () => {
    setLoading(true)
    setError('')
    setResult(null)
    try {
      let res
      if (mintType === 'nft') {
        res = await mintNFT(
          wallet.privateKey,
          contractAddress,
          parseFloat(mintPrice),
          parseInt(quantity),
          chainKey
        )
      } else {
        res = await mintToken(wallet.privateKey, contractAddress, amount, chainKey)
      }
      setResult(res)
      onSuccess()
    } catch (err) {
      setError(err.message || 'Mint gagal')
    }
    setLoading(false)
  }

  return (
    <div>
      <h3 className="font-bold mb-3">Mint</h3>

      {/* Mint Type */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setMintType('nft')}
          className={`flex-1 py-2 rounded-lg text-sm ${mintType === 'nft' ? 'bg-blue-600' : 'bg-gray-700'}`}
        >
          Mint NFT (ERC-721)
        </button>
        <button
          onClick={() => setMintType('token')}
          className={`flex-1 py-2 rounded-lg text-sm ${mintType === 'token' ? 'bg-blue-600' : 'bg-gray-700'}`}
        >
          Mint Token (ERC-20)
        </button>
      </div>

      {/* Contract Address */}
      <div className="mb-3">
        <label className="text-xs text-gray-400 block mb-1">Contract Address</label>
        <input
          type="text"
          placeholder="0x... (alamat smart contract)"
          value={contractAddress}
          onChange={(e) => setContractAddress(e.target.value)}
          className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white text-sm"
        />
      </div>

      {mintType === 'nft' ? (
        <>
          {/* NFT Mint Fields */}
          <div className="mb-3">
            <label className="text-xs text-gray-400 block mb-1">
              Mint Price per NFT ({CHAINS[chainKey]?.symbol})
            </label>
            <input
              type="number"
              step="0.001"
              placeholder="0.0 (gratis jika free mint)"
              value={mintPrice}
              onChange={(e) => setMintPrice(e.target.value)}
              className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white text-sm"
            />
          </div>
          <div className="mb-4">
            <label className="text-xs text-gray-400 block mb-1">Quantity</label>
            <input
              type="number"
              min="1"
              placeholder="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white text-sm"
            />
          </div>
          {parseFloat(mintPrice) > 0 && (
            <div className="mb-4 p-3 bg-gray-900 rounded-lg">
              <p className="text-xs text-gray-400">Total Biaya:</p>
              <p className="text-lg font-bold">
                {(parseFloat(mintPrice) * parseInt(quantity || 1)).toFixed(6)} {CHAINS[chainKey]?.symbol}
              </p>
            </div>
          )}
        </>
      ) : (
        <>
          {/* Token Mint Fields */}
          <div className="mb-4">
            <label className="text-xs text-gray-400 block mb-1">Jumlah Token</label>
            <input
              type="number"
              step="0.01"
              placeholder="100"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white text-sm"
            />
          </div>
        </>
      )}

      <button
        onClick={handleMint}
        disabled={loading || !contractAddress || (mintType === 'token' && !amount)}
        className="w-full bg-pink-600 hover:bg-pink-700 disabled:bg-gray-600 text-white font-bold py-3 rounded-lg transition"
      >
        {loading ? 'Minting...' : 'Mint'}
      </button>

      {error && (
        <div className="mt-3 p-3 bg-red-900/30 border border-red-500/50 rounded-lg">
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}

      {result && (
        <div className="mt-3 p-3 bg-green-900/30 border border-green-500/50 rounded-lg">
          <p className="text-green-400 text-sm font-bold">Mint Berhasil!</p>
          {mintType === 'nft' && (
            <p className="text-xs text-gray-300 mt-1">
              {result.quantity} NFT minted | Total: {result.totalPrice} {CHAINS[chainKey]?.symbol}
            </p>
          )}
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
