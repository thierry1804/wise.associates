# Wise Associates — Spécifications Techniques

**Version** : 1.0  
**Date** : Mai 2025  
**Statut** : Base de chiffrage — prototype validé  

---

## 1. Stack Technologique

### 1.1 Frontend (prototype & production)

| Couche | Technologie | Version | Rôle |
|---|---|---|---|
| Framework UI | React | 18.x | Composants, état, rendu |
| Langage | TypeScript | 5.x | Typage statique |
| Build tool | Vite | 5.x | Dev server, bundling |
| Routing | React Router DOM | 6.x | Navigation SPA |
| Styling | Tailwind CSS | 3.x | Utilitaires CSS |
| Animations | Framer Motion | 12.x | Transitions, reveals |
| Scroll fluide | Lenis | 1.3.x | Smooth scroll natif |
| Icônes | Lucide React | latest | SVG icons |
| Police | Bricolage Grotesque | variable | Google Fonts (variable font) |

### 1.2 Backend (production — à construire)

> Le prototype est 100% frontend statique. La production nécessite un backend complet.

**Option recommandée — Architecture découplée :**

| Couche | Technologie recommandée | Alternatives |
|---|---|---|
| API | Node.js + Express ou NestJS | Python FastAPI, Go Gin |
| Base de données principale | PostgreSQL | MySQL |
| ORM | Prisma (si Node) | SQLAlchemy (si Python) |
| Authentification | Auth0 ou JWT maison | Keycloak, Supabase Auth |
| Stockage fichiers | AWS S3 | Azure Blob, Cloudflare R2 |
| Email | SendGrid ou Resend | AWS SES, Brevo |
| Temps réel (messagerie) | Socket.IO ou Ably | Pusher |
| Cache | Redis | Upstash |

### 1.3 Infrastructure (production)

| Service | Usage | Option |
|---|---|---|
| Hébergement frontend | CDN + SSR | Vercel, Netlify, Cloudflare Pages |
| Hébergement backend | Conteneurs | Railway, Render, AWS ECS |
| Base de données | Managed PostgreSQL | Supabase, Neon, AWS RDS |
| DNS & CDN | Performance globale | Cloudflare |
| Monitoring | Erreurs, perf | Sentry, Datadog |
| CI/CD | Déploiements automatiques | GitHub Actions |

---

## 2. Architecture Applicative

### 2.1 Structure du projet (prototype actuel)

```
prototypev2/
├── src/
│   ├── App.tsx                    # Router principal, AnimatePresence
│   ├── main.tsx                   # Point d'entrée React
│   ├── components/                # Composants du site vitrine
│   │   ├── Navbar.tsx             # Navigation principale + dropdowns
│   │   ├── Footer.tsx             # Footer avec colonnes de liens
│   │   ├── Hero.tsx               # Section hero homepage
│   │   ├── Expertises.tsx         # Grille des 4 expertises
│   │   ├── About.tsx              # Section à propos
│   │   ├── Publications.tsx       # Liste articles
│   │   ├── Recrutement.tsx        # Teaser offres d'emploi
│   │   ├── Contact.tsx            # Formulaire de contact
│   │   └── SmoothScroll.tsx       # Wrapper Lenis
│   ├── pages/                     # Pages route dédiées
│   │   ├── ExpertisePage.tsx      # /expertises/:slug
│   │   ├── RecrutementPage.tsx    # /recrutement
│   │   ├── OffrePage.tsx          # /recrutement/offres/:id
│   │   └── CandidaturePage.tsx    # /recrutement/candidature
│   ├── portal/                    # Espace client (portail)
│   │   ├── PortalApp.tsx          # Layout shell portail
│   │   ├── PortalContext.tsx      # State global portail (section, toasts)
│   │   ├── components/
│   │   │   ├── Sidebar.tsx        # Navigation portail (fixe, w-64)
│   │   │   ├── Topbar.tsx         # Barre haute portail (h-16)
│   │   │   └── ToastStack.tsx     # Système de notifications
│   │   └── sections/
│   │       ├── Dashboard.tsx      # Tableau de bord
│   │       ├── Missions.tsx       # Suivi missions
│   │       ├── Facturation.tsx    # Factures & justificatifs
│   │       ├── Incidents.tsx      # Déclaration & suivi incidents
│   │       ├── Messagerie.tsx     # Chat client-conseiller
│   │       └── Devis.tsx          # Simulateur & souscription
│   ├── data/                      # Données statiques (remplacées par API)
│   │   ├── expertises.ts          # 4 expertises avec contenu éditorial
│   │   ├── offers.ts              # 6 offres d'emploi
│   │   └── portalData.ts          # Données portail (missions, factures, etc.)
│   ├── lib/
│   │   └── motion.ts              # Variants Framer Motion partagés
│   └── hooks/
│       └── useReveal.ts           # Hook Intersection Observer (legacy)
├── public/
├── index.html
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

### 2.2 Architecture de production (cible)

```
┌─────────────────────────────────────────────────────────┐
│                     CLIENT (Browser)                     │
│  React SPA — Vite/React + TypeScript + Tailwind          │
│  Routing : React Router DOM                              │
└───────────────────────┬─────────────────────────────────┘
                        │ HTTPS / REST / WebSocket
