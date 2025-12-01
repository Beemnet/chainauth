const hre = require("hardhat");

async function main() {
  const ChainAuth = await hre.ethers.getContractFactory("ChainAuth");
  const chainAuth = await ChainAuth.deploy();

  await chainAuth.waitForDeployment();

  console.log("ChainAuth deployed to:", await chainAuth.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
