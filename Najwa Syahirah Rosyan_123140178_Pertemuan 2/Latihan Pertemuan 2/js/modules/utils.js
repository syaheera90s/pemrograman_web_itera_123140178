// js/modules/utils.js

export const formatRupiah = (number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(number);
};

export const capitalize = (text) => {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1);
};

export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Latihan Destructuring & Rest
export const hitungStatistik = (...numbers) => {
  if (numbers.length === 0) {
    return { min: null, max: null, average: 0 };
  }
  const min = Math.min(...numbers);
  const max = Math.max(...numbers);
  const total = numbers.reduce((acc, n) => acc + n, 0);
  const average = Number((total / numbers.length).toFixed(2));
  return { min, max, average };
};

// latihan Modern Array Methods
// groupBy menggunakan reduce() 
export const groupBy = (arr, key) =>
  arr.reduce((acc, item) => {
    const groupKey = item[key];
    acc[groupKey] = acc[groupKey] || [];
    acc[groupKey].push(item);
    return acc;
  }, {});

// rata-rata nilai properti dari array of objects
export const averageBy = (arr, key) => {
  if (arr.length === 0) return 0;
  const total = arr.reduce((sum, item) => sum + item[key], 0);
  return Number((total / arr.length).toFixed(2));
};
