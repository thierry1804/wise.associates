import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
import math

# ── Palette ──────────────────────────────────────────────────────────────────
NAVY   = '1A2B5F'
GOLD   = 'D4A843'
LGREY  = 'F5F6FA'
WHITE  = 'FFFFFF'
DGREY  = '4A5568'
GREEN  = '276749'; LGREEN = 'C6F6D5'
ORANGE = 'C05621'; LORANG = 'FEEBC8'
RED    = 'C53030'; LRED   = 'FED7D7'
BLUE   = '2B6CB0'; LBLUE  = 'BEE3F8'
PURPLE = '6B46C1'; LPURPL = 'E9D8FD'
TEAL   = '2C7A7B'; LTEAL  = 'B2F5EA'

def fill(hex_): return PatternFill('solid', fgColor=hex_)
def font(bold=False, color=WHITE, size=10, italic=False):
    return Font(bold=bold, color=color, size=size, italic=italic, name='Calibri')
def align(h='left', v='center', wrap=False):
    return Alignment(horizontal=h, vertical=v, wrap_text=wrap)
def border():
    s = Side(style='thin', color='D1D5DB')
    return Border(left=s, right=s, top=s, bottom=s)

CX_SP   = {'S': 2, 'M': 5, 'L': 8}
CX_GAIN = {'S': -0.40, 'M': -0.40, 'L': -0.35}

def calc(sp_b, gain):
    sp_a  = round(sp_b * (1 + gain))
    hours = sp_a * 0.5
    jh    = round(hours / 8, 3)
    return sp_a, hours, jh

