const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("FreelanceEscrow", function () {
  // Variables partagées entre les tests
  let contrat;
  let client;
  let freelance;
  let autrePerson;

  // Avant chaque test, on repart d'un contrat tout neuf
  beforeEach(async function () {
    // Hardhat génère des faux comptes avec de vrais ETH de test
    [client, freelance, autrePerson] = await ethers.getSigners();

    const FreelanceEscrow = await ethers.getContractFactory("FreelanceEscrow");
    contrat = await FreelanceEscrow.deploy();
  });

  // ── TEST 1 : Créer une mission ──────────────────────────────────
  it("Le client peut créer une mission et bloquer des ETH", async function () {
    const montant = ethers.parseEther("1.0"); // 1 ETH

    // Le client crée la mission en envoyant 1 ETH
    await contrat.connect(client).creerMission(freelance.address, { value: montant });

    // Vérification : le contrat doit contenir 1 ETH
    const solde = await contrat.getSolde();
    expect(solde).to.equal(montant);

    // Vérification : l'état doit être "EnCours" (= 1)
    const info = await contrat.getMissionInfo();
    expect(info._etat).to.equal(1);
  });

  // ── TEST 2 : Payer le freelance ─────────────────────────────────
  it("Le client peut valider le travail et payer le freelance", async function () {
    const montant = ethers.parseEther("1.0");

    await contrat.connect(client).creerMission(freelance.address, { value: montant });

    // On note le solde du freelance AVANT le paiement
    const soldAvant = await ethers.provider.getBalance(freelance.address);

    // Le client valide le travail
    await contrat.connect(client).validerTravail();

    // On note le solde du freelance APRÈS le paiement
    const soldeApres = await ethers.provider.getBalance(freelance.address);

    // Le freelance doit avoir reçu ~1 ETH (moins les frais de gas)
    expect(soldeApres).to.be.greaterThan(soldAvant);

    // L'état doit être "Terminee" (= 2)
    const info = await contrat.getMissionInfo();
    expect(info._etat).to.equal(2);
  });

  // ── TEST 3 : Annulation et remboursement ────────────────────────
  it("Le client peut annuler et être remboursé", async function () {
    const montant = ethers.parseEther("1.0");

    await contrat.connect(client).creerMission(freelance.address, { value: montant });

    // Solde du client avant annulation
    const soldeAvant = await ethers.provider.getBalance(client.address);

    await contrat.connect(client).annulerMission();

    const soldeApres = await ethers.provider.getBalance(client.address);
    expect(soldeApres).to.be.greaterThan(soldeAvant);
  });

  // ── TEST 4 : Sécurité ──────────────────────────────────────────
  it("Une autre personne ne peut PAS valider le travail", async function () {
    const montant = ethers.parseEther("1.0");
    await contrat.connect(client).creerMission(freelance.address, { value: montant });

    // Cette ligne doit ECHOUER (c'est bien !)
    await expect(
      contrat.connect(autrePerson).validerTravail()
    ).to.be.revertedWith("Seul le client peut faire ca");
  });
});