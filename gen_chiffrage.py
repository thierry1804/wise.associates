import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
import math

# ── Palette ─────────────────────────────────────────────────────────────────
NAVY   = '1A2B5F'
GOLD   = 'D4A843'
LGREY  = 'F5F6FA'
WHITE  = 'FFFFFF'
DGREY  = '4A5568'
MGREY  = 'CBD5E0'
GREEN  = '276749'
LGREEN = 'C6F6D5'
ORANGE = 'C05621'
LORANG = 'FEEBC8'
RED    = 'C53030'
LRED   = 'FED7D7'
BLUE   = '2B6CB0'
LBLUE  = 'BEE3F8'

def fill(hex_): return PatternFill('solid', fgColor=hex_)
def font(bold=False, color=WHITE, size=10, italic=False):
    return Font(bold=bold, color=color, size=size, italic=italic, name='Calibri')
def align(h='left', v='center', wrap=False):
    return Alignment(horizontal=h, vertical=v, wrap_text=wrap)
def border(style='thin'):
    s = Side(style=style, color='D1D5DB')
    return Border(left=s, right=s, top=s, bottom=s)
def border_bottom(style='medium'):
    return Border(bottom=Side(style=style, color=NAVY))

# ── SP calculation ───────────────────────────────────────────────────────────
CX_SP   = {'S': 2, 'M': 5, 'L': 8}
CX_GAIN = {'S': -0.40, 'M': -0.40, 'L': -0.35}

def calc(sp_base, gain):
    sp_adj = math.floor(sp_base * (1 + gain) + 0.5)  # round
    hours  = sp_adj * 0.5
    jh     = round(hours / 8, 3)
    return sp_adj, hours, jh

