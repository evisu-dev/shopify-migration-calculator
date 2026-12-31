// Run with Node.js 20+ or import estimate() into an ES module.
import { pathToFileURL } from 'node:url';

export function estimate(products, orders) {
  if (![products, orders].every(n => Number.isInteger(n) && n >= 0 && n <= 100000)
      || products + orders === 0) {
    throw new RangeError('Use 0–100000 whole records per type and at least one record in total.');
  }
  const jobs = (productLimit, orderLimit) => {
    const productJobs = Math.ceil(products / productLimit);
    const orderJobs = Math.ceil(orders / orderLimit);
    return { productJobs, orderJobs, total: productJobs + orderJobs };
  };
  return { Basic: jobs(5000, 1000), Big: jobs(50000, 10000) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  if (args.length !== 2 || !args.every(s => /^\d+$/.test(s))) {
    console.error('Usage: node batches.mjs PRODUCTS ORDERS');
    process.exitCode = 1;
  } else {
    try {
      console.table(estimate(...args.map(Number)));
    } catch (err) {
      console.error(err.message);
      process.exitCode = 1;
    }
  }
}
