import { ethers } from "ethers";

// ✅ NOUVELLE adresse du contrat redéployé
const CONTRAT_ADRESSE = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";

const CONTRAT_ABI = [
  {
    "anonymous": false,
    "inputs": [{ "internalType": "address", "name": "freelance", "type": "address" }],
    "name": "FreelanceSelectionne",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      { "internalType": "address", "name": "client",  "type": "address" },
      { "internalType": "uint256", "name": "montant", "type": "uint256" }
    ],
    "name": "MissionAnnulee",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      { "internalType": "address", "name": "client",  "type": "address" },
      { "internalType": "uint256", "name": "montant", "type": "uint256" }
    ],
    "name": "MissionCreee",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      { "internalType": "address", "name": "freelance", "type": "address" },
      { "internalType": "uint256", "name": "montant",   "type": "uint256" }
    ],
    "name": "TravailValide",
    "type": "event"
  },
  {
    "inputs": [],
    "name": "annulerMission",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "client",
    "outputs": [{ "internalType": "address", "name": "", "type": "address" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{ "internalType": "address", "name": "_freelance", "type": "address" }],
    "name": "creerMission",
    "outputs": [],
    "stateMutability": "payable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "etatActuel",
    "outputs": [{ "internalType": "uint8", "name": "", "type": "uint8" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "freelance",
    "outputs": [{ "internalType": "address", "name": "", "type": "address" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getMissionInfo",
    "outputs": [
      { "internalType": "address", "name": "_client",    "type": "address" },
      { "internalType": "address", "name": "_freelance", "type": "address" },
      { "internalType": "uint256", "name": "_montant",   "type": "uint256" },
      { "internalType": "uint8",   "name": "_etat",      "type": "uint8"   }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getSolde",
    "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "montant",
    "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "validerTravail",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
];

// ─────────────────────────────────────────────
// FONCTION UTILITAIRE INTERNE
// ─────────────────────────────────────────────
async function getContrat() {
  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer   = await provider.getSigner();
  return new ethers.Contract(CONTRAT_ADRESSE, CONTRAT_ABI, signer);
}

// ─────────────────────────────────────────────
// 1. Connecter MetaMask
// ─────────────────────────────────────────────
export async function connecterWallet() {
  if (!window.ethereum) {
    alert("MetaMask n'est pas installé ! → metamask.io");
    return null;
  }
  try {
    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts"
    });
    console.log("✅ Wallet connecté :", accounts[0]);
    return accounts[0];
  } catch (error) {
    console.error("Connexion annulée :", error);
    return null;
  }
}

// ─────────────────────────────────────────────
// 2. Créer une mission (client envoie des ETH)
// ─────────────────────────────────────────────
export async function creerMission(adresseFreelance, montantETH) {
  try {
    const contrat    = await getContrat();
    const montantWei = ethers.parseEther(montantETH.toString());

    const tx = await contrat.creerMission(adresseFreelance, { value: montantWei });
    await tx.wait();

    console.log("✅ Mission créée, fonds bloqués !");
    return true;
  } catch (error) {
    console.error("Erreur création mission :", error);
    return false;
  }
}

// ─────────────────────────────────────────────
// 3. Valider le travail → paye le freelance
// ─────────────────────────────────────────────
export async function validerTravail() {
  try {
    const contrat = await getContrat();
    const tx = await contrat.validerTravail();
    await tx.wait();

    console.log("✅ Travail validé, freelance payé !");
    return true;
  } catch (error) {
    console.error("Erreur validation :", error);
    return false;
  }
}

// ─────────────────────────────────────────────
// 4. Annuler la mission → rembourse le client
// ─────────────────────────────────────────────
export async function annulerMission() {
  try {
    const contrat = await getContrat();
    const tx = await contrat.annulerMission();
    await tx.wait();

    console.log("✅ Mission annulée, client remboursé !");
    return true;
  } catch (error) {
    console.error("Erreur annulation :", error);
    return false;
  }
}

// ─────────────────────────────────────────────
// 5. Lire les infos de la mission (gratuit)
// ─────────────────────────────────────────────
export async function getMissionInfo() {
  try {
    const contrat = await getContrat();
    const info    = await contrat.getMissionInfo();

    // Vérifie que la mission existe (adresse client non vide)
    if (info[0] === "0x0000000000000000000000000000000000000000") {
      return null; // pas de mission active
    }

    const etats = ["EnAttente", "EnCours", "Terminee", "Annulee"];
    return {
      client:    info[0],
      freelance: info[1],
      montant:   ethers.formatEther(info[2]),
      etat:      etats[info[3]]
    };
  } catch (error) {
    // Contrat vide = pas de mission, c'est normal
    console.log("Pas de mission active.");
    return null;
  }
}