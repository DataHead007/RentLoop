/** 默认支付手续费率：固定 3%（闲鱼租赁平台费，2026-10 起） */
export const DEFAULT_FEE_RATE = 0.03

export function resolveFeeRate(feeRate: number | null | undefined): number {
  if (feeRate === null || feeRate === undefined) return DEFAULT_FEE_RATE
  return feeRate
}

export function calculateNetAmountFromSubtotal(
  subtotal: number,
  feeRate: number | null | undefined
): number {
  const rate = resolveFeeRate(feeRate)
  return Math.round(subtotal * (1 - rate) * 100) / 100
}
