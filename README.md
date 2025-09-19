# Acme Widget Co - Sales System

## Problem Statement

This system is designed to manage the basket and apply pricing rules for Acme Widget Co. The company sells three products and offers discounts based on the basket's total. There are also special offers such as "buy one red widget, get the second half price."

## Features

1. **Product Catalogue**: The system manages three products:
   - Red Widget (R01) - $32.95
   - Green Widget (G01) - $24.95
   - Blue Widget (B01) - $7.95

2. **Delivery Charges**:
   - Orders under $50: $4.95 delivery charge
   - Orders under $90: $2.95 delivery charge
   - Orders over $90: Free delivery

3. **Offers**:
   - Buy 1 Red Widget, get the second one at half price.

4. **Basket**:
   - Add products to the basket.
   - Calculate the total price including discounts and delivery charges.

## Usage

1. Clone the repository.
2. Install dependencies with `npm install`.
3. Run the code with `npm run start`.
4. Run the test with `npm run test`.

## Assumptions

- The product codes are predefined and can be expanded as needed.
- The delivery charge rules and offers are simple but can be extended for more complex scenarios.
- The system does not handle invalid product codes well; if an invalid code is added, it will throw an error.

## Future Enhancements

- Add more offers (e.g., discounts on multiple products).
- Introduce more flexible delivery charge strategies.