┌───────────────────────▼─────────────────────────────────┐
│                  API Gateway / Backend                    │
│  Node.js (NestJS recommandé) ou Python (FastAPI)         │
│  ├── Auth Service (JWT + refresh)                        │
│  ├── Missions API                                        │
│  ├── Facturation API                                     │
│  ├── Incidents API                                       │
│  ├── Messagerie (REST + WebSocket)                       │
│  ├── Devis / Leads API                                   │
│  └── File Service (S3 signed URLs)                       │
└───────────┬───────────────────┬────────────────────────┘
            │                   │
┌───────────▼──────┐   ┌────────▼─────────────────────────┐
│   PostgreSQL     │   │   Services Tiers                  │
│   Base de données│   │   ├── SendGrid (email)            │
│                  │   │   ├── S3 (stockage PDF/CV)        │
└──────────────────┘   │   ├── Socket.IO (temps réel)      │
                        │   ├── Stripe/GoCardless (paiement)│
                        │   └── Sentry (monitoring)         │
                        └───────────────────────────────────┘
```

---

## 3. Composants Clés & Responsabilités

### 3.1 Site Vitrine

#### Navbar
- État `scrolled` : `window.scrollY > 24`, event listener passif
- Dropdowns : `activeDropdown` state + timer ref (120ms) pour éviter les fermetures intempestives
- Mobile : état `mobileExpanded` pour l'accordéon
- Logo : image avec container blanc sur fond transparent, direct sur fond blanc

#### Routing & Transitions de pages
- `AnimatePresence mode="wait"` sur `<Routes>` avec `key={location.pathname}`
- Variants : `initial: { opacity: 0 }`, `animate: { opacity: 1, duration: 0.35 }`, `exit: { opacity: 0, duration: 0.2 }`
- `SmoothScroll` (Lenis) wrappé autour de toutes les routes

#### Animations de révélation (scroll)
- `whileInView` Framer Motion avec `VIEWPORT = { once: true, margin: '-80px 0px' }`
- Variants partagés dans `src/lib/motion.ts` : `fadeUp`, `slideLeft`, `slideRight`, `staggerContainer`
- `EASE_EXPO = [0.16, 1, 0.3, 1]` pour toutes les courbes d'animation

### 3.2 Portail

#### PortalContext (état global portail)
```typescript
type SectionId = 'dashboard' | 'missions' | 'facturation' | 'incidents' | 'messagerie' | 'devis';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

