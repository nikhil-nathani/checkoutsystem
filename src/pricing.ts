export const ITEM_PRICE = 130000;
export const DROPSHIP_FEE = 5900;

export function orderTotal(
  itemCount: number,
  shipmentPrice: number,
  dropshipping: boolean,
) {
  return (
    itemCount * ITEM_PRICE + shipmentPrice + (dropshipping ? DROPSHIP_FEE : 0)
  );
}

export function generateOrderId() {
  // Leaves out 0/O and 1/I so the code is easy to read back.
  const chars = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  let code = "";
  for (let i = 0; i < 5; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}