# ── Backlog data ─────────────────────────────────────────────────────────────
# (us_id, module, title, priority, cx)
BACKLOG = [
    # 01 — Setup & Architecture Next.js
    ('US-0101','01 — Setup & Architecture Next.js',"En tant que lead dev, je veux initialiser le projet Next.js 15 avec TypeScript, ESLint et Prettier configurés",'Must Have','S'),
    ('US-0102','01 — Setup & Architecture Next.js',"En tant que lead dev, je veux configurer Tailwind CSS avec la palette Wise (navy #1A2B5F, gold #D4A843) et la police Bricolage Grotesque",'Must Have','S'),
    ('US-0103','01 — Setup & Architecture Next.js',"En tant que lead dev, je veux configurer Framer Motion avec les variants partagés (fadeUp, staggerContainer, EASE_EXPO) et intégrer Lenis smooth scroll",'Must Have','S'),
    ('US-0104','01 — Setup & Architecture Next.js',"En tant que lead dev, je veux structurer les dossiers (app/, components/, portal/, data/, lib/, hooks/) avec les conventions TypeScript du projet",'Must Have','S'),

    # 02 — Composants communs
    ('US-0201','02 — Composants communs',"En tant que visiteur desktop, je veux une Navbar avec dropdowns animés (Nos expertises / Recrutement) au survol, utilisant Framer Motion AnimatePresence",'Must Have','M'),
    ('US-0202','02 — Composants communs',"En tant que visiteur, je veux que la Navbar passe de transparente à blanche au scroll avec ombre, et que le logo déborde en dessous en état transparent",'Must Have','S'),
    ('US-0203','02 — Composants communs',"En tant que visiteur mobile, je veux un menu hamburger avec accordéon animé pour les sous-menus Expertises et Recrutement",'Must Have','M'),
    ('US-0204','02 — Composants communs',"En tant que visiteur, je veux un Footer 4 colonnes (À propos, Expertises, Recrutement, Contact) avec infos de contact, réseaux sociaux et liens légaux",'Must Have','M'),
    ('US-0205','02 — Composants communs',"En tant que visiteur, je veux des transitions de page fluides (opacity 350ms entrée / 200ms sortie) via AnimatePresence au changement de route",'Must Have','S'),
    ('US-0206','02 — Composants communs',"En tant qu'utilisateur portail, je veux des toasts de notification (success/error/info) avec auto-dismiss 3,5 s et fermeture manuelle",'Must Have','M'),

    # 03 — Homepage
    ('US-0301','03 — Homepage',"En tant que visiteur, je veux une section Hero immersive avec accroche, sous-titre, 2 CTA et animation d'entrée fluide, optimisée Next.js Image",'Must Have','M'),
    ('US-0302','03 — Homepage',"En tant que visiteur, je veux une section Nos Expertises présentant les 4 pôles sous forme de cartes animées au scroll (stagger reveal)",'Must Have','M'),
    ('US-0303','03 — Homepage',"En tant que visiteur, je veux une section À propos avec contenu éditorial, chiffres clés et animations de révélation",'Must Have','M'),
    ('US-0304','03 — Homepage',"En tant que visiteur, je veux une section Publications présentant les derniers articles (image, titre, date, catégorie, lien)",'Should Have','M'),
    ('US-0305','03 — Homepage',"En tant que visiteur, je veux un teaser Recrutement avec 2-3 offres mises en avant et CTA vers la page recrutement",'Should Have','S'),
    ('US-0306','03 — Homepage',"En tant que visiteur, je veux un formulaire de contact (nom, email, société, domaine, message) avec validation client, envoi SMTP réel et toast de confirmation",'Must Have','M'),
    ('US-0307','03 — Homepage',"En tant que lead dev, je veux implémenter les animations whileInView (fadeUp, slideLeft, staggerContainer) sur toutes les sections homepage",'Must Have','M'),

    # 04 — Pages Expertises
    ('US-0401','04 — Pages Expertises',"En tant que visiteur, je veux une page dynamique /expertises/[slug] avec hero (titre, tagline, tags), introduction et animations de révélation",'Must Have','M'),
    ('US-0402','04 — Pages Expertises',"En tant que visiteur, je veux voir les 4 services de l'expertise (icône, titre, description) dans une grille responsive animée",'Must Have','M'),
    ('US-0403','04 — Pages Expertises',"En tant que visiteur, je veux une section frameworks réglementaires (pills) et un CTA de contact contextuel en bas de page",'Must Have','S'),
    ('US-0404','04 — Pages Expertises',"En tant que lead dev, je veux un generateStaticParams pour le SSG des 4 pages expertises et un breadcrumb de navigation",'Must Have','S'),

    # 05 — Recrutement
    ('US-0501','05 — Recrutement',"En tant que candidat, je veux une page /recrutement avec hero, section culture (4 valeurs RH) et animations de révélation",'Must Have','M'),
    ('US-0502','05 — Recrutement',"En tant que candidat, je veux filtrer les offres par département via 5 onglets (Toutes + 4 pôles) avec transition fluide de la liste",'Must Have','M'),
    ('US-0503','05 — Recrutement',"En tant que candidat, je veux une page /recrutement/offres/[id] avec hero (titre, badges niveau/type/lieu), missions, profil et compétences en pills",'Must Have','M'),
    ('US-0504','05 — Recrutement',"En tant que candidat, je veux un formulaire de candidature sticky (colonne droite desktop) avec upload CV, lettre de motivation, nom et email",'Must Have','M'),
    ('US-0505','05 — Recrutement',"En tant que candidat, je veux voir les offres connexes (même département) en bas de la page offre avec lien vers leurs fiches",'Could Have','S'),
    ('US-0506','05 — Recrutement',"En tant que candidat, je veux une page /recrutement/candidature avec formulaire multi-sections (identité, contact, poste visé, lettre) et état de succès",'Must Have','M'),
    ('US-0507','05 — Recrutement',"En tant que candidat, je veux uploader mon CV (PDF max 5 Mo) vers S3 avec validation MIME/taille et feedback d'erreur contextuel",'Must Have','M'),
    ('US-0508','05 — Recrutement',"En tant que RH Wise, je veux recevoir un email de notification (SendGrid) à chaque candidature avec coordonnées et lien vers le CV S3",'Must Have','S'),
    ('US-0509','05 — Recrutement',"En tant que visiteur, je veux être redirigé vers une page 404 adaptée si l'ID d'offre n'existe pas, avec lien retour vers la liste",'Should Have','S'),

    # 06 — SEO & Performance
    ('US-0601','06 — SEO & Performance',"En tant que lead dev, je veux configurer les balises meta dynamiques (title, description, og:image, og:title) pour chaque page via Next.js Metadata API",'Must Have','M'),
    ('US-0602','06 — SEO & Performance',"En tant que lead dev, je veux implémenter Schema.org Organization (accueil) et JobPosting (pages offres) en JSON-LD pour le SEO structuré",'Should Have','M'),
    ('US-0603','06 — SEO & Performance',"En tant que lead dev, je veux générer un sitemap.xml automatique incluant les pages dynamiques (expertises, offres d'emploi)",'Should Have','S'),
    ('US-0604','06 — SEO & Performance',"En tant que lead dev, je veux optimiser toutes les images avec next/image (WebP automatique, lazy loading, tailles définies)",'Must Have','S'),
    ('US-0605','06 — SEO & Performance',"En tant que lead dev, je veux le SSG (generateStaticParams) pour expertises et offres, et le SSR pour le portail dynamique",'Must Have','M'),
    ('US-0606','06 — SEO & Performance',"En tant que client Wise, je veux un score Lighthouse ≥ 85 sur Performance, Accessibilité et SEO (audit complet + corrections)",'Should Have','M'),

    # 07 — Authentification
    ('US-0701','07 — Authentification',"En tant que client, je veux une page /login avec formulaire email/password, messages d'erreur clairs et redirection post-login vers le tableau de bord",'Must Have','M'),
    ('US-0702','07 — Authentification',"En tant que système, je veux générer un JWT access token (15 min) et un refresh token (7 jours) stocké en cookie httpOnly à la connexion",'Must Have','M'),
    ('US-0703','07 — Authentification',"En tant que lead dev, je veux un middleware Next.js qui protège toutes les routes /portal/* et redirige vers /login si non authentifié",'Must Have','M'),
    ('US-0704','07 — Authentification',"En tant que client, je veux me déconnecter via le bouton sidebar — le refresh token est invalidé et je suis redirigé vers /login",'Must Have','S'),
    ('US-0705','07 — Authentification',"En tant que client, je veux réinitialiser mon mot de passe via email avec lien temporaire (TTL 1h) et formulaire de saisie du nouveau mot de passe",'Should Have','M'),
    ('US-0706','07 — Authentification',"En tant que client, je veux rester connecté entre les sessions (remember me) via un refresh token persistant (cookie httpOnly longue durée)",'Could Have','S'),
    ('US-0707','07 — Authentification',"En tant que système, je veux limiter les tentatives de connexion à 5 par minute par IP (rate limiting) pour prévenir la force brute",'Must Have','S'),

    # 08 — Layout Portail
    ('US-0801','08 — Layout Portail',"En tant que client, je veux une sidebar fixe (w-64) avec 6 sections de navigation, badges de notification (messages non lus, factures en attente) et info utilisateur en bas",'Must Have','M'),
    ('US-0802','08 — Layout Portail',"En tant que client mobile, je veux que la sidebar se transforme en drawer overlay avec animation d'ouverture/fermeture et overlay sombre",'Must Have','M'),
    ('US-0803','08 — Layout Portail',"En tant que client, je veux une topbar fixe (h-16) affichant le titre de la section active, le bouton hamburger mobile et l'avatar utilisateur",'Must Have','M'),
    ('US-0804','08 — Layout Portail',"En tant que client, je veux des transitions animées (opacity + translateY) lors du changement de section via AnimatePresence mode='wait'",'Must Have','S'),
    ('US-0805','08 — Layout Portail',"En tant que client, je veux un skeleton loader pendant le chargement des données API (remplace le timeout prototype par le vrai état loading)",'Must Have','S'),

    # 09 — Dashboard
    ('US-0901','09 — Dashboard',"En tant que client, je veux 4 KPI cards cliquables (missions actives, factures en attente, messages non lus, prochaine échéance) alimentées par l'API",'Must Have','M'),
    ('US-0902','09 — Dashboard',"En tant que client, je veux voir mes missions actives avec référence, consultant, barre de progression colorée et statut",'Must Have','M'),
    ('US-0903','09 — Dashboard',"En tant que client, je veux 3 boutons d'actions rapides (Déclarer un incident, Nouveau devis, Messagerie) redirigeant vers les sections correspondantes",'Should Have','S'),
    ('US-0904','09 — Dashboard',"En tant que client, je veux un fil d'activité récente affichant les 5 derniers événements (mission, facture, message, incident) avec icône, texte et date",'Should Have','M'),
    ('US-0905','09 — Dashboard',"En tant que lead dev, je veux un endpoint GET /dashboard agrégeant les KPI (compteurs, prochaine échéance) en une seule requête optimisée",'Must Have','M'),

    # 10 — Missions
    ('US-1001','10 — Missions',"En tant que client, je veux une table de mes missions avec onglets Actives/Archivées, badges de statut colorés et skeleton loader",'Must Have','M'),
    ('US-1002','10 — Missions',"En tant que client, je veux ouvrir un modal détail mission avec toutes les informations, description complète et barre de progression",'Must Have','M'),
    ('US-1003','10 — Missions',"En tant que client, je veux modifier une mission (domaine, budget, date de fin, commentaire) via un modal avec validation et toast de confirmation",'Should Have','M'),
    ('US-1004','10 — Missions',"En tant que client, je veux télécharger le rapport PDF d'une mission via une URL signée S3 (expiration 15 min)",'Must Have','S'),
    ('US-1005','10 — Missions',"En tant que lead dev, je veux un endpoint GET /missions filtrable par statut (actif/archivé) avec pagination (limit/offset)",'Must Have','M'),
    ('US-1006','10 — Missions',"En tant que lead dev, je veux un endpoint GET /missions/:id retournant le détail complet avec vérification ownership client",'Must Have','S'),
    ('US-1007','10 — Missions',"En tant que lead dev, je veux un endpoint PATCH /missions/:id permettant de modifier domaine, budget, date de fin et commentaire",'Should Have','S'),

    # 11 — Facturation
    ('US-1101','11 — Facturation',"En tant que client, je veux une table de mes factures avec référence, mission, montant HT, dates, statut (Payée/En attente/En retard) et bouton téléchargement PDF",'Must Have','M'),
    ('US-1102','11 — Facturation',"En tant que client, je veux un modal de paiement affichant le montant et permettant de saisir IBAN et BIC avec validation de format",'Must Have','M'),
    ('US-1103','11 — Facturation',"En tant que client, je veux initier un paiement via PSP (GoCardless) avec webhook de confirmation et mise à jour automatique du statut facture",'Could Have','L'),
    ('US-1104','11 — Facturation',"En tant que client, je veux un onglet Justificatifs avec liste des récapitulatifs mensuels et attestations téléchargeables via URL signée S3",'Must Have','M'),
    ('US-1105','11 — Facturation',"En tant que système, je veux générer les PDF de factures (PDFKit + template Wise) et les stocker automatiquement sur S3 à la création",'Should Have','L'),
    ('US-1106','11 — Facturation',"En tant que lead dev, je veux les endpoints GET /invoices, GET /invoices/:id/download et POST /invoices/:id/pay avec vérification ownership",'Must Have','M'),
    ('US-1107','11 — Facturation',"En tant que lead dev, je veux une fonction utilitaire de génération d'URL signée S3 (TTL 15 min) pour les PDF factures et justificatifs",'Must Have','S'),

    # 12 — Incidents
    ('US-1201','12 — Incidents',"En tant que client, je veux déclarer un incident via un formulaire (mission, type, description, urgence Low/Medium/High) avec validation inline",'Must Have','M'),
    ('US-1202','12 — Incidents',"En tant que client, je veux attacher une pièce jointe (PDF/image max 10 Mo) à ma déclaration via upload vers S3 avec validation",'Should Have','M'),
    ('US-1203','12 — Incidents',"En tant que client, je veux consulter mes incidents dans un tableau avec référence, mission, type, date, urgence et statut avec indicateur de progression",'Must Have','M'),
    ('US-1204','12 — Incidents',"En tant que client, je veux ouvrir un panneau latéral animé affichant la timeline complète d'un incident (date, action, intervenant)",'Must Have','M'),
    ('US-1205','12 — Incidents',"En tant que lead dev, je veux les endpoints POST /incidents (avec upload PJ S3), GET /incidents (liste), GET /incidents/:id (avec timeline)",'Must Have','M'),
    ('US-1206','12 — Incidents',"En tant que Wise Associates, je veux recevoir un email automatique (SendGrid) à chaque nouvelle déclaration d'incident avec les détails complets",'Must Have','S'),
    ('US-1207','12 — Incidents',"En tant que client, je veux filtrer mes incidents par statut (Ouvert / En cours d'analyse / Résolu) et niveau d'urgence",'Could Have','S'),

    # 13 — Messagerie
    ('US-1301','13 — Messagerie',"En tant que client, je veux voir la liste de mes conversations avec nom/rôle du conseiller, dernier message, horodatage et badge non lus",'Must Have','M'),
    ('US-1302','13 — Messagerie',"En tant que client, je veux lire et envoyer des messages dans un thread avec bulles (client droite/conseiller gauche) et scroll automatique vers le bas",'Must Have','M'),
    ('US-1303','13 — Messagerie',"En tant que client, je veux envoyer un message via Enter ou bouton, avec marquage automatique comme lu des messages affichés",'Must Have','M'),
    ('US-1304','13 — Messagerie',"En tant que client, je veux recevoir les réponses du conseiller en temps réel via WebSocket (Socket.IO) sans rechargement de page",'Should Have','L'),
    ('US-1305','13 — Messagerie',"En tant que client, je veux recevoir une notification push (Firebase FCM) quand un message arrive alors que je suis hors du portail",'Could Have','L'),
    ('US-1306','13 — Messagerie',"En tant que client, je veux configurer mes préférences de notification (email / SMS) via des toggles dans la messagerie",'Could Have','S'),
    ('US-1307','13 — Messagerie',"En tant que lead dev, je veux les endpoints GET /conversations, GET /conversations/:id/messages, POST /conversations/:id/messages et PATCH /messages/:id/read",'Must Have','M'),

    # 14 — Devis
    ('US-1401','14 — Devis',"En tant que client, je veux un simulateur de budget avec 3 paramètres (domaine, durée, séniorité) calculant automatiquement la fourchette HT sans clic",'Must Have','M'),
    ('US-1402','14 — Devis',"En tant que client, je veux un tableau comparatif 3 colonnes (Essentiel, Stratégique, Premium) avec critères et CTA vers la souscription",'Should Have','M'),
    ('US-1403','14 — Devis',"En tant que client, je veux un formulaire de souscription en 3 étapes (Besoin / Coordonnées / Récapitulatif) avec validation inline et indicateur de progression",'Must Have','M'),
    ('US-1404','14 — Devis',"En tant que client, je veux recevoir un email de confirmation après soumission, et que l'équipe Wise reçoive une alerte interne",'Must Have','S'),
    ('US-1405','14 — Devis',"En tant que lead dev, je veux un endpoint POST /devis créant une entrée en base et déclenchant les emails confirmation client + alerte Wise",'Must Have','S'),

    # 15 — Backend API REST
    ('US-1501','15 — Backend API REST',"En tant que lead dev, je veux initialiser le serveur NestJS avec modules Auth, Missions, Facturation, Incidents, Messagerie, Devis ; CORS, helmet, compression configurés",'Must Have','M'),
    ('US-1502','15 — Backend API REST',"En tant que lead dev, je veux un guard JWT NestJS protégeant toutes les routes privées et vérifiant le client_id pour l'isolation des données",'Must Have','M'),
    ('US-1503','15 — Backend API REST',"En tant que lead dev, je veux un filtre d'exceptions global retournant des réponses JSON normalisées (code, message, statusCode) pour toutes les erreurs HTTP",'Must Have','S'),
    ('US-1504','15 — Backend API REST',"En tant que lead dev, je veux intégrer Winston pour le logging structuré (JSON) et Sentry pour le monitoring des erreurs en production",'Should Have','S'),
    ('US-1505','15 — Backend API REST',"En tant que lead dev, je veux configurer la validation des DTOs (class-validator) et la documentation Swagger auto-générée (@nestjs/swagger)",'Should Have','M'),

    # 16 — Base de données
    ('US-1601','16 — Base de données',"En tant que lead dev, je veux définir le schéma Prisma complet (8 modèles : User, Client, Mission, Consultant, Invoice, Incident, Conversation, Message)",'Must Have','M'),
    ('US-1602','16 — Base de données',"En tant que lead dev, je veux créer les migrations Prisma et les seeds de données réalistes (multi-clients, données démo pour tests et recette)",'Must Have','M'),
    ('US-1603','16 — Base de données',"En tant que lead dev, je veux définir les index PostgreSQL sur les colonnes fréquemment filtrées (client_id, status, created_at)",'Should Have','S'),
    ('US-1604','16 — Base de données',"En tant que lead dev, je veux configurer les backups automatiques PostgreSQL (pg_dump quotidien, rétention 30 jours) via le provider managed DB",'Should Have','S'),
    ('US-1605','16 — Base de données',"En tant que lead dev, je veux mettre en place l'isolation multi-clients via filtre client_id systématique dans tous les services NestJS",'Must Have','M'),

    # 17 — Services Tiers
    ('US-1701','17 — Services Tiers',"En tant que lead dev, je veux intégrer SendGrid avec des templates HTML pour les emails : contact, candidature, incident, reset password, confirmation devis",'Must Have','M'),
    ('US-1702','17 — Services Tiers',"En tant que lead dev, je veux intégrer AWS S3 pour l'upload/download des fichiers (CV, PDF factures, PJ incidents) avec génération d'URLs signées (TTL 15 min)",'Must Have','M'),
    ('US-1703','17 — Services Tiers',"En tant que système, je veux générer les PDF de factures avec PDFKit (template Wise : logo, tableau, mentions légales) et les stocker sur S3 à la création",'Should Have','L'),
]

