export interface ShipmentMethod {
  id: number;
  name: string;
  price: number;
  estimation: string;
}

export interface PaymentMethod {
  id: number;
  name: string;
}

export interface DeliveryDetails {
  email: string;
  phoneNumber: string;
  address: string;
  dropshipName: string;
  dropshipNumber: string;
}

export type DeliveryField = keyof DeliveryDetails;

export type FieldValidity = Record<DeliveryField, boolean>;

export type Step = 1 | 2 | 3;
