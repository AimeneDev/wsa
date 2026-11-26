import type { AppData, ClientOrder, ProjectModel, WorkStage } from "./types";

type SeedRow = {
  clientName: string;
  model: ProjectModel;
  total: number;
  paid: number;
  orderDate: string;
  finishDate: string;
  address: string;
  stage: WorkStage;
};

const rows: SeedRow[] = [
  {
    clientName: "العربي سعيد",
    model: "cuisine",
    total: 450000,
    paid: 200000,
    orderDate: "2026-01-25",
    finishDate: "",
    address: "الخروب 1013",
    stage: "fabrication",
  },
  {
    clientName: "ريحاني محمد",
    model: "placard",
    total: 180000,
    paid: 90000,
    orderDate: "2026-02-10",
    finishDate: "",
    address: "المدينة الجديدة UV 21",
    stage: "mesure",
  },
  {
    clientName: "بن علي كريم",
    model: "cuisine",
    total: 520000,
    paid: 520000,
    orderDate: "2025-11-12",
    finishDate: "2026-01-08",
    address: "سيدي مزغيش",
    stage: "termine",
  },
  {
    clientName: "لحراش فيصل",
    model: "cuisine",
    total: 740000,
    paid: 370000,
    orderDate: "2026-05-15",
    finishDate: "",
    address: "الحروش",
    stage: "commande",
  },
  {
    clientName: "أسماء ديدوش",
    model: "fenetre_porte",
    total: 74000,
    paid: 35000,
    orderDate: "2026-09-18",
    finishDate: "",
    address: "ديدوش مراد رطبة",
    stage: "fabrication",
  },
  {
    clientName: "بوزيد أمين",
    model: "fenetre",
    total: 95000,
    paid: 40000,
    orderDate: "2026-03-02",
    finishDate: "",
    address: "عين سمارة",
    stage: "finition",
  },
  {
    clientName: "شريف نادية",
    model: "placard",
    total: 210000,
    paid: 105000,
    orderDate: "2026-04-20",
    finishDate: "",
    address: "الخروب وسط",
    stage: "installation",
  },
  {
    clientName: "مزيان يوسف",
    model: "cuisine",
    total: 610000,
    paid: 300000,
    orderDate: "2026-06-01",
    finishDate: "",
    address: "قسنطينة الزواغي",
    stage: "fabrication",
  },
];

function toOrder(row: SeedRow, index: number): ClientOrder {
  const createdAt = `2026-01-01T10:${String(index).padStart(2, "0")}:00.000Z`;
  const payments =
    row.paid > 0
      ? [
          {
            id: `pay_seed_${index}`,
            amount: row.paid,
            date: row.orderDate,
            note: "دفعة أولى",
          },
        ]
      : [];

  return {
    id: `ord_seed_${index}`,
    clientName: row.clientName,
    phone: "",
    address: row.address,
    model: row.model,
    total: row.total,
    orderDate: row.orderDate,
    finishDate: row.finishDate,
    stage: row.stage,
    stageNote: "",
    payments,
    invoiceNumber: `WSA-${String(1001 + index).padStart(4, "0")}`,
    createdAt,
    updatedAt: createdAt,
  };
}

export function createSeedData(): AppData {
  return {
    orders: rows.map(toOrder),
    nextInvoiceSeq: 1001 + rows.length,
  };
}