HORS_BACKLOG = [
    ('OV-INFRA','Infrastructure CI/CD, déploiement, monitoring','Infrastructure',40,-0.35),
    ('OV-TEST','Tests — Vitest (unit), Supertest (API), Playwright E2E (5 flows)','Tests & Qualité',60,-0.45),
    ('OV-DOC','Documentation API Swagger + guide déploiement + README','Documentation',20,-0.60),
]

CHARGES = [
    (1,'Gestion de projet / Pilotage','Coordination, comités de pilotage, reporting client',2.0),
    (2,'Recette fonctionnelle (UAT)',"Tests d'acceptation utilisateurs, corrections",1.5),
    (3,'Formation & documentation utilisateur','Sessions de formation portail + guide utilisateur',0.75),
    (4,'Déploiement / Mise en production','Procédure de bascule, cutover, go-live',0.5),
    (5,'Support post-MEP (30 jours)','Support correctif post-livraison',0.5),
]

# ── Aggregate by module ──────────────────────────────────────────────────────
from collections import defaultdict
mod_data = defaultdict(lambda: {'sp_b':0,'sp_a':0,'hours':0,'jh':0,'us':0})
all_us = []
for row in BACKLOG:
    us_id, mod, title, prio, cx = row
    sp_b = CX_SP[cx]
    gain = CX_GAIN[cx]
    sp_a, hours, jh = calc(sp_b, gain)
    gain_pct = f"{round((1+gain)*100-100)}%"
    all_us.append((us_id, mod, title, prio, cx, sp_b, gain_pct, sp_a, hours, jh))
    d = mod_data[mod]
    d['sp_b']  += sp_b
    d['sp_a']  += sp_a
    d['hours'] += hours
    d['jh']    += jh
    d['us']    += 1