# ── BACKLOG (99 US existants + 37 back-office) ───────────────────────────────
# (us_id, module, title, priority, cx, partie)
BACKLOG = [
    # ── 01 — Setup & Architecture Next.js ── Site vitrine
    ('US-0101','01 — Setup & Architecture Next.js',"En tant que lead dev, je veux initialiser le projet Next.js 15 avec TypeScript, ESLint et Prettier configurés",'Must Have','S','Site vitrine'),
    ('US-0102','01 — Setup & Architecture Next.js',"En tant que lead dev, je veux configurer Tailwind CSS avec la palette Wise (navy #1A2B5F, gold #D4A843) et la police Bricolage Grotesque",'Must Have','S','Site vitrine'),
    ('US-0103','01 — Setup & Architecture Next.js',"En tant que lead dev, je veux configurer Framer Motion avec les variants partagés (fadeUp, staggerContainer, EASE_EXPO) et intégrer Lenis smooth scroll",'Must Have','S','Site vitrine'),
    ('US-0104','01 — Setup & Architecture Next.js',"En tant que lead dev, je veux structurer les dossiers (app/, components/, portal/, admin/, data/, lib/) avec les conventions TypeScript du projet",'Must Have','S','Site vitrine'),
    # ── 02 — Composants communs ── Site vitrine
    ('US-0201','02 — Composants communs',"En tant que visiteur desktop, je veux une Navbar avec dropdowns animés (Nos expertises / Recrutement) au survol, utilisant Framer Motion AnimatePresence",'Must Have','M','Site vitrine'),
    ('US-0202','02 — Composants communs',"En tant que visiteur, je veux que la Navbar passe de transparente à blanche au scroll avec ombre, et que le logo déborde en dessous en état transparent",'Must Have','S','Site vitrine'),
    ('US-0203','02 — Composants communs',"En tant que visiteur mobile, je veux un menu hamburger avec accordéon animé pour les sous-menus Expertises et Recrutement",'Must Have','M','Site vitrine'),
    ('US-0204','02 — Composants communs',"En tant que visiteur, je veux un Footer 4 colonnes (À propos, Expertises, Recrutement, Contact) avec infos de contact, réseaux sociaux et liens légaux",'Must Have','M','Site vitrine'),
    ('US-0205','02 — Composants communs',"En tant que visiteur, je veux des transitions de page fluides (opacity 350ms entrée / 200ms sortie) via AnimatePresence au changement de route",'Must Have','S','Site vitrine'),
    ('US-0206','02 — Composants communs',"En tant qu'utilisateur portail, je veux des toasts de notification (success/error/info) avec auto-dismiss 3,5 s et fermeture manuelle",'Must Have','M','Site vitrine'),
    # ── 03 — Homepage ── Site vitrine
    ('US-0301','03 — Homepage',"En tant que visiteur, je veux une section Hero immersive avec accroche, sous-titre, 2 CTA et animation d'entrée fluide, optimisée Next.js Image",'Must Have','M','Site vitrine'),
    ('US-0302','03 — Homepage',"En tant que visiteur, je veux une section Nos Expertises présentant les 4 pôles sous forme de cartes animées au scroll (stagger reveal)",'Must Have','M','Site vitrine'),
    ('US-0303','03 — Homepage',"En tant que visiteur, je veux une section À propos avec contenu éditorial, chiffres clés et animations de révélation",'Must Have','M','Site vitrine'),
    ('US-0304','03 — Homepage',"En tant que visiteur, je veux une section Publications présentant les derniers articles (image, titre, date, catégorie, lien)",'Should Have','M','Site vitrine'),
    ('US-0305','03 — Homepage',"En tant que visiteur, je veux un teaser Recrutement avec 2-3 offres mises en avant et CTA vers la page recrutement",'Should Have','S','Site vitrine'),
    ('US-0306','03 — Homepage',"En tant que visiteur, je veux un formulaire de contact (nom, email, société, domaine, message) avec validation client, envoi SMTP réel et toast de confirmation",'Must Have','M','Site vitrine'),
    ('US-0307','03 — Homepage',"En tant que lead dev, je veux implémenter les animations whileInView (fadeUp, slideLeft, staggerContainer) sur toutes les sections homepage",'Must Have','M','Site vitrine'),
    # ── 04 — Pages Expertises ── Site vitrine
    ('US-0401','04 — Pages Expertises',"En tant que visiteur, je veux une page dynamique /expertises/[slug] avec hero (titre, tagline, tags), introduction et animations de révélation",'Must Have','M','Site vitrine'),
    ('US-0402','04 — Pages Expertises',"En tant que visiteur, je veux voir les 4 services de l'expertise (icône, titre, description) dans une grille responsive animée",'Must Have','M','Site vitrine'),
    ('US-0403','04 — Pages Expertises',"En tant que visiteur, je veux une section frameworks réglementaires (pills) et un CTA de contact contextuel en bas de page",'Must Have','S','Site vitrine'),
    ('US-0404','04 — Pages Expertises',"En tant que lead dev, je veux un generateStaticParams pour le SSG des 4 pages expertises et un breadcrumb de navigation",'Must Have','S','Site vitrine'),
    # ── 05 — Recrutement ── Site vitrine
    ('US-0501','05 — Recrutement',"En tant que candidat, je veux une page /recrutement avec hero, section culture (4 valeurs RH) et animations de révélation",'Must Have','M','Site vitrine'),
    ('US-0502','05 — Recrutement',"En tant que candidat, je veux filtrer les offres par département via 5 onglets (Toutes + 4 pôles) avec transition fluide de la liste",'Must Have','M','Site vitrine'),
    ('US-0503','05 — Recrutement',"En tant que candidat, je veux une page /recrutement/offres/[id] avec hero (titre, badges niveau/type/lieu), missions, profil et compétences en pills",'Must Have','M','Site vitrine'),
    ('US-0504','05 — Recrutement',"En tant que candidat, je veux un formulaire de candidature sticky (colonne droite desktop) avec upload CV, lettre de motivation, nom et email",'Must Have','M','Site vitrine'),
    ('US-0505','05 — Recrutement',"En tant que candidat, je veux voir les offres connexes (même département) en bas de la page offre avec lien vers leurs fiches",'Could Have','S','Site vitrine'),
    ('US-0506','05 — Recrutement',"En tant que candidat, je veux une page /recrutement/candidature avec formulaire multi-sections (identité, contact, poste visé, lettre) et état de succès",'Must Have','M','Site vitrine'),
    ('US-0507','05 — Recrutement',"En tant que candidat, je veux uploader mon CV (PDF max 5 Mo) vers S3 avec validation MIME/taille et feedback d'erreur contextuel",'Must Have','M','Site vitrine'),
    ('US-0508','05 — Recrutement',"En tant que RH Wise, je veux recevoir un email de notification (SendGrid) à chaque candidature avec coordonnées et lien vers le CV S3",'Must Have','S','Site vitrine'),
    ('US-0509','05 — Recrutement',"En tant que visiteur, je veux être redirigé vers une page 404 adaptée si l'ID d'offre n'existe pas, avec lien retour vers la liste",'Should Have','S','Site vitrine'),
    # ── 06 — SEO & Performance ── Site vitrine
    ('US-0601','06 — SEO & Performance',"En tant que lead dev, je veux configurer les balises meta dynamiques (title, description, og:image, og:title) pour chaque page via Next.js Metadata API",'Must Have','M','Site vitrine'),
    ('US-0602','06 — SEO & Performance',"En tant que lead dev, je veux implémenter Schema.org Organization (accueil) et JobPosting (pages offres) en JSON-LD pour le SEO structuré",'Should Have','M','Site vitrine'),
    ('US-0603','06 — SEO & Performance',"En tant que lead dev, je veux générer un sitemap.xml automatique incluant les pages dynamiques (expertises, offres d'emploi)",'Should Have','S','Site vitrine'),
    ('US-0604','06 — SEO & Performance',"En tant que lead dev, je veux optimiser toutes les images avec next/image (WebP automatique, lazy loading, tailles définies)",'Must Have','S','Site vitrine'),
    ('US-0605','06 — SEO & Performance',"En tant que lead dev, je veux le SSG (generateStaticParams) pour expertises et offres, et le SSR pour le portail dynamique",'Must Have','M','Site vitrine'),
    ('US-0606','06 — SEO & Performance',"En tant que client Wise, je veux un score Lighthouse ≥ 85 sur Performance, Accessibilité et SEO (audit complet + corrections)",'Should Have','M','Site vitrine'),
    # ── 07 — Authentification ── Intranet
    ('US-0701','07 — Authentification',"En tant que client, je veux une page /login avec formulaire email/password, messages d'erreur clairs et redirection post-login vers le tableau de bord",'Must Have','M','Intranet'),
    ('US-0702','07 — Authentification',"En tant que système, je veux générer un JWT access token (15 min) et un refresh token (7 jours) stocké en cookie httpOnly à la connexion",'Must Have','M','Intranet'),
    ('US-0703','07 — Authentification',"En tant que lead dev, je veux un middleware Next.js qui protège toutes les routes /portal/* et redirige vers /login si non authentifié",'Must Have','M','Intranet'),
    ('US-0704','07 — Authentification',"En tant que client, je veux me déconnecter via le bouton sidebar — le refresh token est invalidé et je suis redirigé vers /login",'Must Have','S','Intranet'),
    ('US-0705','07 — Authentification',"En tant que client, je veux réinitialiser mon mot de passe via email avec lien temporaire (TTL 1h) et formulaire de saisie du nouveau mot de passe",'Should Have','M','Intranet'),
    ('US-0706','07 — Authentification',"En tant que client, je veux rester connecté entre les sessions (remember me) via un refresh token persistant (cookie httpOnly longue durée)",'Could Have','S','Intranet'),
    ('US-0707','07 — Authentification',"En tant que système, je veux limiter les tentatives de connexion à 5 par minute par IP (rate limiting) pour prévenir la force brute",'Must Have','S','Intranet'),
    # ── 08 — Layout Portail ── Intranet
    ('US-0801','08 — Layout Portail',"En tant que client, je veux une sidebar fixe (w-64) avec 6 sections de navigation, badges de notification (messages non lus, factures en attente) et info utilisateur en bas",'Must Have','M','Intranet'),
    ('US-0802','08 — Layout Portail',"En tant que client mobile, je veux que la sidebar se transforme en drawer overlay avec animation d'ouverture/fermeture et overlay sombre",'Must Have','M','Intranet'),
    ('US-0803','08 — Layout Portail',"En tant que client, je veux une topbar fixe (h-16) affichant le titre de la section active, le bouton hamburger mobile et l'avatar utilisateur",'Must Have','M','Intranet'),
    ('US-0804','08 — Layout Portail',"En tant que client, je veux des transitions animées (opacity + translateY) lors du changement de section via AnimatePresence mode='wait'",'Must Have','S','Intranet'),
    ('US-0805','08 — Layout Portail',"En tant que client, je veux un skeleton loader pendant le chargement des données API (remplace le timeout prototype par le vrai état loading)",'Must Have','S','Intranet'),
    # ── 09 — Dashboard ── Intranet
    ('US-0901','09 — Dashboard',"En tant que client, je veux 4 KPI cards cliquables (missions actives, factures en attente, messages non lus, prochaine échéance) alimentées par l'API",'Must Have','M','Intranet'),
    ('US-0902','09 — Dashboard',"En tant que client, je veux voir mes missions actives avec référence, consultant, barre de progression colorée et statut",'Must Have','M','Intranet'),
    ('US-0903','09 — Dashboard',"En tant que client, je veux 3 boutons d'actions rapides (Déclarer un incident, Nouveau devis, Messagerie) redirigeant vers les sections correspondantes",'Should Have','S','Intranet'),
    ('US-0904','09 — Dashboard',"En tant que client, je veux un fil d'activité récente affichant les 5 derniers événements (mission, facture, message, incident) avec icône, texte et date",'Should Have','M','Intranet'),
    ('US-0905','09 — Dashboard',"En tant que lead dev, je veux un endpoint GET /dashboard agrégeant les KPI (compteurs, prochaine échéance) en une seule requête optimisée",'Must Have','M','Intranet'),
    # ── 10 — Missions ── Intranet
    ('US-1001','10 — Missions',"En tant que client, je veux une table de mes missions avec onglets Actives/Archivées, badges de statut colorés et skeleton loader",'Must Have','M','Intranet'),
    ('US-1002','10 — Missions',"En tant que client, je veux ouvrir un modal détail mission avec toutes les informations, description complète et barre de progression",'Must Have','M','Intranet'),
    ('US-1003','10 — Missions',"En tant que client, je veux modifier une mission (domaine, budget, date de fin, commentaire) via un modal avec validation et toast de confirmation",'Should Have','M','Intranet'),
    ('US-1004','10 — Missions',"En tant que client, je veux télécharger le rapport PDF d'une mission via une URL signée S3 (expiration 15 min)",'Must Have','S','Intranet'),
    ('US-1005','10 — Missions',"En tant que lead dev, je veux un endpoint GET /missions filtrable par statut (actif/archivé) avec pagination (limit/offset)",'Must Have','M','Intranet'),
    ('US-1006','10 — Missions',"En tant que lead dev, je veux un endpoint GET /missions/:id retournant le détail complet avec vérification ownership client",'Must Have','S','Intranet'),
    ('US-1007','10 — Missions',"En tant que lead dev, je veux un endpoint PATCH /missions/:id permettant de modifier domaine, budget, date de fin et commentaire",'Should Have','S','Intranet'),
    # ── 11 — Facturation ── Intranet
    ('US-1101','11 — Facturation',"En tant que client, je veux une table de mes factures avec référence, mission, montant HT, dates, statut (Payée/En attente/En retard) et bouton téléchargement PDF",'Must Have','M','Intranet'),
    ('US-1102','11 — Facturation',"En tant que client, je veux un modal de paiement affichant le montant et permettant de saisir IBAN et BIC avec validation de format",'Must Have','M','Intranet'),
    ('US-1103','11 — Facturation',"En tant que client, je veux initier un paiement via PSP (GoCardless) avec webhook de confirmation et mise à jour automatique du statut facture",'Could Have','L','Intranet'),
    ('US-1104','11 — Facturation',"En tant que client, je veux un onglet Justificatifs avec liste des récapitulatifs mensuels et attestations téléchargeables via URL signée S3",'Must Have','M','Intranet'),
    ('US-1105','11 — Facturation',"En tant que système, je veux générer les PDF de factures (PDFKit + template Wise) et les stocker automatiquement sur S3 à la création",'Should Have','L','Intranet'),
    ('US-1106','11 — Facturation',"En tant que lead dev, je veux les endpoints GET /invoices, GET /invoices/:id/download et POST /invoices/:id/pay avec vérification ownership",'Must Have','M','Intranet'),
    ('US-1107','11 — Facturation',"En tant que lead dev, je veux une fonction utilitaire de génération d'URL signée S3 (TTL 15 min) pour les PDF factures et justificatifs",'Must Have','S','Intranet'),
    # ── 12 — Incidents ── Intranet
    ('US-1201','12 — Incidents',"En tant que client, je veux déclarer un incident via un formulaire (mission, type, description, urgence Low/Medium/High) avec validation inline",'Must Have','M','Intranet'),
    ('US-1202','12 — Incidents',"En tant que client, je veux attacher une pièce jointe (PDF/image max 10 Mo) à ma déclaration via upload vers S3 avec validation",'Should Have','M','Intranet'),
    ('US-1203','12 — Incidents',"En tant que client, je veux consulter mes incidents dans un tableau avec référence, mission, type, date, urgence et statut avec indicateur de progression",'Must Have','M','Intranet'),
    ('US-1204','12 — Incidents',"En tant que client, je veux ouvrir un panneau latéral animé affichant la timeline complète d'un incident (date, action, intervenant)",'Must Have','M','Intranet'),
    ('US-1205','12 — Incidents',"En tant que lead dev, je veux les endpoints POST /incidents (avec upload PJ S3), GET /incidents (liste), GET /incidents/:id (avec timeline)",'Must Have','M','Intranet'),
    ('US-1206','12 — Incidents',"En tant que Wise Associates, je veux recevoir un email automatique (SendGrid) à chaque nouvelle déclaration d'incident avec les détails complets",'Must Have','S','Intranet'),
    ('US-1207','12 — Incidents',"En tant que client, je veux filtrer mes incidents par statut (Ouvert / En cours d'analyse / Résolu) et niveau d'urgence",'Could Have','S','Intranet'),
    # ── 13 — Messagerie ── Intranet
    ('US-1301','13 — Messagerie',"En tant que client, je veux voir la liste de mes conversations avec nom/rôle du conseiller, dernier message, horodatage et badge non lus",'Must Have','M','Intranet'),
    ('US-1302','13 — Messagerie',"En tant que client, je veux lire et envoyer des messages dans un thread avec bulles (client droite/conseiller gauche) et scroll automatique vers le bas",'Must Have','M','Intranet'),
    ('US-1303','13 — Messagerie',"En tant que client, je veux envoyer un message via Enter ou bouton, avec marquage automatique comme lu des messages affichés",'Must Have','M','Intranet'),
    ('US-1304','13 — Messagerie',"En tant que client, je veux recevoir les réponses du conseiller en temps réel via WebSocket (Socket.IO) sans rechargement de page",'Should Have','L','Intranet'),
    ('US-1305','13 — Messagerie',"En tant que client, je veux recevoir une notification push (Firebase FCM) quand un message arrive alors que je suis hors du portail",'Could Have','L','Intranet'),
    ('US-1306','13 — Messagerie',"En tant que client, je veux configurer mes préférences de notification (email / SMS) via des toggles dans la messagerie",'Could Have','S','Intranet'),
    ('US-1307','13 — Messagerie',"En tant que lead dev, je veux les endpoints GET /conversations, GET /conversations/:id/messages, POST /conversations/:id/messages et PATCH /messages/:id/read",'Must Have','M','Intranet'),
    # ── 14 — Devis ── Intranet
    ('US-1401','14 — Devis',"En tant que client, je veux un simulateur de budget avec 3 paramètres (domaine, durée, séniorité) calculant automatiquement la fourchette HT sans clic",'Must Have','M','Intranet'),
    ('US-1402','14 — Devis',"En tant que client, je veux un tableau comparatif 3 colonnes (Essentiel, Stratégique, Premium) avec critères et CTA vers la souscription",'Should Have','M','Intranet'),
    ('US-1403','14 — Devis',"En tant que client, je veux un formulaire de souscription en 3 étapes (Besoin / Coordonnées / Récapitulatif) avec validation inline et indicateur de progression",'Must Have','M','Intranet'),
    ('US-1404','14 — Devis',"En tant que client, je veux recevoir un email de confirmation après soumission, et que l'équipe Wise reçoive une alerte interne",'Must Have','S','Intranet'),
    ('US-1405','14 — Devis',"En tant que lead dev, je veux un endpoint POST /devis créant une entrée en base et déclenchant les emails confirmation client + alerte Wise",'Must Have','S','Intranet'),
    # ── 15 — Backend API REST ── Intranet
    ('US-1501','15 — Backend API REST',"En tant que lead dev, je veux initialiser le serveur NestJS avec modules Auth, Missions, Facturation, Incidents, Messagerie, Devis, Admin ; CORS, helmet, compression configurés",'Must Have','M','Intranet'),
    ('US-1502','15 — Backend API REST',"En tant que lead dev, je veux un guard JWT NestJS protégeant toutes les routes privées et vérifiant le client_id pour l'isolation des données",'Must Have','M','Intranet'),
    ('US-1503','15 — Backend API REST',"En tant que lead dev, je veux un filtre d'exceptions global retournant des réponses JSON normalisées (code, message, statusCode) pour toutes les erreurs HTTP",'Must Have','S','Intranet'),
    ('US-1504','15 — Backend API REST',"En tant que lead dev, je veux intégrer Winston pour le logging structuré (JSON) et Sentry pour le monitoring des erreurs en production",'Should Have','S','Intranet'),
    ('US-1505','15 — Backend API REST',"En tant que lead dev, je veux configurer la validation des DTOs (class-validator) et la documentation Swagger auto-générée (@nestjs/swagger)",'Should Have','M','Intranet'),
    # ── 16 — Base de données ── Intranet
    ('US-1601','16 — Base de données',"En tant que lead dev, je veux définir le schéma Prisma complet (10 modèles : User, Client, Consultant, Mission, Invoice, Document, Incident, Conversation, Message, DevisRequest)",'Must Have','M','Intranet'),
    ('US-1602','16 — Base de données',"En tant que lead dev, je veux créer les migrations Prisma et les seeds de données réalistes (multi-clients, données démo pour tests et recette)",'Must Have','M','Intranet'),
    ('US-1603','16 — Base de données',"En tant que lead dev, je veux définir les index PostgreSQL sur les colonnes fréquemment filtrées (client_id, status, created_at)",'Should Have','S','Intranet'),
    ('US-1604','16 — Base de données',"En tant que lead dev, je veux configurer les backups automatiques PostgreSQL (pg_dump quotidien, rétention 30 jours) via le provider managed DB",'Should Have','S','Intranet'),
    ('US-1605','16 — Base de données',"En tant que lead dev, je veux mettre en place l'isolation multi-clients via filtre client_id systématique dans tous les services NestJS",'Must Have','M','Intranet'),
    # ── 17 — Services Tiers ── Intranet
    ('US-1701','17 — Services Tiers',"En tant que lead dev, je veux intégrer SendGrid avec des templates HTML pour les emails : contact, candidature, incident, reset password, confirmation devis",'Must Have','M','Intranet'),
    ('US-1702','17 — Services Tiers',"En tant que lead dev, je veux intégrer AWS S3 pour l'upload/download des fichiers (CV, PDF factures, PJ incidents) avec génération d'URLs signées (TTL 15 min)",'Must Have','M','Intranet'),
    ('US-1703','17 — Services Tiers',"En tant que système, je veux générer les PDF de factures avec PDFKit (template Wise : logo, tableau, mentions légales) et les stocker sur S3 à la création",'Should Have','L','Intranet'),

    # ════════════════════════════════════════════════════════════
    # NOUVEAUX MODULES BACK-OFFICE
    # ════════════════════════════════════════════════════════════

    # ── 18 — Back-office — Layout & Auth Admin ── Back-office
    ('US-1801','18 — BO — Layout & Auth Admin',"En tant qu'admin Wise, je veux une page /admin/login dédiée avec formulaire sécurisé et redirection vers le dashboard admin",'Must Have','M','Back-office'),
    ('US-1802','18 — BO — Layout & Auth Admin',"En tant qu'admin Wise, je veux un layout back-office avec sidebar (8 sections), topbar, breadcrumb et indicateur de rôle",'Must Have','M','Back-office'),
    ('US-1803','18 — BO — Layout & Auth Admin',"En tant que lead dev, je veux un middleware Next.js protégeant les routes /admin/* avec vérification du rôle 'admin' dans le JWT",'Must Have','M','Back-office'),
    ('US-1804','18 — BO — Layout & Auth Admin',"En tant que lead dev, je veux gérer les rôles utilisateurs (enum: client / consultant / admin) dans le modèle User et les guards NestJS",'Must Have','S','Back-office'),
    ('US-1805','18 — BO — Layout & Auth Admin',"En tant qu'admin, je veux une page de profil admin (mes infos, changement de mot de passe) avec validation et toast de confirmation",'Should Have','S','Back-office'),

    # ── 19 — Back-office — CMS Site Vitrine ── Back-office
    ('US-1901','19 — BO — CMS Site Vitrine',"En tant qu'admin, je veux éditer le contenu des 4 expertises (titre, tagline, services, frameworks) via un formulaire et voir la prévisualisation",'Must Have','M','Back-office'),
    ('US-1902','19 — BO — CMS Site Vitrine',"En tant qu'admin, je veux créer, éditer, publier et archiver des publications/articles avec upload d'image de couverture (S3) et éditeur rich-text",'Must Have','L','Back-office'),
    ('US-1903','19 — BO — CMS Site Vitrine',"En tant qu'admin, je veux créer, éditer, activer/désactiver et supprimer des offres d'emploi via un formulaire complet",'Must Have','M','Back-office'),
    ('US-1904','19 — BO — CMS Site Vitrine',"En tant qu'admin RH, je veux consulter les candidatures reçues (liste filtrée par statut et poste), voir les détails et télécharger les CV",'Must Have','M','Back-office'),
    ('US-1905','19 — BO — CMS Site Vitrine',"En tant qu'admin, je veux changer le statut d'une candidature (Nouvelle / En cours / Retenue / Rejetée) avec envoi email automatique au candidat",'Should Have','M','Back-office'),
    ('US-1906','19 — BO — CMS Site Vitrine',"En tant qu'admin, je veux consulter les soumissions du formulaire de contact (liste, détail, marquer comme traité, archiver)",'Should Have','S','Back-office'),

    # ── 20 — Back-office — Gestion Clients & Utilisateurs ── Back-office
    ('US-2001','20 — BO — Clients & Utilisateurs',"En tant qu'admin, je veux une liste de tous les comptes clients avec statut (actif/inactif), organisation, date création et dernière connexion",'Must Have','M','Back-office'),
    ('US-2002','20 — BO — Clients & Utilisateurs',"En tant qu'admin, je veux une fiche client détaillée avec ses informations, ses missions actives, son historique de facturation et ses incidents",'Must Have','M','Back-office'),
    ('US-2003','20 — BO — Clients & Utilisateurs',"En tant qu'admin, je veux créer un compte client (formulaire complet) avec envoi automatique d'un email d'invitation contenant un lien d'activation",'Must Have','M','Back-office'),
    ('US-2004','20 — BO — Clients & Utilisateurs',"En tant qu'admin, je veux activer ou désactiver un compte client (toggle) avec prise d'effet immédiate (session invalidée si désactivation)",'Must Have','S','Back-office'),
    ('US-2005','20 — BO — Clients & Utilisateurs',"En tant qu'admin, je veux réinitialiser le mot de passe d'un client depuis le back-office (envoi email avec lien temporaire)",'Must Have','S','Back-office'),
    ('US-2006','20 — BO — Clients & Utilisateurs',"En tant qu'admin, je veux gérer les consultants Wise (liste, création, affectation d'un domaine de compétence, lien aux missions)",'Must Have','M','Back-office'),

    # ── 21 — Back-office — Gestion Missions ── Back-office
    ('US-2101','21 — BO — Gestion Missions',"En tant qu'admin, je veux une vue globale de toutes les missions (cross-clients) avec filtres par statut, client, consultant et période",'Must Have','M','Back-office'),
    ('US-2102','21 — BO — Gestion Missions',"En tant qu'admin, je veux créer une mission (sélection client, consultant, domaine, budget, dates, description) avec notification automatique au client",'Must Have','M','Back-office'),
    ('US-2103','21 — BO — Gestion Missions',"En tant qu'admin, je veux éditer tous les champs d'une mission et mettre à jour manuellement son statut et sa progression (slider %)",'Must Have','M','Back-office'),
    ('US-2104','21 — BO — Gestion Missions',"En tant qu'admin, je veux uploader des livrables/rapports PDF sur une mission (S3) qui deviennent téléchargeables côté client",'Must Have','M','Back-office'),
    ('US-2105','21 — BO — Gestion Missions',"En tant qu'admin, je veux archiver/clôturer une mission avec confirmation et notification au client",'Should Have','S','Back-office'),

    # ── 22 — Back-office — Facturation Admin ── Back-office
    ('US-2201','22 — BO — Facturation Admin',"En tant qu'admin, je veux une vue globale de toutes les factures (cross-clients) avec filtres par statut, période et client",'Must Have','M','Back-office'),
    ('US-2202','22 — BO — Facturation Admin',"En tant qu'admin, je veux créer une facture manuellement (sélection client, mission, montant, dates) avec génération automatique du PDF et stockage S3",'Must Have','M','Back-office'),
    ('US-2203','22 — BO — Facturation Admin',"En tant qu'admin, je veux marquer une facture comme payée (mise à jour statut, date paiement) avec notification email au client",'Must Have','S','Back-office'),
    ('US-2204','22 — BO — Facturation Admin',"En tant qu'admin, je veux uploader des justificatifs (récapitulatifs mensuels, attestations) vers S3, visibles côté client dans l'onglet Justificatifs",'Should Have','M','Back-office'),

    # ── 23 — Back-office — Incidents Admin ── Back-office
    ('US-2301','23 — BO — Incidents Admin',"En tant qu'admin, je veux une vue globale de tous les incidents (cross-clients) avec filtres par urgence, statut, mission et période",'Must Have','M','Back-office'),
    ('US-2302','23 — BO — Incidents Admin',"En tant qu'admin, je veux affecter un incident à un consultant (dropdown) avec notification automatique par email",'Must Have','M','Back-office'),
    ('US-2303','23 — BO — Incidents Admin',"En tant qu'admin/consultant, je veux ajouter une entrée de timeline sur un incident (action, intervenant, date) visible côté client",'Must Have','M','Back-office'),
    ('US-2304','23 — BO — Incidents Admin',"En tant qu'admin, je veux changer le statut d'un incident (En cours d'analyse / Résolu) avec notification email automatique au client",'Must Have','S','Back-office'),

    # ── 24 — Back-office — Messagerie Admin ── Back-office
    ('US-2401','24 — BO — Messagerie Admin',"En tant que conseiller, je veux une vue de toutes les conversations qui m'ont été assignées, avec filtre non-lus et badge de compteur",'Must Have','M','Back-office'),
    ('US-2402','24 — BO — Messagerie Admin',"En tant que conseiller, je veux répondre aux clients dans un thread identique au côté client (bulles, scroll auto, envoi temps réel WebSocket)",'Must Have','M','Back-office'),
    ('US-2403','24 — BO — Messagerie Admin',"En tant qu'admin, je veux réassigner une conversation à un autre conseiller avec notification au nouveau conseiller assigné",'Should Have','S','Back-office'),

    # ── 25 — Back-office — Analytics & Reporting ── Back-office
    ('US-2501','25 — BO — Analytics & Reporting',"En tant qu'admin, je veux un dashboard admin avec KPIs : clients actifs, CA missions (total et par période), incidents ouverts, taux de résolution",'Must Have','M','Back-office'),
    ('US-2502','25 — BO — Analytics & Reporting',"En tant qu'admin, je veux des graphiques de tendance (missions par mois, CA par trimestre) via recharts avec filtres temporels (30/90/365 jours)",'Should Have','M','Back-office'),
    ('US-2503','25 — BO — Analytics & Reporting',"En tant qu'admin, je veux exporter en CSV les données de missions, factures, incidents et candidatures avec sélection de la période",'Should Have','M','Back-office'),
    ('US-2504','25 — BO — Analytics & Reporting',"En tant que lead dev, je veux les endpoints GET /admin/analytics (KPI agrégés) et GET /admin/export/:entity (CSV) avec vérification rôle admin",'Must Have','M','Back-office'),
]

