export interface TradeDTO {
  timestamp: string;
  exchange: string;
  price: number;
  size: number;
  conditions: string[];
  id: number;
  tape: string;
} 