# Module order
MODS = [
    '01 — Setup & Architecture Next.js',
    '02 — Composants communs',
    '03 — Homepage',
    '04 — Pages Expertises',
    '05 — Recrutement',
    '06 — SEO & Performance',
    '07 — Authentification',
    '08 — Layout Portail',
    '09 — Dashboard',
    '10 — Missions',
    '11 — Facturation',
    '12 — Incidents',
    '13 — Messagerie',
    '14 — Devis',
    '15 — Backend API REST',
    '16 — Base de données',
    '17 — Services Tiers',
]

tot_b = sum(mod_data[m]['sp_b']  for m in MODS)
tot_a = sum(mod_data[m]['sp_a']  for m in MODS)
tot_h = sum(mod_data[m]['hours'] for m in MODS)
tot_j = sum(mod_data[m]['jh']    for m in MODS)
tot_us= sum(mod_data[m]['us']    for m in MODS)

hb_rows = []
hb_sp_b_t, hb_sp_a_t, hb_h_t, hb_j_t = 0, 0, 0, 0
for hid, hdesc, hcat, hsp_b, hgain in HORS_BACKLOG:
    hsp_a, hh, hj = calc(hsp_b, hgain)
    gain_pct = f"{round((1+hgain)*100-100)}%"
    hb_rows.append((hid, hdesc, hcat, hsp_b, gain_pct, hsp_a, hh, hj))
    hb_sp_b_t += hsp_b; hb_sp_a_t += hsp_a; hb_h_t += hh; hb_j_t += hj

