// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

// "contract" = comme une "class" en JavaScript
contract FreelanceEscrow {

    // =============================================
    // VARIABLES (les données stockées sur la blockchain)
    // =============================================

    address public client;      // adresse MetaMask du client
    address public freelance;   // adresse MetaMask du freelance
    uint256 public montant;     // montant en Wei (1 ETH = 10^18 Wei)

    // Les états possibles d'une mission
    enum Etat {
        EnAttente,    // 0 - mission créée, en attente de candidats
        EnCours,      // 1 - freelance sélectionné, fonds bloqués
        Terminee,     // 2 - travail validé, freelance payé
        Annulee       // 3 - mission annulée, client remboursé
    }

    Etat public etatActuel; // l'état actuel de la mission

    // =============================================
    // EVENEMENTS (pour notifier le frontend)
    // =============================================

    // Ces "events" sont émis pour que React puisse
    // écouter ce qui se passe sur la blockchain
    event MissionCreee(address client, uint256 montant);
    event FreelanceSelectionne(address freelance);
    event TravailValide(address freelance, uint256 montant);
    event MissionAnnulee(address client, uint256 montant);

    // =============================================
    // MODIFICATEURS (conditions à vérifier avant d'exécuter)
    // =============================================

    // Vérifie que c'est bien le client qui appelle la fonction
    modifier seulementClient() {
        require(msg.sender == client, "Seul le client peut faire ca");
        _;  // ici s'exécute le reste de la fonction
    }

    // Vérifie que la mission est dans le bon état
    modifier dansetat(Etat _etat) {
        require(etatActuel == _etat, "Action impossible dans cet etat");
        _;
    }

    // =============================================
    // FONCTIONS PRINCIPALES
    // =============================================

    /**
     * FONCTION 1 : Créer une mission et bloquer l'argent
     * Le client appelle cette fonction ET envoie des ETH en même temps
     * "payable" = cette fonction peut recevoir des ETH
     */
    function creerMission(address _freelance) external payable {
        // msg.value = montant d'ETH envoyé par le client
        require(msg.value > 0, "Vous devez envoyer des ETH");
        require(_freelance != address(0), "Adresse freelance invalide");
        require(_freelance != msg.sender, "Client et freelance differents");

        // On enregistre les infos
        client   = msg.sender;   // celui qui appelle = le client
        freelance = _freelance;
        montant  = msg.value;    // les ETH sont maintenant bloqués dans le contrat
        etatActuel = Etat.EnCours;

        emit MissionCreee(client, montant); // on notifie le frontend
        emit FreelanceSelectionne(freelance);
    }

    /**
     * FONCTION 2 : Le client valide le travail → le freelance est payé
     * Seulement le client peut appeler cette fonction
     * La mission doit être "EnCours"
     */
    function validerTravail()
        external
        seulementClient
        dansetat(Etat.EnCours)
    {
        etatActuel = Etat.Terminee;

        // transfer() envoie les ETH au freelance
        // Les ETH quittent le contrat et vont dans le wallet du freelance
        payable(freelance).transfer(montant);

        emit TravailValide(freelance, montant);
    }

    /**
     * FONCTION 3 : Annuler la mission → le client est remboursé
     * Seulement le client peut annuler
     */
    function annulerMission()
        external
        seulementClient
        dansetat(Etat.EnCours)
    {
        etatActuel = Etat.Annulee;

        // On rembourse le client
        payable(client).transfer(montant);

        emit MissionAnnulee(client, montant);
    }

    /**
     * FONCTION 4 : Consulter le solde du contrat (lecture seule)
     * "view" = ne modifie rien, gratuit à appeler
     */
    function getSolde() external view returns (uint256) {
        return address(this).balance;
    }

    /**
     * FONCTION 5 : Consulter toutes les infos de la mission
     */
    function getMissionInfo() external view returns (
        address _client,
        address _freelance,
        uint256 _montant,
        Etat    _etat
    ) {
        return (client, freelance, montant, etatActuel);
    }
}