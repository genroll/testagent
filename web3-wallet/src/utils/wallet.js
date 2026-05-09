import { ethers } from 'ethers'
import { getChain } from './chains'

// Generate wallet baru
export const createNewWallet = () => {
  const wallet = ethers.Wallet.createRandom()
  return {
    address: wallet.address,
    privateKey: wallet.privateKey,
    mnemonic: wallet.mnemonic.phrase,
  }
}

// Import wallet dari private key
export const importFromPrivateKey = (privateKey) => {
  try {
    const wallet = new ethers.Wallet(privateKey)
    return {
      address: wallet.address,
      privateKey: wallet.privateKey,
      mnemonic: null,
    }
  } catch (error) {
    throw new Error('Private key tidak valid')
  }
}

// Import wallet dari mnemonic
export const importFromMnemonic = (mnemonic) => {
  try {
    const wallet = ethers.Wallet.fromPhrase(mnemonic)
    return {
      address: wallet.address,
      privateKey: wallet.privateKey,
      mnemonic: mnemonic,
    }
  } catch (error) {
    throw new Error('Mnemonic tidak valid')
  }
}

// Get provider untuk chain tertentu
export const getProvider = (chainKey) => {
  const chain = getChain(chainKey)
  return new ethers.JsonRpcProvider(chain.rpcUrl)
}

// Get signer (wallet yang bisa sign transaksi)
export const getSigner = (privateKey, chainKey) => {
  const provider = getProvider(chainKey)
  return new ethers.Wallet(privateKey, provider)
}

// Get balance native token
export const getBalance = async (address, chainKey) => {
  const provider = getProvider(chainKey)
  const balance = await provider.getBalance(address)
  return ethers.formatEther(balance)
}

// Get ERC20 token balance
export const getTokenBalance = async (tokenAddress, walletAddress, chainKey) => {
  const provider = getProvider(chainKey)
  const abi = ['function balanceOf(address) view returns (uint256)', 'function decimals() view returns (uint8)', 'function symbol() view returns (string)']
  const contract = new ethers.Contract(tokenAddress, abi, provider)
  const [balance, decimals, symbol] = await Promise.all([
    contract.balanceOf(walletAddress),
    contract.decimals(),
    contract.symbol(),
  ])
  return {
    balance: ethers.formatUnits(balance, decimals),
    decimals,
    symbol,
  }
}
