// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract ChainAuth is ERC721URIStorage, Ownable {
    uint256 private _tokenIds;

    // pass msg.sender to Ownable here
    constructor()
        ERC721("ChainAuth Certificate", "CAUTH")
        Ownable(msg.sender)
    {}

    /**
     * @dev Mint a new authenticity certificate NFT.
     * @param recipient The address receiving the NFT.
     * @param metadataURI A URI pointing to metadata (Github URI).
     */
    function mintCertificate(
        address recipient,
        string memory metadataURI
    ) external onlyOwner returns (uint256) {
        _tokenIds++;
        uint256 newId = _tokenIds;

        _mint(recipient, newId);
        _setTokenURI(newId, metadataURI);

        return newId;
    }
}
