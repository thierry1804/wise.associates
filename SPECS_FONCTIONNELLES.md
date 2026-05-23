# Wise Associates — Spécifications Fonctionnelles & Backlog Produit

**Version** : 1.0  
**Date** : Mai 2025  
**Statut** : Base de chiffrage — prototype validé  

---

## 1. Contexte & Vision Produit

### 1.1 Présentation

Wise Associates est un cabinet de conseil en management spécialisé dans les services financiers (Risk & Finance, Compliance, Data Management, Digital Transformation), basé à Paris avec une présence MEA (Casablanca).

Le projet couvre deux périmètres distincts :

- **Site vitrine** : présentation corporate, expertises, recrutement, contact
- **Espace client (portail)** : suivi de missions, facturation, incidents, messagerie, devis

### 1.2 Objectifs

| Objectif | Périmètre |
|---|---|
| Capter des leads qualifiés (grands comptes, institutions financières) | Site vitrine |
| Renforcer la crédibilité et le positionnement premium | Site vitrine |
| Attirer des profils de consultants seniors | Recrutement |
| Fidéliser les clients via un portail de suivi autonome | Espace client |
| Réduire les points de contact administratifs (facturation, incidents) | Espace client |

### 1.3 Utilisateurs cibles

**Site vitrine**
- Décideurs C-level et DRisk/DFinance d'institutions financières (banques, assureurs, régulateurs)
- Profils MEA (Maroc, Afrique subsaharienne, Golfe)
- Candidats seniors cherchant un cabinet de niche

**Espace client**
- Clients actifs (Directeurs, DAF, équipes Risk/Compliance) — profil type : Ahmed Benali, Directeur des Risques, Banque Centrale du Maroc
- Usage desktop-first, contexte professionnel, exigence de fiabilité

---

## 2. Périmètre — Site Vitrine

### 2.1 Navigation & Structure

#### US-NAV-01 — Navbar principale
**En tant que** visiteur, **je veux** une navigation claire et accessible **afin de** trouver rapidement l'information.

**Critères d'acceptation :**
- Logo cliquable → retour à l'accueil
- Menus déroulants sur "Nos expertises" (4 items avec icône + tagline) et "Recrutement" (3 items avec description)
- Apparition au survol (desktop), accordéon (mobile)
- CTA "Espace client" et "Nous contacter" toujours visibles
- Comportement au scroll : passage de transparent → blanc avec ombre
- Logo débordant sous la barre en état transparent
- Menu hamburger fonctionnel sur mobile
- Barre dorée en haut de page (état non-scrollé)

#### US-NAV-02 — Footer
**Critères d'acceptation :**
- 4 colonnes de liens : À propos, Nos expertises, Recrutement, Contact
- Informations de contact (email, téléphone, adresse)
- Icônes LinkedIn et Twitter
- Liens légaux (Politique de confidentialité, Mentions légales, CGU)
- Copyright dynamique (année courante)
- Logo Wise Associates visible sur fond sombre

---

### 2.2 Page d'accueil (/)

#### US-HOME-01 — Section Hero
**Critères d'acceptation :**
- Accroche principale + sous-titre positionnant
- CTA primaire "Nous contacter" et secondaire "Voir nos expertises"
- Arrière-plan visuel immersif (vidéo ou image de Paris/finance)
- Animation d'entrée fluide
- Adaptée mobile et desktop

#### US-HOME-02 — Section Nos Expertises
**Critères d'acceptation :**
- Présentation des 4 expertises sous forme de cartes/tuiles
- Chaque item : icône, titre, tagline, lien vers la page dédiée
- Animation au scroll (reveal progressif)

#### US-HOME-03 — Section À propos
**Critères d'acceptation :**
- Présentation du cabinet (histoire, valeurs, chiffres clés)
- Contenu éditorial structuré

#### US-HOME-04 — Section Publications
**Critères d'acceptation :**
- Liste d'articles / notes réglementaires
- Format : image + titre + date + catégorie + lien
- Minimum 3 publications affichées

#### US-HOME-05 — Section Recrutement (teaser)
**Critères d'acceptation :**
- Aperçu des offres actives (2 à 3)
- CTA vers la page recrutement complète

#### US-HOME-06 — Section Contact
**Critères d'acceptation :**
- Formulaire : nom, email, société, message, domaine d'intérêt
- Validation côté client
- Confirmation d'envoi (toast ou état de succès)
- En production : envoi réel (webhook ou SMTP)

---

### 2.3 Pages Expertises (/expertises/:slug)

**4 pages** : risks-finance, compliance, data-management, digital-transformation

