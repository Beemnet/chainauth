// scripts/mint.js
require("dotenv").config();
const { ethers } = require("ethers");
const fs = require("fs");
const path = require("path");

const contractJson = require("../artifacts/contracts/ChainAuth.sol/ChainAuth.json");

async function main() {
    const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL);

    const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

    const contract = new ethers.Contract(
        process.env.CONTRACT_ADDRESS,
        contractJson.abi,
        wallet
    );

    const base = process.env.METADATA_BASE_URL;
    const recipient = process.env.WALLET_ADDR;

    const metadataPath = path.join(__dirname, "..", "metadata");
    const files = fs.readdirSync(metadataPath).filter(f => f.endsWith(".json"));

    for (const file of files) {
        const tx = await contract.mintCertificate(
            recipient,
            `${base}/${file}`
        );
        console.log(`Minting ${file}... tx: ${tx.hash}`);
        const receipt = await tx.wait();

        console.log(`Minted tokenId: ${receipt.logs[0].args.tokenId}`);
        console.log("Complete logs (JSON):", JSON.stringify(receipt.logs, null, 2));
    }
}

main().catch(console.error);
