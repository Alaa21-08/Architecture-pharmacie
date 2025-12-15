# Rapport de Projet: Système de Gestion de Pharmacie en Ligne

## 1. Description du Projet
Le projet **PharmaConnect** est une plateforme complète de gestion de pharmacie en ligne "Click & Collect" et livraison. Il permet aux clients de commander des produits pharmaceutiques, de suivre leurs commandes et de bénéficier d'un service de livraison suivi en temps réel.

L'architecture repose sur des **microservices** indépendants communiquant entre eux, assurant scalabilité, résilience et maintenabilité.

## 2. Architecture Technique

### 2.1 Services Backend (Spring Boot)
Le backend est divisé en trois microservices distincts :

1.  **Produit-Service (Port 8081)**
    *   **Technologie**: Spring Boot, Spring Data REST, Spring Data JPA.
    *   **Rôle**: Gestion du catalogue produits, catégories, stocks et prix.
    *   **Base de données**: `pharmacy_products` (MySQL).
    *   **API**: Expose des endpoints RESTful pour le frontend et les autres services.

2.  **Commande-Service (Port 8082)**
    *   **Technologie**: Spring Boot, Spring Cloud OpenFeign, Spring Data JPA.
    *   **Rôle**: Gestion du cycle de vie des commandes (création, paiement, validation).
    *   **Communication**: Utilise **FeignClient** pour communiquer avec `Produit-Service` afin de vérifier la disponibilité des stocks et récupérer les prix actuels.
    *   **Base de données**: `pharmacy_orders` (MySQL).

3.  **Livraison-Service (Port 8083)**
    *   **Technologie**: Spring Boot, Spring WebFlux (WebClient), Spring Data JPA.
    *   **Rôle**: Gestion des livraisons, assignation des coursiers et suivi GPS.
    *   **Communication**: Utilise **WebClient** pour interagir avec une API externe de géolocalisation (OpenStreetMap/Nominatim) pour convertir les adresses en coordonnées GPS.
    *   **Base de données**: `pharmacy_deliveries` (MySQL).

### 2.2 Frontend (React)
L'interface utilisateur est développée avec **React 18** et **Vite**.
*   **Design**: Interface moderne, responsive et animée (CSS Custom Properties, Glassmorphism).
*   **Routing**: React Router v6.
*   **Cartographie**: Intégration de **Leaflet** pour la visualisation des livraisons sur carte.
*   **UX**: Panier dynamique, filtres de recherche instantanés, animations de transition.

### 2.3 Base de Données (MySQL)
Chaque microservice possède sa propre base de données pour garantir l'indépendance des données (Pattern Database-per-Service).
*   Relations complexes gérées au niveau entité (OneToMany, ManyToOne).
*   Indexation optimisée pour les recherches.

## 3. Fonctionnalités Clés

### 3.1 Catalogue Produit
*   Affichage des produits avec images, prix et descriptions.
*   Filtrage par catégories (Douleur, Rhume, Vitamines, etc.).
*   Indicateur de stock en temps réel.
*   Mention "Ordonnance requise" pour les médicaments réglementés.

### 3.2 Gestion du Panier et Commandes
*   Ajout/Suppression d'articles, modification des quantités.
*   Calcul automatique du total.
*   Formulaire de commande avec validation des données.
*   Historique des commandes avec statuts (En attente, Confirmée, Livrée).

### 3.3 Suivi de Livraison
*   Génération automatique d'un numéro de suivi (ex: PH2024...).
*   Visualisation de la position du colis sur une carte interactive.
*   Timeline détaillée des étapes de livraison (Préparation, Expédition, En cours, Livré).

## 4. Guide de Démarrage

### Prérequis
*   Java JDK 17+
*   Node.js 18+
*   MySQL Server 8.0+
*   Maven

### Installation

1.  **Base de Données**
    Exécuter les scripts SQL fournis dans `/database` :
    *   `schema.sql` : Création des tables.
    *   `sample_data.sql` : Insertion des données de test.

2.  **Démarrage des Microservices**
    Dans chaque dossier (`produit-service`, `commande-service`, `livraison-service`) :
    ```bash
    mvn spring-boot:run
    ```

3.  **Démarrage du Frontend**
    ```bash
    cd frontend
    npm install
    npm run dev
    ```
    L'application sera accessible sur `http://localhost:3000`.

## 5. Captures d'écran et Démonstration
*(Vous pouvez insérer ici des captures d'écran de l'interface React : Page d'accueil, Panier, Carte de suivi)*

---
**Développé par [Votre Nom] - Projet PFA/Stage**
