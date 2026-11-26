import type { DebitageSheet } from "./debitage";
import type { KitchenParams } from "./kitchen";

export type ProjectModel =
  | "cuisine"
  | "placard"
  | "fenetre"
  | "fenetre_porte"
  | "autre";

export type WorkStage =
  | "commande"
  | "mesure"
  | "fabrication"
  | "finition"
  | "installation"
  | "termine";

export interface Payment {
  id: string;
  amount: number;
  date: string;
  note: string;
}

export interface ClientOrder {
  id: string;
  clientName: string;
  phone: string;
  address: string;
  model: ProjectModel;
  modelNote?: string;
  total: number;
  orderDate: string;
  finishDate: string;
  stage: WorkStage;
  stageNote: string;
  payments: Payment[];
  invoiceNumber: string;
  createdAt: string;
  updatedAt: string;
  /** Houdini / design generator params (cuisine + systems). */
  kitchenConfig?: KitchenParams;
  /** Served GLB URL e.g. /api/kitchen/assets/<jobId>.glb */
  kitchenPreviewUrl?: string;
  kitchenJobId?: string;
  /** Fiche de débit JSON URL or inline payload. */
  kitchenDebitageUrl?: string;
  kitchenDebitage?: DebitageSheet;
  /** Structural guide PNG for ControlNet / AI conditioning. */
  kitchenGuideUrl?: string;
  /** Free AI render (or placeholder) PNG URL. */
  kitchenRenderUrl?: string;
}

export interface AppData {
  orders: ClientOrder[];
  nextInvoiceSeq: number;
}

export function paidAmount(order: ClientOrder): number {
  return order.payments.reduce((sum, p) => sum + p.amount, 0);
}

export function remainingAmount(order: ClientOrder): number {
  return Math.max(0, order.total - paidAmount(order));
}
