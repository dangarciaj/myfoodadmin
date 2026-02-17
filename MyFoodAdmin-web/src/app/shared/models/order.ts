export type IntegrationPlatform = 'iFood' | '99Food' | 'Keeta' | 'Manual';
export type OrderStatus = 'PENDING' | 'ACCEPTED' | 'PREPARING' | 'READY' | 'DISPATCHED' | 'DELIVERED' | 'CANCELLED';

export interface Customer {
  id: string;
  name: string;
  phone?: string;
  document?: string; // CPF na nota
}

export interface OrderItem {
  name: string;
  quantity: number;
  price: number;
  additions?: string[]; // Ex: "Sem cebola", "Borda recheada"
}

// Essa é a estrutura NORMALIZADA que o front vai esperar
export interface Order {
  id: string;              // UUID interno
  externalId: string;      // ID do pedido na plataforma (ex: #1234 do iFood)
  shopId: string;          // Para filtrar por loja
  platform: IntegrationPlatform;
  createdAt: Date;
  status: OrderStatus;
  customer: Customer;
  items: OrderItem[];
  total: number;
  deliveryFee: number;
}