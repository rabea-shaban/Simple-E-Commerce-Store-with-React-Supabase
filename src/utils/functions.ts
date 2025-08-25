export const addItemToShopCart = (cartItems: IProduct[], product: IProduct) => {
  const exists = cartItems.find((item) => item.id === product.id);
  if (exists) {
    return cartItems.map((item) =>
      item.id === product.id ? { ...item, qty: item.qty + 1 } : item
    );
  }
  return [...cartItems, { ...product, qty: 1 }];
};

export const removeItemToShopCart = (
  cartItems: IProduct[],
  product: IProduct
): IProduct[] => {
  const exists = cartItems.find((item) => item.id === product.id);

  if (!exists) return cartItems; // المنتج غير موجود بالسلة

  if (exists.qty === 1) {
    // حذف العنصر بالكامل إذا كانت الكمية 1
    return cartItems.filter((item) => item.id !== product.id);
  }

  // تقليل الكمية بواحد
  return cartItems.map((item) =>
    item.id === product.id ? { ...item, qty: item.qty - 1 } : item
  );
};
