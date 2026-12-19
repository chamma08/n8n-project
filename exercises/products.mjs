const res = await fetch("https://dummyjson.com/products?limit=100");
if (!res.ok) throw new Error(`Request failed: ${res.status}`);

const { products } = await res.json();

const total = products.reduce((sum, p) => sum + p.price, 0);
const average = total / products.length;

console.log(`Products: ${products.length}`);
console.log(`Average price: ${average.toFixed(2)}`);
