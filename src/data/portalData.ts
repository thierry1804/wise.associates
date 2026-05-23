export const portalUser = {
  name: 'Ahmed Benali',
  org: 'Banque Centrale du Maroc',
  email: 'a.benali@bkam.ma',
  avatar: 'AB',
  role: 'Directeur des Risques',
};

export type MissionStatus = 'En cours' | 'Terminée' | 'Suspendue';
export interface Mission {
  ref: string;
  title: string;
  domain: string;
  consultant: string;
  status: MissionStatus;
  startDate: string;
  endDate: string;
  budget: number;
  progress: number;
  description: string;
}

export const missions: Mission[] = [
  {
    ref: 'WISE-2025-001',
    title: 'Mise en conformité DORA',
    domain: 'Compliance',
    consultant: 'Sophie Martin',
    status: 'En cours',
    startDate: '01/02/2025',
    endDate: '30/06/2025',
    budget: 185000,
    progress: 65,
    description: "Accompagnement dans la mise en conformité avec le règlement DORA (Digital Operational Resilience Act). Inclut une gap analysis complète, la définition de la roadmap et le support à l'implémentation.",
  },
  {
    ref: 'WISE-2025-002',
    title: 'Modélisation risque de crédit Bâle IV',
    domain: 'Risk & Finance',
    consultant: 'Thomas Leclerc',
    status: 'En cours',
    startDate: '15/03/2025',
    endDate: '15/09/2025',
    budget: 240000,
    progress: 32,
    description: "Refonte des modèles internes IRB dans le cadre de la transposition Bâle IV / CRR3. Validation des paramètres PD, LGD et CCF selon les nouvelles exigences réglementaires.",
  },
  {
    ref: 'WISE-2024-015',
    title: 'Implémentation BCBS 239',
    domain: 'Data Management',
    consultant: 'Nadia Bensouda',
    status: 'Terminée',
    startDate: '01/06/2024',
    endDate: '31/12/2024',
    budget: 165000,
    progress: 100,
    description: "Mise en conformité avec les principes BCBS 239 sur l'agrégation des données de risque et le reporting. Cartographie des flux, gouvernance des données et mise en place du référentiel.",
  },
  {
    ref: 'WISE-2024-008',
    title: 'Transformation digitale DSI',
    domain: 'Digital Transformation',
    consultant: 'Karim Idrissi',
    status: 'Terminée',
    startDate: '01/03/2024',
    endDate: '30/09/2024',
    budget: 320000,
    progress: 100,
    description: "Accompagnement stratégique de la DSI dans sa transformation : architecture cloud, APIs, gouvernance IT et conduite du changement auprès des équipes métier.",
  },
  {
    ref: 'WISE-2024-003',
    title: 'Audit dispositif LCB-FT',
    domain: 'Compliance',
    consultant: 'Sophie Martin',
    status: 'Terminée',
    startDate: '15/01/2024',
    endDate: '30/04/2024',
    budget: 95000,
    progress: 100,
    description: "Audit complet du dispositif de lutte contre le blanchiment de capitaux et le financement du terrorisme. Recommandations et plan d'action correctif.",
  },
];

export type InvoiceStatus = 'Payée' | 'En attente' | 'En retard';
export interface Invoice {
  ref: string;
  mission: string;
  amount: number;
  issued: string;
  due: string;
  status: InvoiceStatus;
}

export const invoices: Invoice[] = [
  { ref: 'FAC-2025-012', mission: 'WISE-2025-001', amount: 45000, issued: '01/03/2025', due: '31/03/2025', status: 'Payée' },
  { ref: 'FAC-2025-018', mission: 'WISE-2025-002', amount: 28500, issued: '15/04/2025', due: '15/05/2025', status: 'En attente' },
  { ref: 'FAC-2024-067', mission: 'WISE-2024-015', amount: 32000, issued: '01/12/2024', due: '31/12/2024', status: 'En retard' },
];

export const justificatifs = [
  { name: 'Récapitulatif mars 2025', date: '01/04/2025', type: 'Récapitulatif mensuel' },
  { name: 'Attestation de prestation — WISE-2025-001', date: '15/03/2025', type: 'Attestation' },
  { name: 'Récapitulatif février 2025', date: '01/03/2025', type: 'Récapitulatif mensuel' },
  { name: 'Attestation de prestation — WISE-2024-015', date: '10/01/2025', type: 'Attestation' },
];

export type IncidentStatus = 'Ouvert' | "En cours d'analyse" | 'Résolu';
export interface Incident {
  ref: string;
  mission: string;
  type: string;
  date: string;
  status: IncidentStatus;
  urgency: 'Low' | 'Medium' | 'High';
  description: string;
  timeline: { date: string; action: string; person: string }[];
}