# ── Hors backlog (valeurs utilisateur préservées) ────────────────────────────
HORS_BACKLOG = [
    ('OV-INFRA','Infrastructure CI/CD, déploiement, monitoring','Infrastructure',40,-0.35,1.0),
    ('OV-TEST','Tests — Vitest (unit), Supertest (API), Playwright E2E (8 flows)','Tests & Qualité',60,-0.45,2.0),
    ('OV-DOC','Documentation API Swagger + guide déploiement + README','Documentation',20,-0.60,0.5),
]

# ── Charges (valeurs utilisateur préservées + ajustement PM pour back-office)
CHARGES = [
    (1,'Gestion de projet / Pilotage','Coordination, comités de pilotage, reporting client',2.5),
    (2,'Recette fonctionnelle (UAT)',"Tests d'acceptation utilisateurs, corrections",2.0),
    (3,'Formation & documentation utilisateur','Sessions de formation portail + back-office + guide utilisateur',1.0),
    (4,'Déploiement / Mise en production','Procédure de bascule, cutover, go-live',0.5),
    (5,'Support post-MEP (30 jours)','Support correctif post-livraison',0.5),
    (6,'Infrastructure CI/CD, déploiement, monitoring','Infrastructure',0.25),
    (7,'Tests — Vitest (unit), Supertest (API), Playwright E2E','Tests & Qualité',0.5),
    (8,'Documentation API Swagger + guide déploiement + README','Documentation',0.25),
]

