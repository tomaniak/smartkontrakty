const hre = require("hardhat");

async function main() {
  console.log("Wysylam kontrakty na siec Sepolia...");

  // 1. ERC-20
  const token = await hre.ethers.deployContract("StudentToken");
  await token.waitForDeployment();
  console.log(`ERC-20 Address: ${token.target}`);

  // 2. ERC-721
  const nft = await hre.ethers.deployContract("StudentNFT");
  await nft.waitForDeployment();
  console.log(`ERC-721 Address: ${nft.target}`);

  console.log("Czekam 60 sekund na indeksacje (nie zamykaj)...");
  await new Promise(r => setTimeout(r, 60000));

  console.log("Weryfikuje kod...");
  try {
    await hre.run("verify:verify", { address: token.target });
    await hre.run("verify:verify", { address: nft.target });
  } catch (e) {
    console.log("Blad weryfikacji (moze juz gotowe):", e.message);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});