// Expose : section, setSection, toasts, addToast, removeToast, sidebarOpen, setSidebarOpen
```

#### Layout portail
- Sidebar : `fixed left-0 top-0 h-full w-64` (desktop), drawer overlay (mobile)
- Topbar : `fixed top-0 left-0 right-0 h-16 lg:pl-64`
- Main content : `lg:pl-64 pt-16`, padding interne `p-5 lg:p-8`
- Transitions de section : `AnimatePresence mode="wait"` avec `key={section}`

#### Pattern skeleton loader
```typescript
// Dans chaque section du portail :
const [loading, setLoading] = useState(true);
useEffect(() => {
  const t = setTimeout(() => setLoading(false), 300);
  return () => clearTimeout(t);
}, []);
// En production : remplacer par le vrai état de chargement API
```

#### Simulateur Devis (calcul réactif)
```typescript
// Calcul déclenché à chaque changement de paramètre via useEffect
useEffect(() => {
  const rate = seniorityRates[simSeniority];
  const days = durations[simDuration].days;
  const factor = domainFactors[simDomain] ?? 1;
  const base = rate * days * factor;
  setSimResult({ min: Math.round(base * 0.9), max: Math.round(base * 1.1) });
}, [simDomain, simDuration, simSeniority]);
```

---

## 4. Modèles de Données

### 4.1 Données actuelles (TypeScript statique)

#### Expertise
```typescript
interface Expertise {
  slug: string;          // URL slug
  title: string;
  icon: LucideIcon;
  tagline: string;
  description: string;
  tags: string[];        // Tags réglementaires
  intro: string;
  services: { title: string; description: string }[];
  frameworks: string[];  // Cadres réglementaires
  cta: string;
}
```

#### Offre d'emploi
```typescript
interface Offer {
  id: string;
  role: string;
  level: 'Junior' | 'Senior' | 'Manager' | 'Director';
  department: 'Risk & Finance' | 'Compliance' | 'Data Management' | 'Digital Transformation';
  location: string;
  type: 'CDI' | 'Stage' | 'Alternance';
  posted: string;
  summary: string;
  missions: string[];
  profile: string[];
  skills: string[];
}
```

#### Mission (portail)
```typescript
interface Mission {
  ref: string;           // Ex : WISE-2025-001
  title: string;
  domain: string;
  consultant: string;
  status: 'En cours' | 'Terminée' | 'Suspendue';
  startDate: string;
  endDate: string;
  budget: number;        // En euros HT
  progress: number;      // 0–100
  description: string;
}
```

#### Facture
```typescript
interface Invoice {
  ref: string;           // Ex : FAC-2025-012
  mission: string;       // Ref mission
  amount: number;        // En euros HT
  issued: string;        // Date d'émission
  due: string;           // Date d'échéance
  status: 'Payée' | 'En attente' | 'En retard';
}
```

#### Incident
```typescript
interface Incident {
  ref: string;           // Ex : INC-2025-003
  mission: string;
  type: string;
  date: string;
  status: 'Ouvert' | "En cours d'analyse" | 'Résolu';
  urgency: 'Low' | 'Medium' | 'High';
  description: string;
  timeline: { date: string; action: string; person: string }[];
}
```

#### Conversation / Message
```typescript
interface ChatMessage {
  id: number;
  from: 'client' | 'advisor';
  text: string;
  time: string;
}

interface Conversation {
  id: string;
  advisor: string;
  role: string;
  avatar: string;        // Initiales
  unread: number;
  lastMessage: string;
  lastTime: string;
  messages: ChatMessage[];
}
```

### 4.2 Schéma base de données (production — cible PostgreSQL)

```sql
-- Utilisateurs & authentification
users (id, email, password_hash, role, created_at, last_login)
clients (id, user_id FK, name, org, org_siret, job_title, phone)

-- Missions
missions (id, ref UNIQUE, title, domain, status, start_date, end_date, budget, progress, description, client_id FK, consultant_id FK)
consultants (id, name, role, email, avatar_initials)

-- Facturation
invoices (id, ref UNIQUE, mission_id FK, amount_ht, issued_at, due_at, status, pdf_url)
documents (id, name, type, date, mission_id FK, client_id FK, file_url)

-- Incidents
incidents (id, ref UNIQUE, mission_id FK, type, description, urgency, status, declared_at)
incident_timeline (id, incident_id FK, action, person, occurred_at)

-- Messagerie
conversations (id, client_id FK, advisor_id FK)
messages (id, conversation_id FK, from_role, text, sent_at, read_at)