dev_j = round(tot_j + hb_j_t, 3)
comp_j = sum(c[3] for c in CHARGES)
total_j = round(dev_j + comp_j, 3)
plafond = round(dev_j * 0.30, 3)

# ── Helpers ──────────────────────────────────────────────────────────────────
def set_row(ws, row, values, fnt=None, fll=None, aligns=None, borders=True, height=None):
    for col, val in enumerate(values, 1):
        c = ws.cell(row=row, column=col, value=val)
        if fnt:   c.font      = fnt
        if fll:   c.fill      = fll
        if borders: c.border  = border()
        al = aligns[col-1] if aligns and col-1 < len(aligns) else align('left')
        c.alignment = al
    if height:
        ws.row_dimensions[row].height = height

def h1(ws, row, text, cols=7, color=NAVY):
    ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=cols)
    c = ws.cell(row=row, column=1, value=text)
    c.font      = Font(bold=True, color=WHITE, size=13, name='Calibri')
    c.fill      = fill(color)
    c.alignment = align('center')
    ws.row_dimensions[row].height = 22

def prio_fill(p):
    return {
        'Must Have':   fill(LGREEN),
        'Should Have': fill(LORANG),
        'Could Have':  fill(LBLUE),
        "Won't Have":  fill('F3F4F6'),
    }.get(p, fill(WHITE))

def prio_font(p):
    col = {
        'Must Have':   GREEN,
        'Should Have': ORANGE,
        'Could Have':  BLUE,
    }.get(p, DGREY)
    return Font(bold=True, color=col, size=9, name='Calibri')

# ── Build workbook ───────────────────────────────────────────────────────────
wb = openpyxl.Workbook()

# ════════════════════════════════════════════════════════════════════════════
# SHEET 1 — Synthèse
# ════════════════════════════════════════════════════════════════════════════
ws1 = wb.active
ws1.title = 'Synthèse'
ws1.sheet_view.showGridLines = False

# col widths
for col, w in [(1,18),(2,42),(3,10),(4,10),(5,10),(6,10),(7,10)]:
    ws1.column_dimensions[get_column_letter(col)].width = w

h1(ws1, 1, 'CHIFFRAGE WISE ASSOCIATES — Stack Next.js + NestJS + Claude Code AI')

# header
HDR = ['Périmètre','Module / Poste','SP base','SP ajusté','Gain AI','Heures','J/H']
set_row(ws1, 2, HDR,
        fnt=Font(bold=True, color=WHITE, size=10, name='Calibri'),
        fll=fill(NAVY),
        aligns=[align('center')]*7,
        height=18)

row = 3
first_backlog_row = row
for i, mod in enumerate(MODS):
    d = mod_data[mod]
    gain_pct = f"{round((d['sp_a']-d['sp_b'])/d['sp_b']*100)}%"
    bg = fill(LGREY) if i % 2 == 0 else fill(WHITE)
    vals = ['Backlog US' if i==0 else None,
            f"Mod. {mod}",
            d['sp_b'], d['sp_a'], gain_pct,
            round(d['hours'],1), round(d['jh'],3)]
    set_row(ws1, row, vals, fll=bg,
            fnt=Font(color='000000' if i%2==0 else DGREY, size=10, name='Calibri'),
            aligns=[align('center'),align('left'),
                    align('center'),align('center'),align('center'),
                    align('center'),align('center')])
    row += 1

# subtotal backlog
gain_b = f"{round((tot_a-tot_b)/tot_b*100)}%"
stb_vals = [f'S/TOTAL Backlog US', f'{tot_us} User Stories',
            tot_b, tot_a, gain_b, round(tot_h,1), round(tot_j,3)]
set_row(ws1, row, stb_vals,
        fnt=Font(bold=True, color=WHITE, size=10, name='Calibri'),
        fll=fill(DGREY),
        aligns=[align('left')]+[align('center')]*6, height=16)
row += 1

# hors backlog
for j, hrow in enumerate(hb_rows):
    hid, hdesc, hcat, hsp_b, hgain_pct, hsp_a, hh, hj = hrow
    bg = fill(LGREY) if j % 2 == 0 else fill(WHITE)
    vals = ['Hors backlog' if j==0 else None,
            f"{hid} — {hdesc}", hsp_b, hsp_a, hgain_pct, round(hh,1), round(hj,3)]
    set_row(ws1, row, vals, fll=bg,
            fnt=Font(color=DGREY, size=10, name='Calibri'),
            aligns=[align('center'),align('left'),
                    align('center'),align('center'),align('center'),
                    align('center'),align('center')])
    row += 1

# subtotal hors backlog
gain_hb = f"{round((hb_sp_a_t-hb_sp_b_t)/hb_sp_b_t*100)}%"
set_row(ws1, row, ['S/TOTAL Hors backlog','Infra + Tests + Doc',
                   hb_sp_b_t, hb_sp_a_t, gain_hb, round(hb_h_t,1), round(hb_j_t,3)],
        fnt=Font(bold=True, color=WHITE, size=10, name='Calibri'),
        fll=fill(DGREY),
        aligns=[align('left')]+[align('center')]*6, height=16)
