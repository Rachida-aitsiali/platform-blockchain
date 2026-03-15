import React, { createContext, useState, useContext } from "react";
import { connecterWallet } from "../services/blockchain";

// Crée un "contexte global" accessible partout dans l'appli
const Web3Context = createContext();

export function Web3Provider({ children }) {
  const [compte, setCompte]       = useState(null);  // adresse MetaMask
  const [chargement, setChargement] = useState(false);

  const connecter = async () => {
    setChargement(true);
    const adresse = await connecterWallet();
    if (adresse) setCompte(adresse);
    setChargement(false);
  };

  return (
    <Web3Context.Provider value={{ compte, connecter, chargement }}>
      {children}
    </Web3Context.Provider>
  );
}

// Hook personnalisé pour utiliser le contexte facilement
export function useWeb3() {
  return useContext(Web3Context);
}