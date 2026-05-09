# Web3 Wallet

Wallet Web3 sederhana dengan fitur lengkap untuk berinteraksi dengan blockchain.

## Fitur

- **Wallet Management** — Buat wallet baru atau import dari private key / mnemonic
- **Send** — Kirim native token (ETH, BNB, MATIC) atau ERC-20 token
- **Swap** — Swap token via DEX (Uniswap, PancakeSwap, QuickSwap)
- **Bridge** — Transfer token lintas chain
- **Mint** — Mint NFT (ERC-721) atau Token (ERC-20)

## Supported Chains

- Ethereum Mainnet
- Sepolia Testnet
- BNB Smart Chain
- Polygon
- Arbitrum One
- Base

## Tech Stack

- React 18 + Vite
- ethers.js v6
- TailwindCSS
- React Router DOM

## Setup

```bash
cd web3-wallet
npm install
npm run dev
```

## Cara Pakai

1. Buka app di browser
2. Buat wallet baru atau import wallet yang sudah ada
3. Pilih network/chain yang diinginkan
4. Gunakan fitur Send, Swap, Bridge, atau Mint

## PERINGATAN

Jangan pernah membagikan private key atau mnemonic kamu ke siapapun!
Wallet ini menyimpan data di localStorage browser. Gunakan dengan bijak.