#### US-EXP-01 — Page expertise
**Critères d'acceptation :**
- En-tête : titre, tagline, tags réglementaires clés
- Introduction éditoriale
- 4 services détaillés (titre + description)
- Liste des frameworks / réglementations couverts
- CTA de contact contextuel
- Breadcrumb ou lien retour
- Animations de révélation au scroll

---

### 2.4 Recrutement

#### US-REC-01 — Page recrutement (/recrutement)
**Critères d'acceptation :**
- Hero : accroche, localisation(s), valeurs RH
- Section "Notre culture" (4 points différenciants)
- Liste des offres filtrables par département (5 onglets : Toutes, Risk & Finance, Compliance, Data Management, Digital Transformation)
- Chaque offre : titre, niveau, localisation, type de contrat, résumé, lien vers détail
- CTA candidature spontanée
- Animations et transitions fluides

#### US-REC-02 — Page offre d'emploi (/recrutement/offres/:id)
**Critères d'acceptation :**
- 6 offres exemples (Senior CDI, Manager CDI, Junior CDI, Alternance, Stage — Paris et Casablanca)
- Détail : titre, badges (niveau, type, localisation, département), date de publication
- Sections : résumé, missions, profil recherché, compétences (pills)
- Formulaire de candidature en colonne droite (sticky) : CV, lettre, nom, email
- Offres connexes (même département) en bas de page
- Gestion du cas offre introuvable (404 / redirection)

#### US-REC-03 — Candidature spontanée (/recrutement/candidature)
**Critères d'acceptation :**
- Formulaire multi-sections : identité, contact, poste visé, lettre de motivation
- Sélecteurs : département souhaité, type de contrat, localisation
- Upload CV (simulation en prototype, réel en production)
- État de succès après envoi
- En production : envoi réel (email ou ATS)

---

## 3. Périmètre — Espace Client (Portail)

### 3.1 Authentification (hors prototype)

> Le prototype utilise un utilisateur fictif (Ahmed Benali). La production nécessite un système d'authentification complet.

#### US-AUTH-01 — Connexion
- Formulaire email / mot de passe
- Gestion des erreurs (identifiants incorrects, compte suspendu)
- Redirection post-connexion vers le tableau de bord

#### US-AUTH-02 — Gestion de session
- Session persistante (remember me)
- Déconnexion (bouton sidebar)
- Expiration automatique après inactivité

#### US-AUTH-03 — Réinitialisation mot de passe
- Formulaire email
- Lien temporaire par email
- Formulaire de nouveau mot de passe

---

### 3.2 Layout Portail

#### US-PORTAL-01 — Sidebar navigation
**Critères d'acceptation :**
- 6 sections : Tableau de bord, Mes missions, Facturation, Incidents & Escalades, Messagerie, Devis & Nouvelles missions
- Badges de notification : messages non lus, factures en attente
- Section active mise en évidence (gold)
- Informations utilisateur + déconnexion en bas
- Repliable sur mobile (drawer overlay)
- Logo Wise Associates en haut

#### US-PORTAL-02 — Topbar
**Critères d'acceptation :**
- Titre de la section active
- Bouton hamburger mobile
- Cloche de notifications
- Avatar utilisateur

#### US-PORTAL-03 — Système de toasts
**Critères d'acceptation :**
- Toast success (vert), error (rouge), info (bleu)
- Auto-dismiss à 3,5 secondes
- Fermeture manuelle (X)
- Empilement de plusieurs toasts

---

### 3.3 Tableau de bord

#### US-DASH-01 — Cartes KPI
**Critères d'acceptation :**
- 4 cartes cliquables : Missions actives, Factures en attente, Messages non lus, Prochaine échéance
- Clic redirige vers la section correspondante
- Valeurs dynamiques issues des données client

#### US-DASH-02 — Missions actives
**Critères d'acceptation :**
- Liste des missions en cours avec : référence, titre, consultant, barre de progression, statut
- Lien vers le détail de la mission

#### US-DASH-03 — Actions rapides
**Critères d'acceptation :**
- Boutons d'accès direct : Déclarer un incident, Nouveau devis, Messagerie

#### US-DASH-04 — Fil d'activité récente
**Critères d'acceptation :**
- 5 derniers événements (mission, facture, message, incident)
- Icône, texte, date

---

### 3.4 Mes Missions

#### US-MIS-01 — Liste des missions
**Critères d'acceptation :**
- Deux onglets : Actives / Archivées
- Table : référence, titre, domaine, consultant, statut, dates, budget, progression
- Skeleton loader (300ms)
- Badges de statut colorés (En cours, Terminée, Suspendue)

#### US-MIS-02 — Détail d'une mission (modal)
**Critères d'acceptation :**
- Toutes les informations de la mission
- Description complète
- Barre de progression
- Boutons : Télécharger le rapport (simulation), Modifier

