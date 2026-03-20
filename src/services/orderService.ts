import { alpaca } from "./clientService.ts";

export async function marketBuy(symbol: string, qty: number) {
  return alpaca.createOrder({
    symbol,
    qty,
    side: "buy",
    type: "market",
    time_in_force: "day",
  });
}

export async function limitBuy(
  symbol: string,
  qty: number,
  limitPrice: number,
) {
  return alpaca.createOrder({
    symbol,
    qty,
    side: "buy",
    type: "limit",
    limit_price: limitPrice,
    time_in_force: "gtc",
  });
}

export async function stopLossOrder(
  symbol: string,
  qty: number,
  stopPrice: number,
) {
  return alpaca.createOrder({
    symbol,
    qty,
    side: "sell",
    type: "stop",
    stop_price: stopPrice,
    time_in_force: "gtc",
  });
}

export async function cancelAllOrders() {
  await alpaca.cancelAllOrders();
  console.log("All open orders cancelled");
}
