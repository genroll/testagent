// Konfigurasi chain yang didukung
export const CHAINS = {
  ethereum: {
    chainId: 1,
    name: 'Ethereum',
    symbol: 'ETH',
    rpcUrl: 'https://eth.llamarpc.com',
    explorer: 'https://etherscan.io',
    uniswapRouter: '0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D',
    weth: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2',
  },
  sepolia: {
    chainId: 11155111,
    name: 'Sepolia Testnet',
    symbol: 'ETH',
    rpcUrl: 'https://rpc.sepolia.org',
    explorer: 'https://sepolia.etherscan.io',
    uniswapRouter: '0xC532a74256D3Db42D0Bf7a0400fEFDbad7694008',
    weth: '0x7b79995e5f793A07Bc00c21412e50Ecae098E7f9',
  },
  bsc: {
    chainId: 56,
    name: 'BNB Smart Chain',
    symbol: 'BNB',
    rpcUrl: 'https://bsc-dataseed.binance.org',
    explorer: 'https://bscscan.com',
    uniswapRouter: '0x10ED43C718714eb63d5aA57B78B54704E256024E', // PancakeSwap
    weth: '0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c', // WBNB
  },
  polygon: {
    chainId: 137,
    name: 'Polygon',
    symbol: 'MATIC',
    rpcUrl: 'https://polygon-rpc.com',
    explorer: 'https://polygonscan.com',
    uniswapRouter: '0xa5E0829CaCEd8fFDD4De3c43696c57F7D7A678ff', // QuickSwap
    weth: '0x0d500B1d8E8eF31E21C99d1Db9A6444d3ADf1270', // WMATIC
  },
  arbitrum: {
    chainId: 42161,
    name: 'Arbitrum One',
    symbol: 'ETH',
    rpcUrl: 'https://arb1.arbitrum.io/rpc',
    explorer: 'https://arbiscan.io',
    uniswapRouter: '0x1b02dA8Cb0d097eB8D57A175b88c7D8b47997506', // SushiSwap
    weth: '0x82aF49447D8a07e3bd95BD0d56f35241523fBab1',
  },
  base: {
    chainId: 8453,
    name: 'Base',
    symbol: 'ETH',
    rpcUrl: 'https://mainnet.base.org',
    explorer: 'https://basescan.org',
    uniswapRouter: '0x2626664c2603336E57B271c5C0b26F421741e481', // Uniswap V3
    weth: '0x4200000000000000000000000000000000000006',
  },
}

export const getChain = (chainKey) => CHAINS[chainKey] || CHAINS.ethereum
