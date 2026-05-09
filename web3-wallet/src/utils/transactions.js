import { ethers } from 'ethers'
import { getSigner, getProvider } from './wallet'
import { CHAINS, getChain } from './chains'

// ==================== SEND ====================

// Kirim native token (ETH, BNB, MATIC, dll)
export const sendNativeToken = async (privateKey, toAddress, amount, chainKey) => {
  const signer = getSigner(privateKey, chainKey)
  const tx = await signer.sendTransaction({
    to: toAddress,
    value: ethers.parseEther(amount.toString()),
  })
  const receipt = await tx.wait()
  return {
    hash: receipt.hash,
    from: receipt.from,
    to: receipt.to,
    amount,
    status: receipt.status === 1 ? 'success' : 'failed',
  }
}

// Kirim ERC20 token
export const sendToken = async (privateKey, tokenAddress, toAddress, amount, chainKey) => {
  const signer = getSigner(privateKey, chainKey)
  const abi = [
    'function transfer(address to, uint256 amount) returns (bool)',
    'function decimals() view returns (uint8)',
  ]
  const contract = new ethers.Contract(tokenAddress, abi, signer)
  const decimals = await contract.decimals()
  const parsedAmount = ethers.parseUnits(amount.toString(), decimals)
  const tx = await contract.transfer(toAddress, parsedAmount)
  const receipt = await tx.wait()
  return {
    hash: receipt.hash,
    from: receipt.from,
    to: toAddress,
    amount,
    tokenAddress,
    status: receipt.status === 1 ? 'success' : 'failed',
  }
}

// ==================== SWAP ====================

const UNISWAP_ROUTER_ABI = [
  'function swapExactETHForTokens(uint amountOutMin, address[] calldata path, address to, uint deadline) external payable returns (uint[] memory amounts)',
  'function swapExactTokensForETH(uint amountIn, uint amountOutMin, address[] calldata path, address to, uint deadline) external returns (uint[] memory amounts)',
  'function swapExactTokensForTokens(uint amountIn, uint amountOutMin, address[] calldata path, address to, uint deadline) external returns (uint[] memory amounts)',
  'function getAmountsOut(uint amountIn, address[] calldata path) external view returns (uint[] memory amounts)',
]

const ERC20_ABI = [
  'function approve(address spender, uint256 amount) returns (bool)',
  'function allowance(address owner, address spender) view returns (uint256)',
  'function decimals() view returns (uint8)',
]

// Get estimated output amount untuk swap
export const getSwapQuote = async (amountIn, tokenIn, tokenOut, chainKey) => {
  const chain = getChain(chainKey)
  const provider = getProvider(chainKey)
  const router = new ethers.Contract(chain.uniswapRouter, UNISWAP_ROUTER_ABI, provider)
  
  const path = [tokenIn, tokenOut]
  const amounts = await router.getAmountsOut(ethers.parseEther(amountIn.toString()), path)
  return ethers.formatEther(amounts[1])
}

// Swap ETH/native token ke token lain
export const swapETHForTokens = async (privateKey, amountIn, tokenOut, slippage, chainKey) => {
  const chain = getChain(chainKey)
  const signer = getSigner(privateKey, chainKey)
  const router = new ethers.Contract(chain.uniswapRouter, UNISWAP_ROUTER_ABI, signer)

  const path = [chain.weth, tokenOut]
  const amountInWei = ethers.parseEther(amountIn.toString())
  
  // Get expected output
  const amounts = await router.getAmountsOut(amountInWei, path)
  const amountOutMin = amounts[1] * BigInt(Math.floor((100 - slippage) * 100)) / BigInt(10000)
  
  const deadline = Math.floor(Date.now() / 1000) + 60 * 20 // 20 menit

  const tx = await router.swapExactETHForTokens(
    amountOutMin,
    path,
    await signer.getAddress(),
    deadline,
    { value: amountInWei }
  )
  const receipt = await tx.wait()
  return {
    hash: receipt.hash,
    amountIn,
    expectedOut: ethers.formatEther(amounts[1]),
    status: receipt.status === 1 ? 'success' : 'failed',
  }
}

// Swap token ke ETH/native token
export const swapTokensForETH = async (privateKey, tokenIn, amountIn, slippage, chainKey) => {
  const chain = getChain(chainKey)
  const signer = getSigner(privateKey, chainKey)
  
  // Approve token dulu
  const tokenContract = new ethers.Contract(tokenIn, ERC20_ABI, signer)
  const decimals = await tokenContract.decimals()
  const parsedAmount = ethers.parseUnits(amountIn.toString(), decimals)
  
  const approveTx = await tokenContract.approve(chain.uniswapRouter, parsedAmount)
  await approveTx.wait()
  
  // Lakukan swap
  const router = new ethers.Contract(chain.uniswapRouter, UNISWAP_ROUTER_ABI, signer)
  const path = [tokenIn, chain.weth]
  const amounts = await router.getAmountsOut(parsedAmount, path)
  const amountOutMin = amounts[1] * BigInt(Math.floor((100 - slippage) * 100)) / BigInt(10000)
  const deadline = Math.floor(Date.now() / 1000) + 60 * 20

  const tx = await router.swapExactTokensForETH(
    parsedAmount,
    amountOutMin,
    path,
    await signer.getAddress(),
    deadline
  )
  const receipt = await tx.wait()
  return {
    hash: receipt.hash,
    amountIn,
    expectedOut: ethers.formatEther(amounts[1]),
    status: receipt.status === 1 ? 'success' : 'failed',
  }
}