export const incidents: Incident[] = [
  {
    ref: 'INC-2025-003',
    mission: 'WISE-2025-001',
    type: 'Retard livrable',
    date: '18/04/2025',
    status: "En cours d'analyse",
    urgency: 'Medium',
    description: "Le livrable «Rapport de gap analysis DORA» attendu le 15/04 n'a pas encore été livré.",
    timeline: [
      { date: '18/04/2025 09:15', action: "Déclaration de l'incident", person: 'Ahmed Benali (client)' },
      { date: '18/04/2025 11:30', action: 'Prise en charge par le responsable de compte', person: 'Sophie Martin (Wise)' },
      { date: '19/04/2025 14:00', action: "Analyse en cours — consultation du chef de projet", person: 'Sophie Martin (Wise)' },
    ],
  },
  {
    ref: 'INC-2024-018',
    mission: 'WISE-2024-015',
    type: 'Problème qualité',
    date: '15/11/2024',
    status: 'Résolu',
    urgency: 'Low',
    description: "Des incohérences ont été relevées dans le rapport d'avancement BCBS 239 de novembre.",
    timeline: [
      { date: '15/11/2024 10:00', action: "Déclaration de l'incident", person: 'Ahmed Benali (client)' },
      { date: '15/11/2024 14:00', action: 'Accusé de réception et analyse', person: 'Nadia Bensouda (Wise)' },
      { date: '18/11/2024 09:00', action: 'Rapport corrigé et retransmis', person: 'Nadia Bensouda (Wise)' },
      { date: '20/11/2024 11:00', action: 'Validation client — incident résolu', person: 'Ahmed Benali (client)' },
    ],
  },
];

export interface ChatMessage {
  id: number;
  from: 'client' | 'advisor';
  text: string;
  time: string;
}

export interface Conversation {
  id: string;
  advisor: string;
  role: string;
  avatar: string;
  unread: number;
  lastMessage: string;
  lastTime: string;
  messages: ChatMessage[];
}

export const conversations: Conversation[] = [
  {
    id: 'conv-1',
    advisor: 'Sophie Martin',
    role: 'Responsable de compte',
    avatar: 'SM',
    unread: 2,
    lastMessage: 'Bien reçu, je reviens vers vous demain.',
    lastTime: '14:32',
    messages: [
      { id: 1, from: 'advisor', text: "Bonjour M. Benali, j'espère que vous allez bien. Je vous contacte concernant l'avancement de la mission DORA.", time: '10:15' },
      { id: 2, from: 'client', text: "Bonjour Sophie, tout va bien merci. J'avais justement une question sur le calendrier de livraison.", time: '10:32' },
      { id: 3, from: 'advisor', text: "Bien sûr. Le rapport de gap analysis sera livré d'ici vendredi. Nous avons rencontré quelques ajustements de planning suite aux entretiens avec vos équipes DSI.", time: '10:45' },
      { id: 4, from: 'client', text: "Je comprends. Pouvez-vous confirmer que la date de rendu finale du 30 juin reste tenable ?", time: '11:02' },
      { id: 5, from: 'advisor', text: "Oui, absolument. La date du 30 juin est maintenue. Je vous ferai parvenir un planning révisé en début de semaine prochaine.", time: '11:18' },
      { id: 6, from: 'client', text: "Parfait, merci pour la clarification.", time: '14:28' },
      { id: 7, from: 'advisor', text: "Bien reçu, je reviens vers vous demain.", time: '14:32' },
    ],
  },
  {
    id: 'conv-2',
    advisor: 'Thomas Leclerc',
    role: 'Consultant Senior Risk',
    avatar: 'TL',
    unread: 1,
    lastMessage: "Les modèles IRB sont en cours de validation interne.",
    lastTime: 'Hier',
    messages: [
      { id: 1, from: 'advisor', text: "Bonjour M. Benali, je vous transmets le compte-rendu de notre atelier du 20 mai.", time: 'Hier 09:00' },
      { id: 2, from: 'client', text: "Merci Thomas. J'ai quelques commentaires sur la section 3.", time: 'Hier 11:30' },
      { id: 3, from: 'advisor', text: "Noté, nous intégrerons vos retours dans la prochaine version.", time: 'Hier 12:00' },
      { id: 4, from: 'client', text: "Très bien. Quand est prévue la prochaine réunion de suivi ?", time: 'Hier 15:00' },
      { id: 5, from: 'advisor', text: "Les modèles IRB sont en cours de validation interne.", time: 'Hier 16:30' },
    ],
  },
  {
    id: 'conv-3',
    advisor: 'Direction Administrative',
    role: 'Wise Associates',
    avatar: 'DA',
    unread: 0,
    lastMessage: "Votre facture FAC-2025-018 est disponible.",
    lastTime: '12/05',
    messages: [
      { id: 1, from: 'advisor', text: "Bonjour, veuillez trouver ci-joint votre facture FAC-2025-018 d'un montant de 28 500 € HT, échéance au 15/05/2025.", time: '12/05 09:00' },
      { id: 2, from: 'client', text: "Bien reçu, merci.", time: '12/05 10:15' },
      { id: 3, from: 'advisor', text: "Votre facture FAC-2025-018 est disponible.", time: '12/05 09:05' },
    ],
  },
];

export const recentActivity = [
  { id: 1, type: 'mission', text: "Livrable «Cartographie des risques DORA» déposé", date: '20/05/2025' },
  { id: 2, type: 'invoice', text: "Facture FAC-2025-018 émise — 28 500 € HT", date: '15/05/2025' },
  { id: 3, type: 'message', text: "Nouveau message de Sophie Martin", date: '14/05/2025' },
  { id: 4, type: 'incident', text: "Incident INC-2025-003 déclaré — Retard livrable", date: '18/04/2025' },
  { id: 5, type: 'mission', text: "Mission WISE-2024-015 clôturée avec succès", date: '31/12/2024' },
];
