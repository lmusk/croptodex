import { ChainId } from '@uniswap/sdk'
import MULTICALL_ABI from './abi.json'

const MULTICALL_NETWORKS: { [chainId in ChainId]: string } = {
  [ChainId.MUMBAI]: '0x5f98B0F5f1413C100A17ED7f8241B4457b412724', //TODO: CHANGE THIS
  [ChainId.MATIC]: '0x35e4aA226ce52e1E59E5e5Ec24766007bCbE2e7D'
}

export { MULTICALL_ABI, MULTICALL_NETWORKS }