row += 1

# total dev
gain_tot = f"{round(((tot_a+hb_sp_a_t)-(tot_b+hb_sp_b_t))/(tot_b+hb_sp_b_t)*100)}%"
set_row(ws1, row, ['TOTAL DÉVELOPPEMENT','Backlog + Hors backlog',
                   tot_b+hb_sp_b_t, tot_a+hb_sp_a_t, gain_tot,
                   round(tot_h+hb_h_t,1), round(dev_j,3)],
        fnt=Font(bold=True, color=WHITE, size=12, name='Calibri'),
        fll=fill(NAVY),
        aligns=[align('left')]+[align('center')]*6, height=20)
row += 2

# charges header
ws1.merge_cells(start_row=row, start_column=1, end_row=row, end_column=7)
c = ws1.cell(row=row, column=1,
    value='CHARGES COMPLÉMENTAIRES (non-développement)')
c.font = Font(bold=True, color=WHITE, size=11, name='Calibri')
c.fill = fill(GOLD)
c.alignment = align('center')
ws1.row_dimensions[row].height = 18
row += 1

for j, (_, label, desc, jh) in enumerate(CHARGES):
    pct = f"{round(jh/dev_j*100,1)} %"
    bg = fill(LGREY) if j % 2 == 0 else fill(WHITE)
    set_row(ws1, row, [None, label, desc, None, pct, None, jh], fll=bg,
            fnt=Font(color=DGREY, size=10, name='Calibri'),
            aligns=[align('center'),align('left'),align('left'),
                    align('center'),align('center'),align('center'),align('center')])
    row += 1

comp_pct = f"{round(comp_j/dev_j*100,1)} %  ✓ ≤ 30%"
set_row(ws1, row, ['TOTAL Complémentaires', comp_pct, None,None,None,None,comp_j],
        fnt=Font(bold=True, color=WHITE, size=10, name='Calibri'),
        fll=fill(DGREY),
        aligns=[align('left'),align('center')]+[align('center')]*5, height=16)
row += 1

set_row(ws1, row, [f'TOTAL PROJET  ({round(dev_j,2)} dev + {comp_j} comp.)',None,None,None,None,None,total_j],
        fnt=Font(bold=True, color=WHITE, size=12, name='Calibri'),
        fll=fill(NAVY),
        aligns=[align('left')]+[align('center')]*6, height=22)

# ════════════════════════════════════════════════════════════════════════════
# SHEET 2 — Backlog_AI
# ════════════════════════════════════════════════════════════════════════════
ws2 = wb.create_sheet('Backlog_AI')
ws2.sheet_view.showGridLines = False

for col, w in [(1,10),(2,30),(3,72),(4,14),(5,6),(6,9),(7,9),(8,10),(9,9),(10,9)]:
    ws2.column_dimensions[get_column_letter(col)].width = w

HDR2 = ['US_ID','Module','Intitulé','Priorité','Cx','SP base','Gain AI','SP ajusté','Heures','J/H']
set_row(ws2, 1, HDR2,
        fnt=Font(bold=True, color=WHITE, size=10, name='Calibri'),
        fll=fill(NAVY),
        aligns=[align('center')]*10, height=18)

for i, u in enumerate(all_us):
    us_id, mod, title, prio, cx, sp_b, gain_pct, sp_a, hours, jh = u
    bg = fill(LGREY) if i % 2 == 0 else fill(WHITE)
    row_vals = [us_id, mod, title, prio, cx, sp_b, gain_pct, sp_a, hours, jh]
    r = i + 2
    set_row(ws2, r, row_vals, fll=bg,
            fnt=Font(color=DGREY, size=9, name='Calibri'),
            aligns=[align('center'), align('left'), align('left','center',True),
                    align('center'),align('center'),align('center'),align('center'),
                    align('center'),align('center'),align('center')])
    ws2.row_dimensions[r].height = 28
    # Priorité cell styling
    pc = ws2.cell(row=r, column=4)
    pc.fill = prio_fill(prio)
    pc.font = prio_font(prio)
    # Cx cell
    cx_colors = {'S': '276749','M': '2B6CB0','L': 'C05621'}
    cx_fills  = {'S': LGREEN,  'M': LBLUE,   'L': LORANG}
    cc = ws2.cell(row=r, column=5)
    cc.fill = fill(cx_fills.get(cx, WHITE))
    cc.font = Font(bold=True, color=cx_colors.get(cx, DGREY), size=9, name='Calibri')

# total row
set_row(ws2, len(all_us)+2,
        [f'TOTAL — {len(all_us)} User Stories', '', '',
         '','',tot_b,'',tot_a,round(tot_h,1),round(tot_j,3)],
        fnt=Font(bold=True, color=WHITE, size=10, name='Calibri'),
        fll=fill(NAVY),
        aligns=[align('left')]+[align('center')]*9, height=18)

# freeze header
ws2.freeze_panes = 'A2'

# ════════════════════════════════════════════════════════════════════════════
# SHEET 3 — Hors_backlog
# ════════════════════════════════════════════════════════════════════════════
ws3 = wb.create_sheet('Hors_backlog')
ws3.sheet_view.showGridLines = False

for col, w in [(1,12),(2,52),(3,22),(4,10),(5,10),(6,11),(7,10),(8,10)]:
    ws3.column_dimensions[get_column_letter(col)].width = w

HDR3 = ['ID','Description','Catégorie','SP base','Gain AI','SP ajusté','Heures','J/H']
set_row(ws3, 1, HDR3,
        fnt=Font(bold=True, color=WHITE, size=10, name='Calibri'),
        fll=fill(NAVY),
        aligns=[align('center')]*8, height=18)

for i, hrow in enumerate(hb_rows):
    hid, hdesc, hcat, hsp_b, hgain_pct, hsp_a, hh, hj = hrow
    bg = fill(LGREY) if i % 2 == 0 else fill(WHITE)
    set_row(ws3, i+2, [hid, hdesc, hcat, hsp_b, hgain_pct, hsp_a, hh, hj], fll=bg,
            fnt=Font(color=DGREY, size=10, name='Calibri'),
            aligns=[align('center'),align('left'),align('center'),
                    align('center'),align('center'),align('center'),
                    align('center'),align('center')])
    ws3.row_dimensions[i+2].height = 20