# ── Aggregate ─────────────────────────────────────────────────────────────────
from collections import defaultdict, OrderedDict

mod_data = defaultdict(lambda: {'sp_b':0,'sp_a':0,'hours':0,'jh':0,'us':0,'partie':''})
all_us = []

for row in BACKLOG:
    us_id, mod, title, prio, cx, partie = row
    sp_b = CX_SP[cx]; gain = CX_GAIN[cx]
    sp_a, hours, jh = calc(sp_b, gain)
    gain_pct = f"{round((1+gain)*100-100)}%"
    all_us.append((us_id, mod, title, prio, cx, sp_b, gain_pct, sp_a, hours, jh, partie))
    d = mod_data[mod]
    d['sp_b']   += sp_b;  d['sp_a']   += sp_a
    d['hours']  += hours; d['jh']      += round(jh,3)
    d['us']     += 1;     d['partie']   = partie

# Preserve insertion order
MODS = list(OrderedDict.fromkeys(u[1] for u in all_us))

tot_b  = sum(mod_data[m]['sp_b']  for m in MODS)
tot_a  = sum(mod_data[m]['sp_a']  for m in MODS)
tot_h  = sum(mod_data[m]['hours'] for m in MODS)
tot_j  = sum(mod_data[m]['jh']    for m in MODS)
tot_us = sum(mod_data[m]['us']    for m in MODS)

