import type { WalnutBaseContext } from './walnut';

/** @walnut_method
 * name: Subtract Numbers
 * description: Subtract ${subtrahend} from ${minuend} and store the result in $[difference]
 * actionType: custom_subtract_numbers
 * context: shared
 * needsLocator: false
 * category: Data Processing
 */
export async function subtractNumbers(ctx: WalnutBaseContext) {
  const subtrahend = Number(ctx.args[0]);
  const minuend = Number(ctx.args[1]);

  ctx.setVariable(ctx.args[2], minuend - subtrahend);
}
