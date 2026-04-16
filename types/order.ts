export type OrderItem = {
  perfume: string;
  size: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
};

export type OrderFormData = {
  fullName: string;
  phone: string;
  city: string;
  address: string;
  items: OrderItem[];
  totalPrice: number;
  note?: string;
};

export type OrderPayload = OrderFormData & {
  status?: string;
};
