# Shopify migration batch calculator

Moving **5,001 products and 1,001 orders** in separate Matrixify jobs? Plan for **4 jobs on Basic** or **2 on Big**. The calculator rounds each record type up independently.

[**Try Runcheck in your browser →**](https://runcheck-migration.evisu-works.workers.dev/#github)  
Free pilot through **January 28, 2027 at 11:34 JST**. No signup, file uploads or store credentials. Counts stay in the browser. The site counts activity by traffic source and offers an optional pricing survey. The local calculator below works offline after the pilot ends.

## Run locally

Use Node.js 20 or later. No package installation, API keys or network calls.

```sh
git clone https://github.com/evisu-dev/shopify-migration-calculator.git
cd shopify-migration-calculator
node batches.mjs 5001 1001
node --test
```

| Plan | Product jobs | Order jobs | Total |
| --- | ---: | ---: | ---: |
| Basic | 2 | 2 | 4 |
| Big | 1 | 1 | 2 |

The first argument is products, the second is orders. Enter 0 to skip one type. Each count must be a whole number from 0 to 100,000, with at least one record overall.

### Use in a planning script

```js
import { estimate } from './batches.mjs';

const { Basic, Big } = estimate(12500, 2400);
console.log(Basic.total, Big.total); // 6 2
```

## How the estimate works

| Matrixify plan | Products per job | Orders per job |
| --- | ---: | ---: |
| Basic | 5,000 | 1,000 |
| Big | 50,000 | 10,000 |

For each plan, add `ceil(products / productLimit)` and `ceil(orders / orderLimit)`. Count products and orders, not variant or line-item rows. Check [Matrixify’s current plan limits](https://matrixify.app/pricing/) before scheduling a migration. File size, dependencies, retries and incremental imports may require extra jobs. This estimates job counts only.

## Cutover checklist

- [ ] Record the export cutoff, time zone, currency and stable source IDs.
- [ ] Rehearse with a small sample. Confirm how existing IDs are matched before retrying any import.
- [ ] Save the result of each job. Separate rejected rows from records already imported.
- [ ] Identify changes since the cutoff. Check for duplicates before applying the delta.
- [ ] Compare unique IDs and amounts in the same currency after each run. Investigate missing and unexpected IDs separately.

### Worked example: matching totals can hide errors

The following fictional orders illustrate a manual check. The calculator does not read orders or run reconciliation.

| Order | Source (USD) | Run 1 | Run 2 | Result after retry |
| --- | ---: | ---: | ---: | --- |
| A | 100 | 90 | 100 | Fixed |
| B | 200 | 210 | 200 | Fixed |
| C | 300 | 310 | 310 | Still open |
| D | 400 | 390 | 400 | Fixed |
| E | 500 | 500 | 490 | New mismatch |
| F | 600 | 590 | 600 | Fixed |
| **Total** | **2,100** | **2,090** | **2,100** | **2 open** |

Run 2 balances because the $10 excess on C cancels the $10 shortfall on E. Check both orders before sign-off.

Independent planning aid by Evisu Works. No affiliation with Shopify or Matrixify. Please keep customer data and store exports out of public issues.
