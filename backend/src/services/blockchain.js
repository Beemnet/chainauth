require("dotenv").config();
const {ethers, recoverAddress} = require("ethers");
const contractJson = require("../../../artifacts/contracts/ChainAuth.sol/ChainAuth.json");
const { receiveMessageOnPort } = require("worker_threads");

const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL);
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

const contract = new ethers.Contract(
    process.env.CONTRACT_ADDRESS,
    contractJson.abi,
    wallet
);

async function mint(recipient, metadataURI) {

    
    const tx = await contract.mintCertificate(recipient, metadataURI);
    const receipt = await tx.wait();

    // const event = receipt.logs
    //     .map(log => {
    //         try {
    //             return contract.interface.parseLog(log);
    //         } catch {
    //             return null;
    //         }
    //     })
    //     .find(e => e && e.name === "Transfer");
    // const tokenId = receipt.logs.length ? receipt.events?.[0]?.args?.tokenId : null;

    const transferEvent = receipt.logs.find(
        log => log.fragment && log.fragment.name === "Transfer"
    );

    if (!transferEvent) {
        throw new Error("Transfer event not found");
    }

    const tokenId = transferEvent.args[2].toString();

    // console.log(receipt)
    // console.log(receipt.logs)
    console.log(`mint function: ${tokenId} ${tx.hash}`)
    return {
        tokenId: tokenId.toString(),
        txHash: tx.hash
    };
    
}

async function getTokenURI(tokenId) {
    return contract.tokenURI(tokenId);
    
}

module.exports = {
    mint,
    getTokenURI
};
