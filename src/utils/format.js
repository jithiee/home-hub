export const formatPrice = (price, listingType = 'Sale') => {
  if (listingType === 'Rent') {
    return `₹${Number(price).toLocaleString('en-IN')}/mo`;
  }
  if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`;
  if (price >= 100000) return `₹${(price / 100000).toFixed(2)} L`;
  return `₹${Number(price).toLocaleString('en-IN')}`;
};

export const initials = (name = '') =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

export const today = () => new Date().toISOString().slice(0, 10);
