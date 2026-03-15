require("@nomicfoundation/hardhat-toolbox");

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.19",
  networks: {
    // Réseau local automatique de Hardhat (pour les tests)
    hardhat: {},
    // Réseau local pour connecter MetaMask
    localhost: {
      url: "http://127.0.0.1:8545"
    }
  }
};