-- Devis & leads
devis_requests (id, client_id FK, domain, duration, seniority, budget_estimate, description, societe, siret, contact_name, contact_email, status, created_at)
```

---

## 5. API REST (production — endpoints à implémenter)

### Authentification
```
POST   /api/auth/login              # email + password → JWT
POST   /api/auth/logout
POST   /api/auth/refresh            # refresh token → nouveau JWT
POST   /api/auth/forgot-password
POST   /api/auth/reset-password
GET    /api/auth/me                 # profil utilisateur connecté
```

### Missions
```
GET    /api/missions                # Liste (filtre: status)
GET    /api/missions/:id            # Détail
PATCH  /api/missions/:id            # Modifier (domain, budget, end_date)
GET    /api/missions/:id/documents  # Livrables téléchargeables
```

### Facturation
```
GET    /api/invoices                # Liste des factures du client
GET    /api/invoices/:id/download   # URL signée S3 du PDF
POST   /api/invoices/:id/pay        # Initier paiement (→ PSP)
GET    /api/documents               # Justificatifs
GET    /api/documents/:id/download
```

### Incidents
```
GET    /api/incidents               # Liste
POST   /api/incidents               # Déclarer (multipart/form-data pour PJ)
GET    /api/incidents/:id           # Détail + timeline
```

### Messagerie
```
GET    /api/conversations           # Liste avec derniers messages + unread count
GET    /api/conversations/:id/messages  # Messages d'une conversation
POST   /api/conversations/:id/messages  # Envoyer un message
PATCH  /api/messages/:id/read       # Marquer comme lu
WS     /ws/conversations/:id        # Canal WebSocket temps réel
```

### Devis
```
POST   /api/devis                   # Soumettre une demande
```

### Contact & Recrutement (site vitrine)
```
POST   /api/contact                 # Formulaire de contact → email
POST   /api/candidatures            # Candidature spontanée (multipart)
POST   /api/candidatures/:offre_id  # Candidature sur offre spécifique
```

---

## 6. Configuration Tailwind CSS

### 6.1 Palette de couleurs (obligatoire — ne pas modifier)

```javascript
// tailwind.config.js
colors: {
  navy: {
    600: '#1A2B5F',   // Couleur principale
    700: '#162453',   // Hover
    900: '#0F1A3E',   // Fond footer / sidebar
  },
  gold: {
    DEFAULT: '#D4A843',  // Accent principal
    400: '#DFB85A',      // Hover gold
  },
  // Blanc : white (#FFFFFF)
  // Fond clair : #F5F6FA
}
```

### 6.2 Extensions CSS personnalisées utilisées

- `bg-white/92`, `bg-gold/15`, `border-gold/30` : opacités sur couleurs custom
- `text-white/40`, `text-white/60` : opacités texte
- `accent-gold` : couleur du slider range natif
- Classes de filtre : `brightness-0`, `invert` (logo sur fond sombre)

---

## 7. Animations & Motion

### 7.1 Variants partagés (`src/lib/motion.ts`)

```typescript
export const EASE_EXPO = [0.16, 1, 0.3, 1];   // Courbe expo-out
export const VIEWPORT = { once: true, margin: '-80px 0px' };

export const fadeUp    // opacity 0→1 + y 28→0, 650ms
export const slideLeft  // opacity 0→1 + x -36→0, 700ms
export const slideRight // opacity 0→1 + x 36→0, 700ms
export const staggerContainer(stagger, delay)   // staggerChildren
```

### 7.2 Transitions de page

- Durée entrée : 350ms / sortie : 200ms
- `AnimatePresence mode="wait"` — attend la sortie avant d'animer l'entrée
- Key : `location.pathname`

### 7.3 Lenis (smooth scroll)

```typescript
new Lenis({ lerp: 0.08, smoothWheel: true })
// RAF loop manuel (requestAnimationFrame)
// Compatible avec Framer Motion whileInView
```

### 7.4 Dropdowns Navbar

- Variantes : `hidden` (opacity 0, y -8, scale 0.97) → `show` (opacity 1, y 0, scale 1)
- Durée : 220ms entrée / 150ms sortie
- Stagger sur les items : 40ms

### 7.5 Transitions de section portail

- `AnimatePresence mode="wait"` avec `key={section}`
- opacity + y 10→0 entrée, opacity + y 0→-8 sortie

---

## 8. Gestion des Formulaires

### 8.1 Pattern de validation (prototype)

Validation manuelle côté client avec état d'erreurs par champ :

```typescript
const [errors, setErrors] = useState<Record<string, string>>({});

const validate = () => {
  const e: Record<string, string> = {};
  if (!field.trim()) e.field = 'Requis';
  return e;
};