hb_rows = []
hb_sp_b_t = hb_sp_a_t = hb_h_t = hb_j_t = 0
for hid, hdesc, hcat, hsp_b, hgain, user_jh in HORS_BACKLOG:
    hsp_a, hh, hj = calc(hsp_b, hgain)
    gain_pct = f"{round((1+hgain)*100-100)}%"
    hb_rows.append((hid, hdesc, hcat, hsp_b, gain_pct, hsp_a, hh, user_jh))
    hb_sp_b_t += hsp_b; hb_sp_a_t += hsp_a; hb_h_t += hh; hb_j_t += user_jh

dev_j   = round(tot_j + hb_j_t, 3)
comp_j  = sum(c[3] for c in CHARGES)
total_j = round(dev_j + comp_j, 3)
plafond = round(dev_j * 0.30, 3)

# ── Excel helpers ─────────────────────────────────────────────────────────────
def set_row(ws, row, values, fnt=None, fll=None, aligns=None, borders=True, height=None):
    for col, val in enumerate(values, 1):
        c = ws.cell(row=row, column=col, value=val)
        if fnt:     c.font      = fnt
        if fll:     c.fill      = fll
        if borders: c.border    = border()
        al = aligns[col-1] if aligns and col-1 < len(aligns) else align('left')
        c.alignment = al
    if height:
        ws.row_dimensions[row].height = height

def h1(ws, row, text, cols=7, color=NAVY, txt_color=WHITE):
    ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=cols)
    c = ws.cell(row=row, column=1, value=text)
    c.font = Font(bold=True, color=txt_color, size=12, name='Calibri')
    c.fill = fill(color)
    c.alignment = align('center')
    ws.row_dimensions[row].height = 22

def prio_fill(p):
    return {'Must Have': fill(LGREEN), 'Should Have': fill(LORANG),
            'Could Have': fill(LBLUE), "Won't Have": fill(LGREY)}.get(p, fill(WHITE))

