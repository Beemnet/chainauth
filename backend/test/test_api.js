require("dotenv").config();

const PORT = process.env.PORT;


const BASE_URL = `http://localhost:${PORT}`;

async function run() {
    console.log("=== chainauth api test ===");

    // // Post /items
    // console.log('1. post items');

    // const postRes = await fetch(`${BASE_URL}/items`, {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify({
    //         recipient: process.env.WALLET_ADDR,
    //         metadataFile: `item_001.json`
    //     })
    // });

    // // const created = await postRes.json();
    // // console.log(created)

    // const rawText = await postRes.text();
    // console.log("raw response: ", rawText);
    // if (!postRes.ok) {
    //     throw new Error(`POST /items failed with status ${postRes.status}`);
    // }

    // const created_items = JSON.parse(rawText);
    // const ids = [];
    // const tokens = [];

    // for (const c_item of created_items) {
    //     if (!c_item.tokenId) {
    //         throw new Error("Minting failed");
    //     }
    //     const itemId = c_item.id;
    //     const tokenId = c_item.tokenId;

    //     ids.push(itemId);
    //     tokens.push(tokenId);
    // }

    // console.log(created_items);



    // //GET /items/:id
    // console.log('2. get /items/:id');
    // const itemId = ids.pop()

    // const itemRes = await fetch(`${BASE_URL}/items/${itemId}`);
    // const item = await itemRes.json();
    // console.log(item);

    // GET /items/token/:tokenId
    console.log("3. get /items/token/:tokenId");
    // const tokenId = tokens.pop();
    const tokenId = 24;

    const tokenRes = await fetch(`${BASE_URL}/items/token/${tokenId}`);
    const tokenData = await tokenRes.json();
    console.log(tokenData);


    console.log("\n=== All tests done. ===");
}

run().catch(err => {
    console.error("test failed:", err.message);
    process.exit(1);
});