// Blocage si erreurs, affichage inline sous le champ
```

### 8.2 Production recommandée

- **React Hook Form** + **Zod** pour la validation déclarative
- Validations communes : email (RFC), IBAN (algorithme Luhn), SIRET (13 chiffres + clé)
- Upload fichiers : validation MIME type + taille max (5 Mo PDF, 10 Mo CV)

---

## 9. Sécurité (production)

### 9.1 Authentification & autorisation

- JWT access token (15 min) + refresh token (7 jours, httpOnly cookie)
- Vérification du client_id sur chaque requête API (un client ne voit que ses données)
- Rôles : `client`, `consultant`, `admin` (pas implémenté en V1 mais structuré)

### 9.2 Protection des données

- Pas de stockage de données bancaires en base (délégué au PSP)
- PDF et fichiers accessibles uniquement via URLs signées (expiration 15 min)
- RGPD : consentement cookies, droit à l'effacement, données chiffrées au repos

### 9.3 Sécurité web

- CORS configuré (origines autorisées explicites)
- Rate limiting : 5 tentatives/min sur `/auth/login`
- CSP headers (Content Security Policy)
- Sanitisation des inputs côté serveur (prévention XSS, injection)
- `helmet.js` ou équivalent sur le serveur Node

---

## 10. Performance & SEO

### 10.1 Frontend

- Code splitting automatique par route (Vite + React lazy)
- Images : WebP, lazy loading natif (`loading="lazy"`)
- Fonts : `font-display: swap`, preload de Bricolage Grotesque
- Tailwind CSS : purge automatique des classes inutilisées (build)
- Bundle cible : < 300 Ko gzippé (hors images)

### 10.2 SEO Site vitrine

| Élément | Implémentation |
|---|---|
| Balises meta | Par page (titre unique + description) |
| OG tags | Pour partage social (LinkedIn notamment) |
| Schema.org | `Organization`, `JobPosting` pour les offres |
| Sitemap | Généré automatiquement (Vite plugin ou SSR) |
| URL structure | `/expertises/risks-finance`, `/recrutement/offres/:id` |
| SSR / SSG | Recommandé pour le SEO (Next.js ou Astro en production) |

---

## 11. Recommandations pour la Production

### 11.1 Migration vers Next.js (recommandée)

Le prototype actuel est une SPA React pure (Vite). Pour la production, Next.js est recommandé pour :
- **SEO** : Server-Side Rendering / Static Generation des pages vitrine
- **Performance** : optimisation images automatique (`next/image`)
- **API Routes** : backend léger intégré (ou séparé selon la charge)
- **App Router** : layouts partagés, streaming

### 11.2 CMS pour le contenu éditorial (optionnel)

Les expertises et publications sont actuellement hardcodées. En production :
- **Contentful** ou **Sanity** pour les textes (expertise, publications, offres)
- API REST/GraphQL consommée par le frontend
- Permet aux équipes Wise de mettre à jour le contenu sans déploiement

### 11.3 Monitoring

```
Sentry          → erreurs JS frontend + backend
Datadog / Grafana → métriques API, temps de réponse
Hotjar / PostHog  → analytics comportemental (heatmaps, funnels)
Uptime Robot      → monitoring disponibilité
```

---

## 12. Environnements

| Environnement | Usage | URL cible |
|---|---|---|
| `local` | Développement | `localhost:5173` |
| `staging` | Recette / validation client | `staging.wise-associates.fr` |
| `production` | Live | `wise-associates.fr` + `app.wise-associates.fr` |

### Variables d'environnement (production)

```bash
# Frontend
VITE_API_URL=https://api.wise-associates.fr
VITE_WS_URL=wss://api.wise-associates.fr

# Backend
DATABASE_URL=postgresql://...
JWT_SECRET=...
JWT_REFRESH_SECRET=...
AWS_S3_BUCKET=...
AWS_ACCESS_KEY_ID=...
SENDGRID_API_KEY=...
STRIPE_SECRET_KEY=...         # Si paiement en ligne
SENTRY_DSN=...
```

---

## 13. Estimations de Complexité (par module)

> Base pour chiffrage — complexité relative, hors design (déjà réalisé en prototype)

| Module | Complexité | Commentaire |
|---|---|---|
| **Site vitrine — intégration** | Faible | Prototype validé, migration Next.js |
| **Site vitrine — SEO/perf** | Moyen | SSR, meta dynamiques, Schema.org |
| **Formulaire de contact (réel)** | Faible | SMTP + validation |
| **Candidatures (réel)** | Moyen | Upload S3, email, ATS optionnel |
| **Auth (login/logout/reset)** | Moyen | JWT, email reset, session |
| **Portail — Missions** | Moyen | CRUD + téléchargement PDF réel |
| **Portail — Facturation** | Élevé | Génération PDF, intégration PSP |
| **Portail — Incidents** | Moyen | CRUD + upload PJ + emails |
| **Portail — Messagerie temps réel** | Élevé | WebSocket, notifications push |
| **Portail — Devis** | Faible | Formulaire → email/CRM |
| **Back-office Wise (admin)** | Élevé | Hors scope V1 |
| **Infrastructure & DevOps** | Moyen | CI/CD, HTTPS, monitoring, backups |
| **Tests (unit + E2E)** | Moyen | Vitest + Playwright |