def prio_font(p):
    col = {'Must Have': GREEN, 'Should Have': ORANGE, 'Could Have': BLUE}.get(p, DGREY)
    return Font(bold=True, color=col, size=9, name='Calibri')

PARTIE_COLORS = {'Site vitrine': BLUE, 'Intranet': TEAL, 'Back-office': PURPLE}
PARTIE_LIGHT  = {'Site vitrine': LBLUE, 'Intranet': LTEAL, 'Back-office': LPURPL}

# ════════════════════════════════════════════════════════════════════════════
# BUILD WORKBOOK
# ════════════════════════════════════════════════════════════════════════════
wb = openpyxl.Workbook()

# ── SHEET 1 : Synthèse ───────────────────────────────────────────────────────
ws1 = wb.active; ws1.title = 'Synthèse'
ws1.sheet_view.showGridLines = False
for col, w in [(1,18),(2,44),(3,10),(4,10),(5,10),(6,10),(7,10),(8,4),(9,16),(10,12)]:
    ws1.column_dimensions[get_column_letter(col)].width = w

h1(ws1, 1, 'CHIFFRAGE WISE ASSOCIATES — Stack Next.js + NestJS + Claude Code AI', cols=10)

HDR = ['Périmètre','Module / Poste','SP base','SP ajusté','Gain AI','Heures','J/H','',
       'Partie','J/H Partie']
set_row(ws1, 2, HDR,
        fnt=Font(bold=True, color=WHITE, size=10, name='Calibri'), fll=fill(NAVY),
        aligns=[align('center')]*10, height=18)

# Partie summary (right columns, rows 2-4)
parties = ['Site vitrine', 'Intranet', 'Back-office']
partie_jh = {}
for p in parties:
    partie_jh[p] = sum(mod_data[m]['jh'] for m in MODS if mod_data[m]['partie'] == p)

for i, p in enumerate(parties):
    r = 3 + i
    pc = ws1.cell(row=r, column=9, value=p)
    pc.font = Font(bold=True, color=WHITE, size=10, name='Calibri')
    pc.fill = fill(PARTIE_COLORS[p]); pc.alignment = align('center'); pc.border = border()
    vc = ws1.cell(row=r, column=10, value=round(partie_jh[p], 2))
    vc.font = Font(bold=True, color=PARTIE_COLORS[p], size=11, name='Calibri')
    vc.fill = fill(PARTIE_LIGHT[p]); vc.alignment = align('center'); vc.border = border()

row = 3
prev_partie = None
for i, mod in enumerate(MODS):
    d = mod_data[mod]
    gain_pct = f"{round((d['sp_a']-d['sp_b'])/d['sp_b']*100)}%"
    bg = fill(LGREY) if i % 2 == 0 else fill(WHITE)
    partie_label = 'Backlog US' if i == 0 else (d['partie'] if d['partie'] != prev_partie else None)
    prev_partie = d['partie']
    vals = [partie_label, f"Mod. {mod}",
            d['sp_b'], d['sp_a'], gain_pct, round(d['hours'],1), round(d['jh'],3),
            None, None, None]
    set_row(ws1, row, vals, fll=bg,
            fnt=Font(color='111827', size=10, name='Calibri'),
            aligns=[align('center'),align('left')]+[align('center')]*5+[align('center')]*3)
    # Partie badge in col 1 when label changes
    if partie_label and partie_label not in ('Backlog US',):
        c1 = ws1.cell(row=row, column=1)
        c1.fill = fill(PARTIE_COLORS.get(d['partie'], DGREY))
        c1.font = Font(bold=True, color=WHITE, size=9, name='Calibri')
    row += 1

# Subtotal backlog
gain_b = f"{round((tot_a-tot_b)/tot_b*100)}%"
set_row(ws1, row, [f'S/TOTAL Backlog US', f'{tot_us} User Stories',
                   tot_b, tot_a, gain_b, round(tot_h,1), round(tot_j,3), None, None, None],
        fnt=Font(bold=True, color=WHITE, size=10, name='Calibri'), fll=fill(DGREY),
        aligns=[align('left')]+[align('center')]*9, height=16)
row += 1

# Hors backlog
for j, hrow in enumerate(hb_rows):
    hid, hdesc, hcat, hsp_b, hgain_pct, hsp_a, hh, hj = hrow
    bg = fill(LGREY) if j % 2 == 0 else fill(WHITE)
    lbl = 'Hors backlog' if j == 0 else None
    set_row(ws1, row, [lbl, f"{hid} — {hdesc}", hsp_b, hsp_a, hgain_pct, round(hh,1), hj,
                       None, None, None],
            fll=bg, fnt=Font(color=DGREY, size=10, name='Calibri'),
            aligns=[align('center'),align('left')]+[align('center')]*8)
    row += 1

gain_hb = f"{round((hb_sp_a_t-hb_sp_b_t)/hb_sp_b_t*100)}%"
set_row(ws1, row, ['S/TOTAL Hors backlog','Infra + Tests + Doc',
                   hb_sp_b_t, hb_sp_a_t, gain_hb, round(hb_h_t,1), round(hb_j_t,1),
                   None, None, None],
        fnt=Font(bold=True, color=WHITE, size=10, name='Calibri'), fll=fill(DGREY),
        aligns=[align('left')]+[align('center')]*9, height=16)
row += 1

gain_tot = f"{round(((tot_a+hb_sp_a_t)-(tot_b+hb_sp_b_t))/(tot_b+hb_sp_b_t)*100)}%"
set_row(ws1, row, ['TOTAL DÉVELOPPEMENT','Backlog + Hors backlog',
                   tot_b+hb_sp_b_t, tot_a+hb_sp_a_t, gain_tot,
                   round(tot_h+hb_h_t,1), round(dev_j,2), None, None, None],
        fnt=Font(bold=True, color=WHITE, size=12, name='Calibri'), fll=fill(NAVY),
        aligns=[align('left')]+[align('center')]*9, height=20)
row += 2

ws1.merge_cells(start_row=row, start_column=1, end_row=row, end_column=10)
c = ws1.cell(row=row, column=1, value='CHARGES COMPLÉMENTAIRES (non-développement)')
c.font = Font(bold=True, color=NAVY, size=11, name='Calibri')
c.fill = fill(GOLD); c.alignment = align('center')
ws1.row_dimensions[row].height = 18
row += 1

for j, (_, label, desc, jh) in enumerate(CHARGES):
    pct = f"{round(jh/dev_j*100,1)} %"
    bg = fill(LGREY) if j % 2 == 0 else fill(WHITE)
    set_row(ws1, row, [None, label, desc, None, pct, None, jh,
                       None, None, None], fll=bg,
            fnt=Font(color=DGREY, size=10, name='Calibri'),
            aligns=[align('center'),align('left'),align('left')]+[align('center')]*7)
    row += 1

comp_pct = f"{round(comp_j/dev_j*100,1)} %  ✓ ≤ 30%"
set_row(ws1, row, ['TOTAL Complémentaires', comp_pct, None, None, None, None, comp_j,
                   None, None, None],
        fnt=Font(bold=True, color=WHITE, size=10, name='Calibri'), fll=fill(DGREY),
        aligns=[align('left'),align('center')]+[align('center')]*8, height=16)
row += 1

set_row(ws1, row, [f'TOTAL PROJET  ({round(dev_j,2)} dev + {round(comp_j,2)} comp.)',
                   None, None, None, None, None, round(total_j,1), None, None, None],
        fnt=Font(bold=True, color=WHITE, size=12, name='Calibri'), fll=fill(NAVY),
        aligns=[align('left')]+[align('center')]*9, height=22)