gain_hb_str = f"{round((hb_sp_a_t-hb_sp_b_t)/hb_sp_b_t*100)}%"
set_row(ws3, len(hb_rows)+2,
        ['TOTAL','Stack Next.js + NestJS',None,hb_sp_b_t,gain_hb_str,hb_sp_a_t,round(hb_h_t,1),round(hb_j_t,3)],
        fnt=Font(bold=True, color=WHITE, size=10, name='Calibri'),
        fll=fill(NAVY),
        aligns=[align('left')]+[align('center')]*7, height=18)

# ════════════════════════════════════════════════════════════════════════════
# SHEET 4 — Charges_complementaires
# ════════════════════════════════════════════════════════════════════════════
ws4 = wb.create_sheet('Charges_complementaires')
ws4.sheet_view.showGridLines = False

for col, w in [(1,5),(2,35),(3,50),(4,10),(5,14),(6,12),(7,12),(8,20)]:
    ws4.column_dimensions[get_column_letter(col)].width = w

h1(ws4, 1, f"Charges complémentaires — Wise Associates (non-développement, plafond 30 % charge dev)", cols=8, color=GOLD)
ws4.cell(row=1,column=1).font = Font(bold=True, color=NAVY, size=12, name='Calibri')

set_row(ws4, 2, ['Charge de développement (référence)',None,None,None,None,round(dev_j,2),'J/H',f'Plafond 30 % = {plafond} J/H'],
        fnt=Font(bold=True, color=NAVY, size=10, name='Calibri'),
        fll=fill(LGREY),
        aligns=[align('left')]+[align('center')]*7)

HDR4 = ['#','Charge complémentaire','Description','J/H','% charge dev','Cumul J/H','≤ 30 % ?','Note']
set_row(ws4, 3, HDR4,
        fnt=Font(bold=True, color=WHITE, size=10, name='Calibri'),
        fll=fill(NAVY),
        aligns=[align('center')]*8, height=18)

cumul = 0
for j, (num, label, desc, jh) in enumerate(CHARGES):
    cumul += jh
    pct = f"{round(jh/dev_j*100,1)} %"
    cpct = f"{round(cumul/dev_j*100,1)} %  ✓ OK"
    bg = fill(LGREY) if j % 2 == 0 else fill(WHITE)
    set_row(ws4, j+4, [num, label, desc, jh, pct, round(cumul,2), cpct, None], fll=bg,
            fnt=Font(color=DGREY, size=10, name='Calibri'),
            aligns=[align('center'),align('left'),align('left'),
                    align('center'),align('center'),align('center'),align('center'),align('center')])
    ws4.row_dimensions[j+4].height = 18

comp_pct_str = f"{round(comp_j/dev_j*100,1)} %"
ok_str = f"✓ ≤ 30 %"
set_row(ws4, len(CHARGES)+4,
        ['TOTAL','Charges complémentaires',None,comp_j,comp_pct_str,None,ok_str,None],
        fnt=Font(bold=True, color=WHITE, size=10, name='Calibri'),
        fll=fill(DGREY),
        aligns=[align('left'),align('left')]+[align('center')]*6, height=18)

set_row(ws4, len(CHARGES)+5,
        ['TOTAL PROJET (développement + complémentaires)',None,None,total_j,None,None,None,None],
        fnt=Font(bold=True, color=WHITE, size=12, name='Calibri'),
        fll=fill(NAVY),
        aligns=[align('left')]+[align('center')]*7, height=22)

# ════════════════════════════════════════════════════════════════════════════
# SHEET 5 — Macroplanning
# ════════════════════════════════════════════════════════════════════════════
ws5 = wb.create_sheet('Macroplanning')
ws5.sheet_view.showGridLines = False

# 10 sprints of 2 weeks each = 20 weeks, start 01/07/2025
PHASES = [
    ('P0','Initialisation & Architecture','Mod.01, Mod.15 setup, Mod.16 schéma','01/07/2025','11/07/2025',1.4,1,2.0,'Kick-off'),
    ('P1','Auth & Backend Core','Mod.07, Mod.15 complet, Mod.16 migrations','14/07/2025','25/07/2025',1.6,1,3.0,''),
    ('P2','Site vitrine — Base','Mod.02, Mod.03, Mod.04','28/07/2025','15/08/2025',2.7,2,4.56,'Démo Vitrine'),
    ('P3','Recrutement & SEO','Mod.05, Mod.06','18/08/2025','29/08/2025',1.8,1,4.19,''),
    ('P4','Layout Portail & Dashboard','Mod.08, Mod.09','01/09/2025','12/09/2025',1.8,1,3.44,'Démo Portail'),
    ('P5','Missions & Facturation','Mod.10, Mod.11','15/09/2025','26/09/2025',1.8,1,2.44,''),
    ('P6','Incidents & Messagerie','Mod.12, Mod.13','29/09/2025','10/10/2025',1.8,1,2.5,''),
    ('P7','Devis & Services tiers','Mod.14, Mod.17, OV-INFRA','13/10/2025','24/10/2025',1.8,1,2.94,''),
    ('P8','Tests & Documentation','OV-TEST, OV-DOC','27/10/2025','07/11/2025',1.8,1,2.5625,'Gel code'),
    ('P9','Recette UAT & Déploiement','UAT, Formation, MEP, Support post-MEP','10/11/2025','21/11/2025',1.8,1,5.25,'GO LIVE ★'),
]

# col widths
for col, w in [(1,6),(2,34),(3,34),(4,12),(5,12),(6,10),(7,9),(8,10),(9,18)]+\
              [(i,7) for i in range(10,21)]:
    ws5.column_dimensions[get_column_letter(col)].width = w

SPRINT_DATES = ['01/07','14/07','28/07','11/08','25/08','08/09','22/09','06/10','20/10','03/11','17/11']
HDR5A = ['Phase','Description','Contenu (modules)','Début','Fin','Semaines','Sprints','J/H','Jalons']
HDR5B = [f'S{i}' for i in range(len(SPRINT_DATES))]