#### US-MIS-03 — Modification d'une mission (modal)
**Critères d'acceptation :**
- Champs éditables : domaine, budget, date de fin, commentaire
- Validation et toast de confirmation

#### US-MIS-04 — Téléchargement rapport
**Critères d'acceptation :**
- Simulation avec toast "Téléchargement en cours"
- En production : lien vers fichier réel (PDF signé S3 ou équivalent)

---

### 3.5 Facturation

#### US-FAC-01 — Onglet Factures
**Critères d'acceptation :**
- Table : référence, mission associée, montant HT, date d'émission, échéance, statut
- Statuts : Payée (vert), En attente (orange), En retard (rouge)
- Téléchargement PDF (simulation)
- Bouton "Payer" sur les factures non-soldées

#### US-FAC-02 — Modal de paiement
**Critères d'acceptation :**
- Affichage du montant et de la référence
- Saisie IBAN et BIC avec validation de format
- Confirmation et toast de succès
- En production : intégration PSP (Stripe, GoCardless ou virement bancaire)

#### US-FAC-03 — Onglet Justificatifs
**Critères d'acceptation :**
- Liste : nom du document, date, type (Récapitulatif mensuel, Attestation)
- Téléchargement (simulation)

---

### 3.6 Incidents & Escalades

#### US-INC-01 — Déclaration d'incident
**Critères d'acceptation :**
- Formulaire : mission concernée (liste déroulante), type d'incident, description, niveau d'urgence (radio : Faible / Moyen / Élevé)
- Upload pièce jointe (simulation)
- Validation inline avec messages d'erreur
- Toast de confirmation, réinitialisation du formulaire

#### US-INC-02 — Suivi des dossiers
**Critères d'acceptation :**
- Liste des incidents : référence, mission, type, date, statut, urgence
- Statuts : Ouvert, En cours d'analyse, Résolu
- Indicateur de progression visuel (étapes)

#### US-INC-03 — Détail d'un incident (panneau latéral)
**Critères d'acceptation :**
- Clic sur un incident ouvre un panneau avec la timeline complète
- Timeline : date, action, intervenant
- Animation d'ouverture fluide

---

### 3.7 Messagerie

#### US-MSG-01 — Liste des conversations
**Critères d'acceptation :**
- Panneau gauche (w-72) : liste des conseillers avec avatar, nom, rôle, dernier message, horodatage, badge non-lu

#### US-MSG-02 — Thread de conversation
**Critères d'acceptation :**
- Bulles de chat : client à droite (navy), conseiller à gauche (gris)
- Horodatage par message
- Champ de saisie avec envoi (Enter ou bouton)
- Réponse simulée du conseiller (1,2s) — en production : WebSocket temps réel

#### US-MSG-03 — Paramètres notifications
**Critères d'acceptation :**
- Toggles : notification email, notification SMS

#### US-MSG-04 — Action "Appeler"
**Critères d'acceptation :**
- Bouton affichant le numéro du conseiller (simulation toast)
- En production : intégration click-to-call ou affichage numéro

---

### 3.8 Devis & Nouvelles Missions

#### US-DEV-01 — Simulateur de budget
**Critères d'acceptation :**
- Paramètres : domaine d'expertise (select), durée (4 boutons : 1/3/6/12 mois), niveau de séniorité (slider 4 niveaux)
- Calcul automatique sans clic (réactif à chaque changement de paramètre)
- Résultat : fourchette min–max HT, récapitulatif des paramètres
- CTA "Faire une demande" → redirection onglet Souscrire

#### US-DEV-02 — Comparatif d'offres
**Critères d'acceptation :**
- Table 3 colonnes : Essentiel, Stratégique (mis en avant), Premium
- Critères : profil, réunions/mois, reporting, support, tarif
- CTA "Choisir" → redirection Souscrire

#### US-DEV-03 — Formulaire de souscription (3 étapes)
**Critères d'acceptation :**
- Indicateur de progression (étapes 1/2/3)
- Étape 1 — Besoin : domaine, durée, budget indicatif, description (requis)
- Étape 2 — Coordonnées : société, SIRET, contact, email (requis)
- Étape 3 — Récapitulatif : relecture de toutes les données avant envoi
- Validation inline à chaque étape avec blocage si erreurs
- Boutons Retour / Continuer / Envoyer
- État de succès avec message de confirmation et bouton "Nouvelle demande"
- En production : envoi email + création de lead CRM

---

## 4. Backlog Priorisé (MoSCoW)

### Must Have (MVP)