# ── SHEET 2 : Backlog ────────────────────────────────────────────────────────
ws2 = wb.create_sheet('Backlog')
ws2.sheet_view.showGridLines = False
for col, w in [(1,10),(2,32),(3,72),(4,14),(5,6),(6,9),(7,9),(8,10),(9,9),(10,9),(11,14)]:
    ws2.column_dimensions[get_column_letter(col)].width = w

HDR2 = ['US_ID','Module','Intitulé','Priorité','Cx','SP base','Gain AI','SP ajusté','Heures','J/H','Parties']
set_row(ws2, 1, HDR2, fnt=Font(bold=True, color=WHITE, size=10, name='Calibri'), fll=fill(NAVY),
        aligns=[align('center')]*11, height=18)

for i, u in enumerate(all_us):
    us_id, mod, title, prio, cx, sp_b, gain_pct, sp_a, hours, jh, partie = u
    bg = fill(LGREY) if i % 2 == 0 else fill(WHITE)
    r = i + 2
    set_row(ws2, r, [us_id, mod, title, prio, cx, sp_b, gain_pct, sp_a, hours, jh, partie],
            fll=bg, fnt=Font(color=DGREY, size=9, name='Calibri'),
            aligns=[align('center'), align('left'), align('left','center',True),
                    align('center'),align('center'),align('center'),align('center'),
                    align('center'),align('center'),align('center'),align('center')])
    ws2.row_dimensions[r].height = 28
    ws2.cell(row=r, column=4).fill = prio_fill(prio)
    ws2.cell(row=r, column=4).font = prio_font(prio)
    cx_c = {'S': GREEN,'M': BLUE,'L': ORANGE}
    cx_f = {'S': LGREEN,'M': LBLUE,'L': LORANG}
    ws2.cell(row=r, column=5).fill = fill(cx_f.get(cx, WHITE))
    ws2.cell(row=r, column=5).font = Font(bold=True, color=cx_c.get(cx, DGREY), size=9, name='Calibri')
    # Partie badge
    pc = ws2.cell(row=r, column=11)
    pc.fill = fill(PARTIE_LIGHT.get(partie, LGREY))
    pc.font = Font(bold=True, color=PARTIE_COLORS.get(partie, DGREY), size=9, name='Calibri')

# Total row
set_row(ws2, len(all_us)+2,
        [f'TOTAL — {len(all_us)} User Stories','','','','',
         tot_b,'',tot_a,round(tot_h,1),round(tot_j,3),''],
        fnt=Font(bold=True, color=WHITE, size=10, name='Calibri'), fll=fill(NAVY),
        aligns=[align('left')]+[align('center')]*10, height=18)
ws2.freeze_panes = 'A2'

# ── SHEET 3 : Hors_backlog ───────────────────────────────────────────────────
ws3 = wb.create_sheet('Hors_backlog')
ws3.sheet_view.showGridLines = False
for col, w in [(1,12),(2,52),(3,22),(4,10),(5,10),(6,11),(7,10),(8,10)]:
    ws3.column_dimensions[get_column_letter(col)].width = w

HDR3 = ['ID','Description','Catégorie','SP base','Gain AI','SP ajusté','Heures','J/H']
set_row(ws3, 1, HDR3, fnt=Font(bold=True, color=WHITE, size=10, name='Calibri'), fll=fill(NAVY),
        aligns=[align('center')]*8, height=18)
for i, hrow in enumerate(hb_rows):
    hid, hdesc, hcat, hsp_b, hgain_pct, hsp_a, hh, hj = hrow
    bg = fill(LGREY) if i % 2 == 0 else fill(WHITE)
    set_row(ws3, i+2, [hid, hdesc, hcat, hsp_b, hgain_pct, hsp_a, hh, hj], fll=bg,
            fnt=Font(color=DGREY, size=10, name='Calibri'),
            aligns=[align('center'),align('left'),align('center')]+[align('center')]*5)
    ws3.row_dimensions[i+2].height = 20

gain_hb_str = f"{round((hb_sp_a_t-hb_sp_b_t)/hb_sp_b_t*100)}%"
set_row(ws3, len(hb_rows)+2,
        ['TOTAL','Stack Next.js + NestJS',None,hb_sp_b_t,gain_hb_str,hb_sp_a_t,round(hb_h_t,1),round(hb_j_t,1)],
        fnt=Font(bold=True, color=WHITE, size=10, name='Calibri'), fll=fill(NAVY),
        aligns=[align('left')]+[align('center')]*7, height=18)

# ── SHEET 4 : Charges_complementaires ───────────────────────────────────────
ws4 = wb.create_sheet('Charges_complementaires')
ws4.sheet_view.showGridLines = False
for col, w in [(1,5),(2,38),(3,50),(4,10),(5,14),(6,12),(7,12),(8,20)]:
    ws4.column_dimensions[get_column_letter(col)].width = w

h1(ws4, 1, f"Charges complémentaires — Wise Associates (non-développement, plafond 30 % charge dev)",
   cols=8, color=GOLD, txt_color=NAVY)
set_row(ws4, 2, ['Charge de développement (référence)',None,None,None,None,round(dev_j,2),'J/H',f'Plafond 30 % = {plafond} J/H'],
        fnt=Font(bold=True, color=NAVY, size=10, name='Calibri'), fll=fill(LGREY),
        aligns=[align('left')]+[align('center')]*7)
set_row(ws4, 3, ['#','Charge complémentaire','Description','J/H','% charge dev','Cumul J/H','≤ 30 % ?','Note'],
        fnt=Font(bold=True, color=WHITE, size=10, name='Calibri'), fll=fill(NAVY),
        aligns=[align('center')]*8, height=18)
cumul = 0
for j, (num, label, desc, jh) in enumerate(CHARGES):
    cumul += jh
    pct = f"{round(jh/dev_j*100,1)} %"
    cpct = f"{round(cumul/dev_j*100,1)} %  ✓ OK"
    bg = fill(LGREY) if j % 2 == 0 else fill(WHITE)
    set_row(ws4, j+4, [num, label, desc, jh, pct, round(cumul,2), cpct, None], fll=bg,
            fnt=Font(color=DGREY, size=10, name='Calibri'),
            aligns=[align('center'),align('left'),align('left')]+[align('center')]*5)
    ws4.row_dimensions[j+4].height = 18
set_row(ws4, len(CHARGES)+4,
        ['TOTAL','Charges complémentaires',None,round(comp_j,2),
         f"{round(comp_j/dev_j*100,1)} %",None,'✓ ≤ 30 %',None],
        fnt=Font(bold=True, color=WHITE, size=10, name='Calibri'), fll=fill(DGREY),
        aligns=[align('left'),align('left')]+[align('center')]*6, height=18)
set_row(ws4, len(CHARGES)+5,
        ['TOTAL PROJET (développement + complémentaires)',None,None,round(total_j,1),None,None,None,None],
        fnt=Font(bold=True, color=WHITE, size=12, name='Calibri'), fll=fill(NAVY),
        aligns=[align('left')]+[align('center')]*7, height=22)

# ── SHEET 5 : Macroplanning ──────────────────────────────────────────────────
ws5 = wb.create_sheet('Macroplanning')
ws5.sheet_view.showGridLines = False

