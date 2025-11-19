# Day 1: Raw Transactions with Viem on Base Sepolia

Learning how to manually construct, sign, and broadcast a raw Ethereum transaction using `viem` on the Base Sepolia L2 testnet.

## What We Did
1.  Generated a wallet (Private Key & Address) locally (do this for the first time only).
2.  Funded the wallet on Base Sepolia (L2).
3.  Constructed a raw EIP-1559 transaction object manually.
4.  Signed the transaction with the private key.
5.  Broadcasted the signed transaction to the network via an RPC node.

## Prerequisites
*   **Node.js** & **TypeScript**
*   **Viem** (Ethereum library)
*   **Testnet Funds** (Base Sepolia ETH)

## How to Run

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Configure Environment:**
    Create a `.env` file or use the `.env.example` file to get the required variables.

    ```env
    BASE_SEPOLIA_RPC_URL="https://base-sepolia.g.alchemy.com/v2/YOUR_API_KEY"
    PRIVATE_KEY="YOUR_PRIVATE_KEY"
    ```

3.  **Run the Script:**
    ```bash
    npx ts-node rawTransaction.ts
    ```

## Key Learnings

### 1. Funding the Wallet (L1 vs L2)
*   **Challenge:** Faucets often require Mainnet ETH to prevent spam.
*   **Solution:**
    1.  Got **Ethereum Sepolia ETH** (L1) from [Google Cloud Web3 Faucet](https://cloud.google.com/application/web3/faucet/ethereum/sepolia).
    2.  Bridged funds from L1 (Sepolia) to L2 (Base Sepolia) using [Superbridge](https://superbridge.app).

NOTE: I mean this is what i did, since I dont have find any other way, if you know better way, please let me know.

### 2. Chain IDs Matter
*   **Error:** `Invalid Chain ID`
*   **Cause:** Trying to send a Base Sepolia transaction (Chain ID: 84532) to an Ethereum Sepolia RPC node (Chain ID: 11155111).
*   **Fix:** Updated the RPC URL in `.env` to point to a Base Sepolia node.

## Proof of Work
Transaction successfully verified on Base Sepolia.

**Transaction Hash:** `0xdf6f80908ec64bbe966d4ba0df217715ccd1a207710994a55ef2767c46dad5a4`

![Transaction Proof](./Screenshot%202025-11-19%20at%2010.12.57%E2%80%AFAM.png)

