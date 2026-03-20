import { alpaca } from "./clientService.ts";


export async function getAccount() {
  const account = await alpaca.getAccount();
  console.log(`[INFO] Buying power:  $${account.buying_power}`);
  console.log(`[INFO] Portfolio val: $${account.portfolio_value}`);
  console.log(`[INFO] Cash:          $${account.cash}`);

  return account;
}

export async function getPositions() {
  const openPositions: [] =  await alpaca.getPositions();
  openPositions.forEach(p => {
    console.log(p)
  })

  return openPositions;
}
