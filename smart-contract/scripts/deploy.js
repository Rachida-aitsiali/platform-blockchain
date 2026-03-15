const { ethers } = require("hardhat");

async function main() {
  console.log("Déploiement du contrat FreelanceEscrow...");

  // Récupère les comptes de test générés par Hardhat
  const [deployer] = await ethers.getSigners();
  console.log("Déployé par l'adresse :", deployer.address);

  // Compile et déploie le contrat
  const FreelanceEscrow = await ethers.getContractFactory("FreelanceEscrow");
  const contrat = await FreelanceEscrow.deploy();

  // Attend que la transaction soit confirmée sur la blockchain
  await contrat.waitForDeployment();

  const adresse = await contrat.getAddress();
  console.log("✅ Contrat déployé à l'adresse :", adresse);
  console.log("👉 Copiez cette adresse dans votre fichier blockchain.js du frontend !");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});