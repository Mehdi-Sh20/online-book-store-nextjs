
// Basket types:
export interface ICartSourceProps {
  id: number;
  qty: number;
  price: number;
  source: "products" | "popularBooks";
}
