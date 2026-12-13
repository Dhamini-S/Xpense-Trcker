import type { WalnutWebContext } from './walnut';

/** @walnut_method
 * name: Multiply Numbers
 * description: Multiply ${number1} by ${number2} and store the result in $[product]
 * actionType: custom_multiply_numbers
 * context: web
 * needsLocator: false
 * category: Calculations
 */
export async function multiplyNumbers(ctx: WalnutWebContext) {
  const product = Number(ctx.args[0]) * Number(ctx.args[1]);
  ctx.setVariable('product', product);
}
