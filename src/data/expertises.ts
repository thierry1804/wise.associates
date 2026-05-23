import { ShieldCheck, Scale, Database, Zap, type LucideIcon } from 'lucide-react';

export interface Expertise {
  slug: string;
  title: string;
  icon: LucideIcon;
  tagline: string;
  description: string;
  tags: string[];
  intro: string;
  services: { title: string; description: string }[];
  frameworks: string[];
  cta: string;
}

export const expertises: Expertise[] = [
  {
    slug: 'risks-finance',
    title: 'Risks & Finance',
    icon: ShieldCheck,
    tagline: 'Accompagnement réglementaire et gestion des risques financiers',
    description:
      'Accompagnement réglementaire et gestion des risques financiers. Modélisation, stress testing, Bâle IV, FRTB.',
    tags: ['Bâle IV', 'FRTB', 'Stress Testing'],
    intro:
      "Wise Associates accompagne les institutions financières dans la maîtrise de leurs risques et le respect des exigences réglementaires. Nos experts combinent une solide expertise quantitative et une connaissance approfondie des cadres réglementaires internationaux.",
    services: [
      {
        title: 'Risque de marché',
        description:
          "Mise en œuvre de la FRTB (Fundamental Review of the Trading Book) et des modèles internes. Calcul des sensibilités, des VaR et ES réglementaires.",
      },
      {
        title: 'Risque de crédit',
        description:
          "Modélisation IRB avancée, calcul des actifs pondérés (RWA), stress tests EBA/BCE et gestion du portefeuille de crédit.",
      },
      {
        title: 'Risque de contrepartie',
        description:
          "Mise en conformité SA-CCR et IMM, calcul de la CVA réglementaire, gestion des collatéraux et des marges initiales.",
      },
      {
        title: 'Risque de liquidité',
        description:
          "Pilotage du LCR et du NSFR, modélisation des flux de trésorerie, stress tests de liquidité et plans de financement d'urgence.",
      },
    ],
    frameworks: ['Bâle III / IV', 'FRTB', 'CRR2 / CRD V', 'EBA Guidelines', 'IRRBB', 'ICAAP / ILAAP'],
    cta: "Discutons de vos enjeux Risk & Finance",
  },
  {
    slug: 'compliance',
    title: 'Compliance',
    icon: Scale,
    tagline: 'Mise en conformité et gestion des risques de non-conformité',
    description:
      'Mise en conformité et exigences normatives. DORA, CSRD, MiCA, AML/KYC et gestion des risques de non-conformité.',
    tags: ['DORA', 'CSRD', 'AML/KYC'],
    intro:
      "Dans un environnement réglementaire en constante évolution, Wise Associates accompagne les établissements financiers dans la mise en place de dispositifs de conformité robustes et opérationnels, de l'analyse d'impact à l'implémentation opérationnelle.",
    services: [
      {
        title: 'Résilience opérationnelle & DORA',
        description:
          "Diagnostic de maturité DORA, cartographie des ICT tiers critiques, définition des RTO/RPO et mise en place des tests de résilience.",
      },
      {
        title: 'Finance durable & CSRD',
        description:
          "Mise en conformité CSRD, taxonomie européenne, reporting ESG et intégration des risques climatiques dans les processus de gestion des risques.",
      },
      {
        title: 'LCB-FT / AML-KYC',
        description:
          "Revue et renforcement du dispositif LCB-FT, mise à jour des politiques KYC, automatisation des contrôles et formation des équipes.",
      },
      {
        title: 'Actifs numériques & MiCA',
        description:
          "Accompagnement à la mise en conformité MiCA, structuration des offres d'actifs numériques et interactions avec les autorités de supervision.",
      },
    ],
    frameworks: ['DORA', 'CSRD', 'MiCA', 'LCB-FT / AML', 'MAR / MiFID II', 'RGPD'],
    cta: "Échangeons sur votre dispositif de conformité",
  },
  {
    slug: 'data-management',
    title: 'Data Management',
    icon: Database,
    tagline: 'Gouvernance et valorisation des données financières',
    description:
      'Gouvernance et valorisation des données. Architecture data, qualité des données, reporting réglementaire.',
    tags: ['Data Governance', 'BCBS 239', 'Reporting'],
    intro:
      "La donnée est au cœur de la performance et de la conformité des institutions financières. Wise Associates vous accompagne dans la structuration de votre patrimoine data, de la gouvernance à la valorisation, en passant par la qualité et le reporting réglementaire.",
    services: [
      {
        title: 'Gouvernance des données',
        description:
          "Définition du cadre de gouvernance, nomination des Data Owners, mise en place de la politique de gestion des données et du catalogue de données.",
      },
      {
        title: 'Qualité des données',
        description:
          "Audit de la qualité des données, définition des règles de qualité, mise en place de contrôles automatisés et tableaux de bord de suivi.",
      },
      {
        title: 'Reporting réglementaire',
        description:
          "Optimisation des chaînes de production des reportings (COREP, FINREP, AnaCredit), automatisation et réduction des délais de production.",
      },
      {
        title: 'Architecture data & BCBS 239',
        description:
          "Conformité aux principes BCBS 239, modernisation des architectures data, implémentation de data lakes et plateformes de reporting.",
      },
    ],
    frameworks: ['BCBS 239', 'COREP / FINREP', 'AnaCredit', 'DBIRD', 'RDARR', 'DGA'],
    cta: "Parlons de votre stratégie data",
  },
  {
    slug: 'digital-transformation',
    title: 'Digital Transformation',
    icon: Zap,
    tagline: 'Projets de transformation technologique et organisationnelle',
    description:
      'Projets de transformation technologique. Modernisation des systèmes, automatisation et agilité organisationnelle.',
    tags: ['Cloud', 'Agile', 'Automatisation'],
    intro:
      "La transformation digitale des institutions financières exige une approche structurée alliant vision stratégique et excellence opérationnelle. Wise Associates mobilise ses experts pour piloter vos programmes de transformation de bout en bout.",
    services: [
      {
        title: 'Modernisation des systèmes d\'information',
        description:
          "Audit des SI existants, définition des cibles architecturales, migration vers le cloud et rationalisation du patrimoine applicatif.",
      },
      {
        title: 'Pilotage de programmes complexes',
        description:
          "Gouvernance de programmes multi-projets, gestion des interdépendances, reporting exécutif et management du changement.",
      },
      {
        title: 'Automatisation & RPA',
        description:
          "Identification des opportunités d'automatisation, implémentation de solutions RPA, IA et machine learning pour les processus financiers.",
      },
      {
        title: 'Transformation agile',
        description:
          "Accompagnement à l'adoption des méthodes agiles (SAFe, Scrum), formation des équipes et mise en place des rituels de pilotage.",
      },
    ],
    frameworks: ['SAFe / Scrum', 'Cloud (AWS, Azure)', 'RPA / IA', 'DevOps', 'API Banking', 'Open Finance'],
    cta: "Discutons de votre transformation",
  },
];

export function getExpertiseBySlug(slug: string): Expertise | undefined {
  return expertises.find((e) => e.slug === slug);
}