| ID | Feature | Périmètre |
|---|---|---|
| US-NAV-01 | Navbar responsive avec dropdowns | Vitrine |
| US-HOME-01 | Hero immersif | Vitrine |
| US-HOME-02 | Section expertises | Vitrine |
| US-HOME-06 | Formulaire de contact fonctionnel | Vitrine |
| US-EXP-01 | 4 pages expertises | Vitrine |
| US-REC-01 | Page recrutement avec filtres | Vitrine |
| US-REC-02 | Page offre d'emploi | Vitrine |
| US-AUTH-01 | Authentification | Portail |
| US-AUTH-02 | Gestion de session | Portail |
| US-PORTAL-01 | Sidebar navigation | Portail |
| US-DASH-01 | KPI cards | Portail |
| US-MIS-01 | Liste missions | Portail |
| US-MIS-02 | Détail mission | Portail |
| US-FAC-01 | Table factures | Portail |
| US-MSG-01 | Liste conversations | Portail |
| US-MSG-02 | Thread de messages | Portail |
| US-INC-01 | Déclaration incident | Portail |

### Should Have

| ID | Feature | Périmètre |
|---|---|---|
| US-HOME-03 | Section À propos | Vitrine |
| US-HOME-04 | Section Publications | Vitrine |
| US-HOME-05 | Teaser recrutement | Vitrine |
| US-REC-03 | Candidature spontanée | Vitrine |
| US-AUTH-03 | Reset mot de passe | Portail |
| US-DASH-02 | Missions actives dashboard | Portail |
| US-DASH-04 | Fil d'activité | Portail |
| US-MIS-03 | Modification mission | Portail |
| US-FAC-02 | Modal paiement | Portail |
| US-FAC-03 | Justificatifs | Portail |
| US-INC-02 | Suivi dossiers | Portail |
| US-INC-03 | Timeline incident | Portail |
| US-DEV-01 | Simulateur budget | Portail |
| US-DEV-03 | Formulaire souscription | Portail |
| US-PORTAL-03 | Système de toasts | Portail |

### Could Have

| ID | Feature | Périmètre |
|---|---|---|
| US-DEV-02 | Comparatif offres | Portail |
| US-MSG-03 | Paramètres notifications | Portail |
| US-MSG-04 | Action Appeler | Portail |
| US-MIS-04 | Téléchargement rapports réels | Portail |
| — | Messagerie temps réel (WebSocket) | Portail |
| — | Notifications push | Portail |

### Won't Have (hors scope V1)

- Application mobile native
- Espace conseiller (back-office Wise)
- Intégration ERP / ATS
- Module de signature électronique
- Multi-tenancy avancé (plusieurs clients sur une instance)

---

## 5. Exigences Non Fonctionnelles

### 5.1 Performance
- First Contentful Paint < 1,5s (LCP < 2,5s) sur connexion 4G
- Score Lighthouse > 85 (Performance, Accessibilité, SEO)
- Lazy loading des images et des sections hors viewport

### 5.2 Accessibilité
- Conformité WCAG 2.1 niveau AA
- Navigation clavier complète (focus visible, ordre logique)
- Contrastes suffisants (ratio ≥ 4,5:1 pour le texte)
- Attributs ARIA sur les composants interactifs (modaux, dropdowns)

### 5.3 Responsive
- Breakpoints : mobile (< 768px), tablette (768–1024px), desktop (> 1024px)
- Site vitrine : expérience mobile soignée (hero, navigation, formulaires)
- Portail : desktop-first, tablette supportée, mobile basique

### 5.4 Sécurité (production)
- Authentification : JWT avec refresh token (ou session côté serveur)
- HTTPS obligatoire
- Protection CSRF sur les formulaires
- Rate limiting sur les endpoints d'authentification
- Données sensibles non exposées en frontend (IBAN, SIRET)

### 5.5 Internationalisation
- Langue principale : Français
- Préparation à l'internationalisation EN/AR (architecture i18n, pas d'implémentation V1)

### 5.6 SEO (site vitrine)
- Balises meta title/description par page
- Données structurées (Schema.org : Organization, JobPosting)
- Sitemap XML
- URLs canoniques propres

---

## 6. État du Prototype vs Production

| Fonctionnalité | Prototype | Production nécessite |
|---|---|---|
| Authentification | Aucune (utilisateur fictif) | Auth complète (JWT / OAuth) |
| Formulaire de contact | Simulation toast | Envoi SMTP ou webhook |
| Upload CV / PJ | Simulation (toast) | Stockage fichier (S3 ou équivalent) |
| Candidature spontanée | Envoi simulé | ATS ou email réel |
| Messagerie | Réponse simulée (setTimeout) | WebSocket ou polling |
| Paiement factures | Modal fictif | Intégration PSP |
| Téléchargement PDF | Toast simulé | Génération PDF + stockage |
| Données portail | Fichier statique TypeScript | API REST + base de données |
| Notifications push | Absent | Service de push (Firebase, etc.) |
| Multitenancy | 1 utilisateur fictif | Gestion de comptes multi-clients |
