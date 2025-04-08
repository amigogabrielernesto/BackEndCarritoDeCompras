export interface ItemProducto {
  id: string;
}

export interface Order {
  userId: string;
  products: ItemProducto[];
}