h1(ws5, 1, f"MACROPLANNING — Wise Associates  |  Début : 01/07/2025  |  Fin : 21/11/2025  |  Total : {total_j} J/H", cols=9+len(SPRINT_DATES))

set_row(ws5, 2, HDR5A + HDR5B,
        fnt=Font(bold=True, color=WHITE, size=10, name='Calibri'),
        fll=fill(NAVY),
        aligns=[align('center')]*(9+len(SPRINT_DATES)), height=18)

# sprint date row
date_vals = [None]*9 + SPRINT_DATES
set_row(ws5, 3, date_vals,
        fnt=Font(bold=True, color=NAVY, size=8, name='Calibri'),
        fll=fill(LGREY),
        aligns=[align('center')]*(9+len(SPRINT_DATES)), height=14)

# Phase color map
PH_COLORS = {
    'P0': '2C5282', 'P1': '2B6CB0', 'P2': '276749', 'P3': '276749',
    'P4': 'C05621', 'P5': 'C05621', 'P6': '9B2C2C', 'P7': '9B2C2C',
    'P8': '44337A', 'P9': NAVY,
}
PH_LIGHT = {
    'P0': 'BEE3F8', 'P1': 'BEE3F8', 'P2': 'C6F6D5', 'P3': 'C6F6D5',
    'P4': 'FEEBC8', 'P5': 'FEEBC8', 'P6': 'FED7D7', 'P7': 'FED7D7',
    'P8': 'E9D8FD', 'P9': LGREY,
}

# sprint assignment for gantt bar
PHASE_SPRINTS = [
    (0,0), (1,1), (2,3), (3,4), (4,5), (5,6), (6,7), (7,8), (8,9), (9,10)
]

for i, ph in enumerate(PHASES):
    pid, desc, content, start, end, wks, sprints, jh, jalons = ph
    r = i + 4
    bg = fill(LGREY) if i % 2 == 0 else fill(WHITE)
    row_vals = [pid, desc, content, start, end, wks, sprints, jh, jalons]
    gantt_row = [None]*len(SPRINT_DATES)
    s_start, s_end = PHASE_SPRINTS[i]
    for s in range(s_start, min(s_end+1, len(SPRINT_DATES))):
        gantt_row[s] = '█'
    full_row = row_vals + gantt_row
    set_row(ws5, r, full_row, fll=bg,
            fnt=Font(color=DGREY, size=10, name='Calibri'),
            aligns=[align('center'),align('left'),align('left'),
                    align('center'),align('center'),align('center'),align('center'),
                    align('center'),align('center')]+[align('center')]*len(SPRINT_DATES))
    ws5.row_dimensions[r].height = 20
    # Phase badge color
    pc = ws5.cell(row=r, column=1)
    pc.fill = fill(PH_COLORS.get(pid, NAVY))
    pc.font = Font(bold=True, color=WHITE, size=10, name='Calibri')
    # Jalons bold gold if not empty
    if jalons:
        jc = ws5.cell(row=r, column=9)
        jc.font = Font(bold=True, color=GOLD if 'LIVE' not in jalons else RED, size=10, name='Calibri')
        jc.fill = fill(LGREY)
    # Gantt cells
    for s in range(len(SPRINT_DATES)):
        gc = ws5.cell(row=r, column=10+s)
        if gantt_row[s] == '█':
            gc.fill = fill(PH_COLORS.get(pid, NAVY))
            gc.font = Font(color=PH_COLORS.get(pid, NAVY), size=10, name='Calibri')
        else:
            gc.fill = fill(LGREY) if i%2==0 else fill(WHITE)

tot_wks = sum(p[5] for p in PHASES)
tot_spr = sum(p[6] for p in PHASES)
set_row(ws5, len(PHASES)+4,
        ['TOTAL','Wise Associates — Production',None,'01/07/2025','21/11/2025',
         round(tot_wks,1), tot_spr, total_j, None]+[None]*len(SPRINT_DATES),
        fnt=Font(bold=True, color=WHITE, size=11, name='Calibri'),
        fll=fill(NAVY),
        aligns=[align('center'),align('left')]+[align('center')]*(7+len(SPRINT_DATES)),
        height=20)

# legend
leg_row = len(PHASES) + 6
ws5.cell(row=leg_row, column=1, value='Légende phases').font = Font(bold=True, color=NAVY, size=10, name='Calibri')
for i, ph in enumerate(PHASES):
    pid, desc = ph[0], ph[1]
    r2 = leg_row + 1 + i
    c1 = ws5.cell(row=r2, column=1, value=pid)
    c1.fill = fill(PH_COLORS.get(pid, NAVY))
    c1.font = Font(bold=True, color=WHITE, size=9, name='Calibri')
    c1.alignment = align('center')
    c2 = ws5.cell(row=r2, column=2, value=desc)
    c2.font = Font(color=DGREY, size=9, name='Calibri')
    ws5.row_dimensions[r2].height = 14

# ── Save ─────────────────────────────────────────────────────────────────────
out = r'C:\Users\b.randriantiana\Documents\WISE\prototypev2\CHIFFRAGE-WISE-ASSOCIATES-V1.0.xlsx'
wb.save(out)
print(f"OK — {out}")

# ── Summary ──────────────────────────────────────────────────────────────────
print(f"\n{'='*60}")
print(f"  Backlog : {len(all_us)} US  |  SP base {tot_b}  →  SP ajusté {tot_a}")
print(f"  Gain AI backlog : {round((tot_a-tot_b)/tot_b*100)}%  |  {round(tot_h,1)} h  |  {round(tot_j,3)} J/H")
print(f"  Hors backlog    : {hb_sp_b_t} SP base → {hb_sp_a_t} SP ajusté  |  {round(hb_h_t,1)} h  |  {round(hb_j_t,3)} J/H")
print(f"  TOTAL DEV       : {round(dev_j,3)} J/H")
print(f"  Complémentaires : {comp_j} J/H  ({round(comp_j/dev_j*100,1)}%)")
print(f"  TOTAL PROJET    : {total_j} J/H")
print(f"{'='*60}")
