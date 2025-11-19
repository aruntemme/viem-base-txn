import {
    createPublicClient,
    http,
    parseGwei,
    toHex,
  } from 'viem';
import { baseSepolia } from 'viem/chains';
import { generatePrivateKey, privateKeyToAccount } from 'viem/accounts';
import 'dotenv/config'; // Make sure you install dotenv if using a .env file
  
  // --- 0. Configuration ---
  
  // Use the environment variable for the RPC URL
  const rpcUrl = process.env.BASE_SEPOLIA_RPC_URL;
  
  if (!rpcUrl) {
      throw new Error('BASE_SEPOLIA_RPC_URL environment variable is not set.');
  }
  
  // A dummy recipient address for the transaction
  const RECIPIENT_ADDRESS = '0x1234567890123456789012345678901234567890'; // Replace with a real address if needed
  
  // --- 1. Setup Public Client ---
  
  // The Public Client is used for reading chain data (like nonce, gas) and sending transactions.
  const publicClient = createPublicClient({
    chain: baseSepolia,
    transport: http(rpcUrl),
  });
  
  async function main() {
    // --- 2. Generate Wallet (Private Key & Account) ---
    console.log('--- Step 1: Generating Wallet ---');
    
    // Generates a new cryptographically secure private key (do this for the first time only)
    // const privateKey = generatePrivateKey(); 
    const privateKey = process.env.PRIVATE_KEY as `0x${string}`;  // it already has the 0x prefix

    // Converts the private key into a Viem Account object
    const account = privateKeyToAccount(privateKey); 
    const walletAddress = account.address;
  
    console.log(`\n🔑 Generated Private Key: ${privateKey}`);
    console.log(`💳 Generated Wallet Address: ${walletAddress}`);
    
    // IMPORTANT MANUAL STEP 
    console.log('\n--- Step 2: FUNDING REQUIRED ---');
    console.log('Please stop the script now, and fund the above wallet address using the Base Sepolia Faucet:');
    console.log('🔗 Faucet URL: https://www.alchemy.com/faucets/base-sepolia');
    console.log(`Once funded, you can run the script again or continue to the next step...`);
  
    // Wait for 10 seconds (or more) for the user to fund it for demo purposes, 
    // but for a real grind, the user must stop and fund.
    // We'll proceed directly but check the balance first.
  
    // Check balance
    const balance = await publicClient.getBalance({ address: walletAddress });
    const balanceInEth = Number(balance) / 10**18;
    
    if (balance === 0n) {
        console.log(`\n🛑 Wallet is empty (0 ETH). Please fund ${walletAddress} and run again.`);
        return;
    }
    
    console.log(`\n💰 Wallet Funded! Current Balance: ${balanceInEth} ETH`);
  
    // --- 3. Execute Raw Transaction ---
    console.log('\n--- Step 3: Executing Raw Transaction ---');
  
    // a. Get essential transaction details
    const nonce = await publicClient.getTransactionCount({ address: walletAddress });
    const block = await publicClient.getBlock({ blockTag: 'latest' });
    
    // b. Calculate EIP-1559 gas fees (recommended)
    // Max Priority Fee is the tip for the miner (Base is often 1 Gwei)
    const maxPriorityFeePerGas = parseGwei('1'); 
    
    // Max Fee is the total fee we are willing to pay (Base Fee * 2 + Priority Fee)
    const maxFeePerGas = block.baseFeePerGas
      ? (block.baseFeePerGas * 2n) + maxPriorityFeePerGas
      : parseGwei('10'); // Fallback
  
    const amountToSend = parseGwei('0.000001'); // Send a tiny amount of ETH
  
    // c. Define the transaction object
    const transaction = {
      // We are creating a Type 2 (EIP-1559) transaction
      type: 'eip1559',
      to: RECIPIENT_ADDRESS,
      value: amountToSend,
      gas: 21000n, // Standard gas limit for a simple ETH transfer
      nonce: nonce,
      maxFeePerGas: maxFeePerGas,
      maxPriorityFeePerGas: maxPriorityFeePerGas,
      chainId: baseSepolia.id,
      // The 'from' field is NOT needed here because the 'account' object will provide the sender.
    } as const; 
  
    // d. Sign the raw transaction
    console.log(`Signing transaction (Nonce: ${nonce}, Amount: ${amountToSend} wei)...`);
    
    // The signTransaction function takes the account and the transaction params 
    // and returns the RLP-encoded, signed transaction (a raw hexadecimal string).
    const serializedTransaction = await account.signTransaction(transaction);
  
    console.log('Raw Signed Transaction Data (RLP):', serializedTransaction.slice(0, 70) + '...');
  
    // e. Send the raw transaction
    console.log('Sending raw transaction to the network...');
    
    // The publicClient sends the raw data. The client doesn't know the private key,
    // it only forwards the already signed, raw transaction data.
    const txHash = await publicClient.sendRawTransaction({
      serializedTransaction: serializedTransaction,
    });
  
    console.log(`\n✅ Transaction Sent!`);
    console.log(`Transaction Hash: ${txHash}`);
    console.log(`View on Base Sepolia Explorer: https://sepolia.basescan.org/tx/${txHash}`);
  
  }
  
  main().catch(console.error);

