# Tiny Shop receipts

Prints the receipts for Tiny Shop, a small cafe and corner shop.

Run the tests:

    npm test

See a sample receipt:

    npm run preview

## Discount codes

The till accepts two codes:

- **SAVE10** takes 10% off the whole order
- **SAVE25** takes 25% off the whole order, for staff only

Unknown codes are ignored, so the customer pays the full price.
