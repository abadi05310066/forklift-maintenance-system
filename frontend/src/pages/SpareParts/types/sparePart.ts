export interface SparePart {
  id: number;

  partNumber: string;

  name: string;

  category: string;

  manufacturer: string;

  unit: string;

  quantity: number;

  minimumQuantity: number;

  location: string;

  unitPrice: number;

  supplier: string;

  lastPurchaseDate?: string;

  notes?: string;
}