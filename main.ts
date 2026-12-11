import { LAMPORTS_PER_SOL, runBot, type BuyInput } from './vendor/makefun-bot.ts';

const STAKE_LAMPORTS = LAMPORTS_PER_SOL / 50n; // 0.02 SOL
const MIN_BUY_LAMPORTS = LAMPORTS_PER_SOL / 400n; // 0.0025 SOL
const MAX_SLIPPAGE_BPS = 500; // 5% slippage

/** Coins created and not yet decided. */
const candidates = new Set<string>();

await runBot({
  onBatch(state, batch) {
    const { caps } = state.hello;
    const tx = state.txFeeLamports();
    let free = state.freeCashLamports();
    let slots = caps.max_open_positions - state.committedPositionCount();
    const orders: BuyInput[] = [];
    
    for (const e of batch.events) {
      if (e.event === 'CreateEvent') candidates.add(e.mint);
      if (!candidates.has(e.mint)) continue;
      
      const curve = state.curves.get(e.mint);
      if (curve === undefined || curve.complete) {
        candidates.delete(e.mint);
        continue;
      }
      
      // Strategy: Very selective, small buys
      const cap = state.maxBuyLamports(e.mint);
      if (cap < MIN_BUY_LAMPORTS) continue;
      
      candidates.delete(e.mint);
      
      // Check constraints
      if (orders.length >= caps.max_orders_per_batch || slots <= 0 || free < STAKE_LAMPORTS + tx) continue;
      
      orders.push({ 
        side: 'buy', 
        mint: e.mint, 
        quote_lamports: STAKE_LAMPORTS, 
        max_slippage_bps: MAX_SLIPPAGE_BPS 
      });
      
      free -= STAKE_LAMPORTS + tx;
      slots -= 1;
    }
    return orders;
  },
});
