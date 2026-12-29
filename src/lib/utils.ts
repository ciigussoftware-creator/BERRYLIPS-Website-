export const formatPrice = (price: number) => `LKR ${new Intl.NumberFormat("en-LK").format(price)}`;
