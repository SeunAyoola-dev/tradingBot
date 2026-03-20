import { alpaca } from "./clientService.ts";

export async function getLatestPrice(symbol: string) {
  const trade = await alpaca.getLatestTrade(symbol);

  console.log(`[INFO] Latest price for ${symbol}:${trade.Price}`);
  return trade.Price;
}

export async function getBars(symbol: string, timeframe = "1Day", limit = 50) {
  const bars = alpaca.getBarsV2(symbol, {
    timeframe,
    limit,
    feed: "iex", // free tier; use 'sip' for paid
  });

  const result = [];
  for await (const bar of bars) {
    result.push({
      time: bar.Timestamp,
      open: bar.OpenPrice,
      high: bar.HighPrice,
      low: bar.LowPrice,
      close: bar.ClosePrice,
      volume: bar.Volume,
    });
  }
  return result;
}