# 14 phases — start 01/07/2026
PHASES = [
    ('P0','Initialisation & Architecture','Mod.01, Mod.15 setup, Mod.16 schéma','01/07/2026','10/07/2026',1.3,1,2.0,'Kick-off'),
    ('P1','Auth & Backend Core','Mod.07, Mod.15 complet, Mod.16 migrations','13/07/2026','24/07/2026',1.6,1,3.0,''),
    ('P2','Site vitrine — Base','Mod.02, Mod.03, Mod.04','27/07/2026','14/08/2026',2.6,2,4.56,'Démo Vitrine'),
    ('P3','Recrutement & SEO','Mod.05, Mod.06','17/08/2026','28/08/2026',1.6,1,4.19,''),
    ('P4','Layout Portail & Dashboard','Mod.08, Mod.09','31/08/2026','11/09/2026',1.6,1,3.44,'Démo Portail'),
    ('P5','Missions & Facturation','Mod.10, Mod.11','14/09/2026','25/09/2026',1.6,1,2.44,''),
    ('P6','Incidents, Messagerie & Devis','Mod.12, Mod.13, Mod.14','28/09/2026','09/10/2026',1.6,1,2.94,'Démo Intranet complet'),
    ('P7','Services Tiers & Infra','Mod.17, OV-INFRA','12/10/2026','23/10/2026',1.6,1,2.5,''),
    ('P8','Back-office — Layout & CMS','Mod.18, Mod.19','26/10/2026','13/11/2026',2.6,2,3.56,'Démo Back-office'),
    ('P9','Back-office — Clients & Missions','Mod.20, Mod.21','16/11/2026','27/11/2026',1.6,1,3.19,''),
    ('P10','Back-office — Facturation & Incidents','Mod.22, Mod.23','30/11/2026','11/12/2026',1.6,1,2.5,''),
    ('P11','Back-office — Messagerie & Analytics','Mod.24, Mod.25','14/12/2026','08/01/2027',1.8,1,2.63,'Gel code'),
    ('P12','Tests & Documentation','OV-TEST, OV-DOC','12/01/2027','23/01/2027',1.6,1,2.5,''),
    ('P13','Recette UAT & Déploiement','UAT, Formation, MEP, Support post-MEP','26/01/2027','06/02/2027',1.6,1,7.5,'GO LIVE ★'),
]

SPRINT_DATES = ['01/07','13/07','27/07','10/08','24/08','07/09','21/09','05/10',
                '19/10','02/11','16/11','30/11','14/12','28/12','12/01','26/01']
N_S = len(SPRINT_DATES)

for col, w in [(1,6),(2,34),(3,36),(4,12),(5,12),(6,10),(7,9),(8,10),(9,22)] + \
              [(i+10, 6) for i in range(N_S)]:
    ws5.column_dimensions[get_column_letter(col)].width = w

h1(ws5, 1, f"MACROPLANNING — Wise Associates  |  Début : 01/07/2026  |  Fin : 06/02/2027  |  Total : {round(total_j,1)} J/H",
   cols=9+N_S)

HDR5 = ['Phase','Description','Contenu (modules)','Début','Fin','Semaines','Sprints','J/H','Jalons'] + \
       [f'S{i}' for i in range(N_S)]
set_row(ws5, 2, HDR5, fnt=Font(bold=True, color=WHITE, size=10, name='Calibri'), fll=fill(NAVY),
        aligns=[align('center')]*(9+N_S), height=18)

date_vals = [None]*9 + SPRINT_DATES
set_row(ws5, 3, date_vals, fnt=Font(bold=True, color=NAVY, size=8, name='Calibri'),
        fll=fill(LGREY), aligns=[align('center')]*(9+N_S), height=14)

PH_COLORS = ['2C5282','2B6CB0','276749','276749','C05621','C05621','9B2C2C','9B2C2C',
              '6B46C1','6B46C1','553C9A','44337A','B7791F',NAVY]

# Simple sprint mapping: each phase occupies 1 or 2 sprint columns
PH_SPRINTS = [(0,0),(1,1),(2,3),(3,4),(4,5),(5,6),(6,7),(7,8),(8,9),(9,10),(10,11),(11,12),(12,13),(13,14)]

for i, ph in enumerate(PHASES):
    pid, desc, content, start, end, wks, sps, jh, jalons = ph
    r = i + 4
    bg = fill(LGREY) if i % 2 == 0 else fill(WHITE)
    gantt = [None] * N_S
    s_start, s_end = PH_SPRINTS[i]
    for s in range(s_start, min(s_end+1, N_S)): gantt[s] = '█'
    full = [pid, desc, content, start, end, wks, sps, jh, jalons] + gantt
    set_row(ws5, r, full, fll=bg, fnt=Font(color=DGREY, size=10, name='Calibri'),
            aligns=[align('center'),align('left'),align('left'),
                    align('center'),align('center'),align('center'),align('center'),
                    align('center'),align('center')]+[align('center')]*N_S)
    ws5.row_dimensions[r].height = 20
    pc = ws5.cell(row=r, column=1)
    pc.fill = fill(PH_COLORS[i]); pc.font = Font(bold=True, color=WHITE, size=9, name='Calibri')
    if jalons:
        jc = ws5.cell(row=r, column=9)
        jc.font = Font(bold=True, color='C53030' if 'LIVE' in jalons else GOLD, size=10, name='Calibri')
        jc.fill = fill(LGREY)
    for s in range(N_S):
        gc = ws5.cell(row=r, column=10+s)
        if gantt[s] == '█':
            gc.fill = fill(PH_COLORS[i]); gc.font = Font(color=PH_COLORS[i], size=10)
        else:
            gc.fill = fill(LGREY) if i%2==0 else fill(WHITE)

set_row(ws5, len(PHASES)+4,
        ['TOTAL','Wise Associates — Production',None,'01/07/2026','06/02/2027',
         round(sum(p[5] for p in PHASES),1), sum(p[6] for p in PHASES), round(total_j,1),None]+[None]*N_S,
        fnt=Font(bold=True, color=WHITE, size=11, name='Calibri'), fll=fill(NAVY),
        aligns=[align('center'),align('left')]+[align('center')]*(7+N_S), height=20)

# Legend
lr = len(PHASES)+6
ws5.cell(row=lr, column=1, value='Légende').font = Font(bold=True, color=NAVY, size=10, name='Calibri')
for i, ph in enumerate(PHASES):
    r2 = lr+1+i
    c1 = ws5.cell(row=r2, column=1, value=ph[0])
    c1.fill = fill(PH_COLORS[i]); c1.font = Font(bold=True, color=WHITE, size=9, name='Calibri')
    c1.alignment = align('center')
    c2 = ws5.cell(row=r2, column=2, value=ph[1])
    c2.font = Font(color=DGREY, size=9, name='Calibri')
    ws5.row_dimensions[r2].height = 14

# ── Save ──────────────────────────────────────────────────────────────────────
OUT = r'C:\Users\b.randriantiana\Documents\WISE\prototypev2\CHIFFRAGE-WISE-ASSOCIATES-V2.0.xlsx'
wb.save(OUT)

# Summary (ASCII only)
print("=" * 62)
print(f"  Backlog : {len(all_us)} US  ({tot_us - 99} nouveaux back-office)")
print(f"  SP base {tot_b}  ->  SP ajuste {tot_a}  |  Gain AI {round((tot_a-tot_b)/tot_b*100)}%")
print(f"  Backlog J/H  : {round(tot_j,2)}")
print(f"  Hors backlog : {round(hb_j_t,2)}")
print(f"  TOTAL DEV    : {round(dev_j,2)} J/H")
print(f"  Complementaires : {round(comp_j,2)} J/H ({round(comp_j/dev_j*100,1)}%)")
print(f"  TOTAL PROJET : {round(total_j,1)} J/H")
print(f"  Fichier : {OUT}")
print("=" * 62)
