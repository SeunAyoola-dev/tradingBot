import Alpaca from "@alpacahq/alpaca-trade-api";
import { config } from "../config.ts";

export const alpaca = new Alpaca({
  keyId: config.apiKey,
  secretKey: config.secretKey,
  paper: config.paper,
});
