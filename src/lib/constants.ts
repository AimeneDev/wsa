import type { ProjectModel, WorkStage } from "./types";

export const COMPANY = {
  name: "Aluminium Strong Algerie",
  acronym: "WSA",
  phone: "0654054608",
  shortName: "WSA",
  tagline: "ألمنيوم سترونج الجزائر — ورشة مطابخ ونجارة",
  currency: "دج",
  logo: "/wsa-logo.jpg",
} as const;

export const MODEL_LABELS: Record<ProjectModel, string> = {
  cuisine: "مطبخ",
  placard: "خزانة",
  fenetre: "نافذة",
  fenetre_porte: "نافذة + باب",
  autre: "أخرى",
};

export const STAGE_LABELS: Record<WorkStage, string> = {
  commande: "طلب",
  mesure: "قياس",
  fabrication: "تصنيع",
  finition: "تشطيب",
  installation: "تركيب",
  termine: "مكتمل",
};

export const STAGES: WorkStage[] = [
  "commande",
  "mesure",
  "fabrication",
  "finition",
  "installation",
  "termine",
];

export const STAGE_INDEX: Record<WorkStage, number> = {
  commande: 0,
  mesure: 1,
  fabrication: 2,
  finition: 3,
  installation: 4,
  termine: 5,
};

export const STORAGE_KEY = "wsa-algerie-v1";
