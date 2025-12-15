const express = require("express");
const fs = require("fs");
const path = require("path");
// const fetch = require("node-fetch");
const { mint, getTokenURI } = require("../services/blockchain.js");
const { receiveMessageOnPort } = require("worker_threads");
const { cons } = require("fp-ts/lib/NonEmptyArray2v.js");

const router = express.Router();
const storePath = path.join(__dirname, "../storage/items.json");

function writeStore(data) {
    fs.writeFileSync(storePath, JSON.stringify(data, null, 2));

}

function readStore(){
    return JSON.parse(fs.readFileSync(storePath));
}


/**
 * POST /items
 */
router.post("/", async (req, res) => {
    try {
        console.log("called post")
        const { recipient, metadataFile } = req.body;
        console.log(recipient, metadataFile)
        if (!recipient) {
            return res.status(400).json({ error: "recipient required"})
        }
        if (!metadataFile) {
            return res.status(400).json({ error: "metadataFile required"})
        }

        const metadataURI = `${process.env.METADATA_BASE_URL}/${metadataFile}`;

        const { tokenId, txHash } = await mint(recipient, metadataURI);
        console.log(`tokenid ${tokenId} and txhash ${txHash}`)

        const items = readStore();
        const item = {
            id: items.length + 1,
            tokenId,
            recipient, 
            metadataFile,
            txHash
        };
        
        items.push(item);
        writeStore(items);
        res.json(items);

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }
});

/**
 * GET /items/:id
 */
router.get("/:id", (req, res) => {
    const items = readStore();
    const item = items.find(i=> i.id === Number(req.params.id));

    if (!item) {
        return res.status(404).json({ error: "Item not found." });
    }

    res.json(item);
})

/**
 * GET /items/token/:tokenId
 */

router.get("/token/:tokenId", async (req, res) => {
    try { 
        const tokenURI = await getTokenURI(req.params.tokenId);
        // const metadata = await fetch(tokenURI).then(r => r.json());
        const response = await fetch(tokenURI);

        if (!response.ok){
            throw new Error("failed to fetch toek metadata");
        }

        const metadata = await response.json();

        res.json({
            tokenId: req.params.tokenId,
            tokenURI,
            metadata
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;