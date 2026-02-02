const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Testy Zaliczeniowe", function () {
  it("Token ERC-20 powinien miec dobra nazwe", async function () {
    const Token = await ethers.getContractFactory("StudentToken");
    const token = await Token.deploy();
    expect(await token.name()).to.equal("ZaliczenieToken");
  });

  it("NFT ERC-721 powinno sie mintowac", async function () {
    const NFT = await ethers.getContractFactory("StudentNFT");
    const nft = await NFT.deploy();
    const [owner] = await ethers.getSigners();
    await nft.safeMint(owner.address);
    expect(await nft.balanceOf(owner.address)).to.equal(1);
  });
});