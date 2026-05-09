// LocalStorage utils untuk menyimpan wallet data
const WALLET_KEY = 'web3_wallet_data'

export const saveWallet = (walletData) => {
  localStorage.setItem(WALLET_KEY, JSON.stringify(walletData))
}

export const loadWallet = () => {
  const data = localStorage.getItem(WALLET_KEY)
  return data ? JSON.parse(data) : null
}

export const clearWallet = () => {
  localStorage.removeItem(WALLET_KEY)
}
