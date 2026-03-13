import { TransactionType } from "../prisma/generated/enums";

export const DEFAULT_CATEGORIES: Array<{
  name: string;
  type: TransactionType;
  color: string;
  icon: string;
}> = [
  {
    name: "Supermercado",
    type: TransactionType.EXPENSE,
    color: "green",
    icon: "shopping-cart",
  },
  {
    name: "Assinaturas",
    type: TransactionType.EXPENSE,
    color: "red",
    icon: "smartphone",
  },
  {
    name: "Roupas",
    type: TransactionType.EXPENSE,
    color: "pink",
    icon: "shirt",
  },
  {
    name: "Beleza",
    type: TransactionType.EXPENSE,
    color: "pink",
    icon: "shopping-bag",
  },
  {
    name: "Farmácia",
    type: TransactionType.EXPENSE,
    color: "red",
    icon: "pill",
  },
  {
    name: "Saúde",
    type: TransactionType.EXPENSE,
    color: "red",
    icon: "heart-pulse",
  },
  {
    name: "Outros",
    type: TransactionType.EXPENSE,
    color: "gray",
    icon: "store",
  },
  {
    name: "Transporte",
    type: TransactionType.EXPENSE,
    color: "yellow",
    icon: "car",
  },
  {
    name: "Alimentação",
    type: TransactionType.EXPENSE,
    color: "orange",
    icon: "utensils-crossed",
  },
  {
    name: "Entretenimento",
    type: TransactionType.EXPENSE,
    color: "purple",
    icon: "gamepad-2",
  },
  {
    name: "Viagens",
    type: TransactionType.EXPENSE,
    color: "blue",
    icon: "plane",
  },
  {
    name: "Lazer",
    type: TransactionType.EXPENSE,
    color: "teal",
    icon: "dumbbell",
  },
  {
    name: "Moradia",
    type: TransactionType.EXPENSE,
    color: "brown",
    icon: "home",
  },
  {
    name: "Contas",
    type: TransactionType.EXPENSE,
    color: "gray",
    icon: "receipt",
  },
  {
    name: "Educação",
    type: TransactionType.EXPENSE,
    color: "blue",
    icon: "graduation-cap",
  },
  {
    name: "Negócio",
    type: TransactionType.EXPENSE,
    color: "purple",
    icon: "briefcase",
  },
  {
    name: "Receita",
    type: TransactionType.INCOME,
    color: "green",
    icon: "wallet",
  },
  {
    name: "Pets",
    type: TransactionType.EXPENSE,
    color: "orange",
    icon: "paw-print",
  },
];
