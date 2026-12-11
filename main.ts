import { LAMPORTS_PER_SOL, runBot, type OrderInput } from './vendor/makefun-bot.ts';

const STAKE_LAMPORTS = (LAMPORTS_PER_SOL * 15n) / 1000n; // 0.015 SOL
const MIN_BUY_LAMPORTS = LAMPORTS_PER_SOL / 2000n; // 0.0005 SOL
const MAX_SLIPPAGE_BPS = 500; // 5% slippage

/** Coins created and not yet decided. */
const candidates = new Set<string>();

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
        
        // Simple sell logic: 
        // Current value estimation (approximate)
        // pos.token_amount is the amount of tokens we hold
        // The value in SOL is approx: token_amount * price
        // Price = virtual_quote_reserves / virtual_token_reserves
        
        const currentValue = (pos.token_amount * curve.virtual_quote_reserves) / curve.virtual_token_reserves;
        const profit = currentValue - pos.cost_lamports;
        
        // Sell if profit > 15% or loss > 5%
        if (profit > (pos.cost_lamports * 15n) / 100n || profit < -(pos.cost_lamports / 20n)) {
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
      if (curve === undefined || curve.complete) {
        candidates.delete(e.mint);
        continue;
      }
      
      const cap = state.maxBuyLamports(e.mint);
      if (cap < MIN_BUY_LAMPORTS) continue;
      
      candidates.delete(e.mint);
      
      const amount = cap < STAKE_LAMPORTS ? cap : STAKE_LAMPORTS;

      // Check constraints
      if (orders.length >= caps.max_orders_per_batch || slots <= 0 || free < amount + tx) continue;
      
      orders.push({ 
        side: 'buy', 
        mint: e.mint, 
        quote_lamports: amount, 
        max_slippage_bps: MAX_SLIPPAGE_BPS 
      });
      
      free -= amount + tx;
      slots -= 1;
    }
    return orders;
  },
});