// Swap token ke token
export const swapTokensForTokens = async (privateKey, tokenIn, tokenOut, amountIn, slippage, chainKey) => {
  const chain = getChain(chainKey)
  const signer = getSigner(privateKey, chainKey)
  
  // Approve
  const tokenContract = new ethers.Contract(tokenIn, ERC20_ABI, signer)
  const decimals = await tokenContract.decimals()
  const parsedAmount = ethers.parseUnits(amountIn.toString(), decimals)
  
  const approveTx = await tokenContract.approve(chain.uniswapRouter, parsedAmount)
  await approveTx.wait()
  
  // Swap
  const router = new ethers.Contract(chain.uniswapRouter, UNISWAP_ROUTER_ABI, signer)
  const path = [tokenIn, chain.weth, tokenOut]
  const amounts = await router.getAmountsOut(parsedAmount, path)
  const amountOutMin = amounts[amounts.length - 1] * BigInt(Math.floor((100 - slippage) * 100)) / BigInt(10000)
  const deadline = Math.floor(Date.now() / 1000) + 60 * 20

  const tx = await router.swapExactTokensForTokens(
    parsedAmount,
    amountOutMin,
    path,
    await signer.getAddress(),
    deadline
  )
  const receipt = await tx.wait()
  return {
    hash: receipt.hash,
    amountIn,
    expectedOut: ethers.formatUnits(amounts[amounts.length - 1], 18),
    status: receipt.status === 1 ? 'success' : 'failed',
  }
}

// ==================== BRIDGE ====================

// Bridge menggunakan native bridge contract (simplified)
// Ini contoh bridge via Stargate/LayerZero style
const BRIDGE_ABI = [
  'function sendFrom(address _from, uint16 _dstChainId, bytes calldata _toAddress, uint _amount, address payable _refundAddress, address _zroPaymentAddress, bytes calldata _adapterParams) external payable',
]

// Simple bridge - send native token lintas chain
// Menggunakan approach deposit ke bridge contract
export const bridgeTokens = async (privateKey, amount, fromChainKey, toChainKey, bridgeContractAddress) => {
  const signer = getSigner(privateKey, fromChainKey)
  const walletAddress = await signer.getAddress()
  
  // Simplified bridge - kirim ETH ke bridge contract dengan data
  const toChain = CHAINS[toChainKey]
  const tx = await signer.sendTransaction({
    to: bridgeContractAddress,
    value: ethers.parseEther(amount.toString()),
    data: ethers.AbiCoder.defaultAbiCoder().encode(
      ['uint256', 'address'],
      [toChain.chainId, walletAddress]
    ),
  })
  const receipt = await tx.wait()
  return {
    hash: receipt.hash,
    amount,
    fromChain: fromChainKey,
    toChain: toChainKey,
    status: receipt.status === 1 ? 'success' : 'failed',
  }
}

// ==================== MINT ====================

// Mint NFT (ERC-721)
export const mintNFT = async (privateKey, contractAddress, mintPrice, quantity, chainKey) => {
  const signer = getSigner(privateKey, chainKey)
  const abi = [
    'function mint(uint256 quantity) external payable',
    'function totalSupply() view returns (uint256)',
  ]
  const contract = new ethers.Contract(contractAddress, abi, signer)
  
  const totalPrice = ethers.parseEther((mintPrice * quantity).toString())
  const tx = await contract.mint(quantity, { value: totalPrice })
  const receipt = await tx.wait()
  return {
    hash: receipt.hash,
    contractAddress,
    quantity,
    totalPrice: (mintPrice * quantity).toString(),
    status: receipt.status === 1 ? 'success' : 'failed',
  }
}

// Mint ERC-20 token (jika contract punya fungsi mint publik)
export const mintToken = async (privateKey, contractAddress, amount, chainKey) => {
  const signer = getSigner(privateKey, chainKey)
  const abi = [
    'function mint(address to, uint256 amount) external',
    'function decimals() view returns (uint8)',
  ]
  const contract = new ethers.Contract(contractAddress, abi, signer)
  const decimals = await contract.decimals()
  const parsedAmount = ethers.parseUnits(amount.toString(), decimals)
  const walletAddress = await signer.getAddress()
  
  const tx = await contract.mint(walletAddress, parsedAmount)
  const receipt = await tx.wait()
  return {
    hash: receipt.hash,
    contractAddress,
    amount,
    status: receipt.status === 1 ? 'success' : 'failed',
  }
}
