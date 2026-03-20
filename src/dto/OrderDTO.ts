export interface OrderDTO {
  symbol: string;
  qty: number;
  side: string;
  type: string;
  limit_price: number;
  time_in_force: string;
}