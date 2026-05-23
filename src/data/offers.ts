export type OfferLevel = 'Junior' | 'Senior' | 'Manager' | 'Director';
export type OfferDept = 'Risk & Finance' | 'Compliance' | 'Data Management' | 'Digital Transformation';
export type OfferType = 'CDI' | 'Stage' | 'Alternance';

export interface Offer {
  id: string;
  role: string;
  level: OfferLevel;
  department: OfferDept;
  location: string;
  type: OfferType;
  posted: string;
  summary: string;
  missions: string[];
  profile: string[];
  skills: string[];
}

export const offers: Offer[] = [
  {
    id: 'consultant-risk-senior',
    role: 'Consultant Risk & Finance',
    level: 'Senior',
    department: 'Risk & Finance',
    location: 'Paris',
    type: 'CDI',
    posted: 'Mai 2025',
    summary:
      'Intégrez notre practice Risk & Finance pour accompagner les grandes banques et assureurs dans leurs projets réglementaires et de modélisation des risques.',
    missions: [
      'Piloter des missions de conseil en gestion des risques (marché, crédit, liquidité, opérationnel)',
      'Accompagner les clients dans la mise en conformité avec les exigences Bâle IV, CRR3 et FRTB',
      'Contribuer à la modélisation et validation de modèles de risque (IRB, SA-CCR, IRRBB)',
      'Rédiger des livrables de qualité et animer des comités de pilotage client',
      'Participer au développement commercial et à la rédaction de propositions',
    ],
    profile: [
      'Formation Bac+5 Grande École ou université (finance, mathématiques, ingénierie)',
      '5 à 8 ans d\'expérience en cabinet de conseil ou en banque (risk management)',
      'Solide maîtrise des réglementations prudentielles européennes (CRR/CRD, BCBS)',
      'Capacité à gérer des projets complexes de manière autonome',
      'Excellent relationnel et forte culture du résultat',
    ],
    skills: ['Bâle IV', 'CRR3', 'FRTB', 'IRRBB', 'VaR / ES', 'Python', 'Excel avancé', 'PowerPoint'],
  },
  {
    id: 'manager-compliance',
    role: 'Chef de Projet Compliance',
    level: 'Manager',
    department: 'Compliance',
    location: 'Paris',
    type: 'CDI',
    posted: 'Avril 2025',
    summary:
      'Rejoignez notre équipe Compliance pour piloter des projets de mise en conformité réglementaire pour des institutions financières françaises et internationales.',
    missions: [
      'Manager des projets de conformité réglementaire (LCB-FT, DORA, MiCA, EMIR)',
      'Encadrer une équipe de consultants juniors et intermédiaires',
      'Réaliser des analyses d\'impact réglementaire et des gap analyses',
      'Animer des formations et des ateliers de sensibilisation client',
      'Contribuer à la veille réglementaire et aux publications Wise',
    ],
    profile: [
      'Formation Bac+5 droit, finance ou gestion des risques',
      '6 à 10 ans d\'expérience en compliance bancaire ou en conseil',
      'Très bonne maîtrise du cadre réglementaire européen (DORA, MiCA, LCB-FT)',
      'Expérience du management d\'équipe et de la relation client senior',
      'Bilingue français/anglais, l\'arabe est un plus',
    ],
    skills: ['LCB-FT', 'DORA', 'MiCA', 'EMIR', 'RGPD', 'KYC/AML', 'Audit interne'],
  },
  {
    id: 'data-analyst-junior',
    role: 'Data Analyst',
    level: 'Junior',
    department: 'Data Management',
    location: 'Casablanca',
    type: 'CDI',
    posted: 'Mai 2025',
    summary:
      'Participez à des missions de transformation data au sein d\'institutions financières en Afrique du Nord et au Moyen-Orient.',
    missions: [
      'Réaliser des audits de qualité des données et des cartographies de flux',
      'Contribuer à la mise en place de référentiels de données (MDM)',
      'Développer des tableaux de bord et des reportings réglementaires',
      'Participer aux projets de migration et d\'intégration de données',
      'Documenter les processus et rédiger les livrables techniques',
    ],
    profile: [
      'Formation Bac+5 informatique, statistiques ou ingénierie',
      '1 à 3 ans d\'expérience (stage ou alternance significatifs acceptés)',
      'Maîtrise de SQL, Python ou R',
      'Curiosité intellectuelle et rigueur analytique',
      'Français courant, anglais professionnel requis',
    ],
    skills: ['SQL', 'Python', 'Power BI', 'Tableau', 'MDM', 'BCBS 239', 'ETL'],
  },
  {
    id: 'consultant-digital-senior',
    role: 'Consultant Digital Transformation',
    level: 'Senior',
    department: 'Digital Transformation',
    location: 'Paris',
    type: 'CDI',
    posted: 'Mars 2025',
    summary:
      'Accompagnez nos clients bancaires dans leurs projets de transformation digitale, de l\'open banking à l\'implémentation de solutions FinTech.',
    missions: [
      'Cadrer et piloter des projets de transformation digitale (open banking, cloud, IA)',
      'Réaliser des études de cadrage stratégique et des business cases',
      'Accompagner les DSI dans la définition de leur architecture cible',
      'Animer des ateliers d\'idéation et de design thinking',
      'Évaluer et sélectionner des solutions technologiques (FinTech, éditeurs)',
    ],
    profile: [
      'Formation Bac+5 ingénierie, management ou finance',
      '5 à 8 ans d\'expérience en transformation digitale dans les services financiers',
      'Excellente compréhension des enjeux technologiques bancaires',
      'Capacité à adresser des interlocuteurs C-level',
      'Esprit entrepreneurial et goût pour l\'innovation',
    ],
    skills: ['Open Banking', 'Cloud', 'API', 'Agile / Scrum', 'IA générative', 'FinTech', 'Change management'],
  },
  {
    id: 'alternant-risk',
    role: 'Alternant — Risk & Finance',
    level: 'Junior',
    department: 'Risk & Finance',
    location: 'Paris',
    type: 'Alternance',
    posted: 'Mai 2025',
    summary:
      'Intégrez notre practice Risk & Finance en alternance et développez une expertise reconnue dans les risques bancaires et la réglementation prudentielle.',
    missions: [
      'Contribuer aux analyses réglementaires et aux gap analyses clients',
      'Participer à la production de livrables (notes, rapports, présentations)',
      'Effectuer une veille réglementaire (Bâle, BCE, EBA)',
      'Assister les consultants seniors dans les missions client',
    ],
    profile: [
      'Master 1 ou Master 2 en finance de marché, gestion des risques ou actuariat',
      'Première expérience (stage) en banque ou en conseil appréciée',
      'Rigueur, curiosité et sens du travail en équipe',
      'Bonne maîtrise d\'Excel et intérêt pour les sujets quantitatifs',
    ],
    skills: ['Excel', 'PowerPoint', 'Finance quantitative', 'Réglementation bancaire'],
  },
  {
    id: 'stage-compliance',
    role: 'Stagiaire — Compliance & Réglementation',
    level: 'Junior',
    department: 'Compliance',
    location: 'Paris',
    type: 'Stage',
    posted: 'Avril 2025',
    summary:
      'Stage de 6 mois au sein de notre équipe Compliance pour participer à des projets de mise en conformité réglementaire dans le secteur bancaire.',
    missions: [
      'Contribuer à des analyses d\'impact réglementaire (DORA, LCB-FT)',
      'Participer à la rédaction de notes réglementaires et de guides pratiques',
      'Effectuer une veille sur les textes réglementaires européens et français',
      'Assister les managers dans la préparation des livrables clients',
    ],
    profile: [
      'Master 1 ou Master 2 en droit, compliance, finance ou gestion des risques',
      'Rigueur rédactionnelle et capacité d\'analyse',
      'Intérêt marqué pour la réglementation financière européenne',
      'Français et anglais courants',
    ],
    skills: ['Droit financier', 'DORA', 'LCB-FT', 'RGPD', 'Word', 'PowerPoint'],
  },
];

export function getOfferById(id: string): Offer | undefined {
  return offers.find((o) => o.id === id);
}

const levelOrder: Record<OfferLevel, number> = { Director: 0, Manager: 1, Senior: 2, Junior: 3 };

export function getSortedOffers(dept?: OfferDept): Offer[] {
  const filtered = dept ? offers.filter((o) => o.department === dept) : offers;
  return [...filtered].sort((a, b) => levelOrder[a.level] - levelOrder[b.level]);
}
