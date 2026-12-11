import { LAMPORTS_PER_SOL, runBot, type OrderInput } from './vendor/makefun-bot.ts';

const STAKE_LAMPORTS = 11000000n;
const MIN_TRADES = 50;
const MAX_TOTAL_BUYS = 35;
const TP_BPS = 500;
const SL_BPS = 300;
const MIN_BUY_LAMPORTS = LAMPORTS_PER_SOL / 100n; // 0.01 SOL
const MAX_SLIPPAGE_BPS = 200; // 2% slippage

/** Coins created and not yet decided. */
const candidates = new Set<string>();
let totalBuysGlobal = 0;

await runBot({
  onBatch(state, batch) {
    const { caps } = state.hello;
    const tx = state.txFeeLamports();
    let free = state.freeCashLamports();
    let slots = caps.max_open_positions - state.committedPositionCount();
    const orders: OrderInput[] = [];
    
    // Sell logic
    for (const [mint, pos] of state.positions) {
        const curve = state.curves.get(mint);
        if (!curve) continue;
        
        const currentValue = (pos.token_amount * curve.virtual_quote_reserves) / curve.virtual_token_reserves;
        const profit = currentValue - pos.cost_lamports;
        
        // Sell if profit > TP% or loss > SL%
        if (profit > (pos.cost_lamports * BigInt(TP_BPS)) / 10000n || profit < -(pos.cost_lamports * BigInt(SL_BPS)) / 10000n) {
            orders.push({
                side: 'sell',
                mint: mint,
                token_amount: pos.token_amount,
                max_slippage_bps: MAX_SLIPPAGE_BPS
            });
            slots += 1;
        }
    }

    // Buy logic
    for (const e of batch.events) {
      if (e.event === 'CreateEvent') candidates.add(e.mint);
      if (!candidates.has(e.mint)) continue;
      
      const curve = state.curves.get(e.mint);
      if (curve === undefined || curve.complete || curve.trades < MIN_TRADES) {
        continue;
      }
      
      const cap = state.maxBuyLamports(e.mint);
      if (cap < MIN_BUY_LAMPORTS) continue;

      if (totalBuysGlobal >= MAX_TOTAL_BUYS) continue;
      
      const amount = cap < STAKE_LAMPORTS ? cap : STAKE_LAMPORTS;

      // Check constraints
      if (orders.length >= caps.max_orders_per_batch || slots <= 0 || free < amount + tx) continue;
      
      candidates.delete(e.mint);
      
      orders.push({ 
        side: 'buy', 
        mint: e.mint, 
        quote_lamports: amount, 
        max_slippage_bps: MAX_SLIPPAGE_BPS 
      });
      
      totalBuysGlobal++;

      free -= amount + tx;
      slots -= 1;
    }
    return orders;
  },
});
