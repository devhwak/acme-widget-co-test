import { Basket } from './models/Basket';
import { StandardDeliveryCharge } from './models/DeliveryCharge';
import { RedWidgetOffer } from './models/Offer';

const basket = new Basket(
  new StandardDeliveryCharge(),
  new RedWidgetOffer()
);

// Add products to the basket
basket.addProduct('B01');
basket.addProduct('G01');
console.log('Total:', basket.total()); // Should print: $37.85

basket.addProduct('R01');
basket.addProduct('R01');
console.log('Total:', basket.total()); // Should print: $54.37

basket.addProduct('R01');
basket.addProduct('G01');
console.log('Total:', basket.total()); // Should print: $60.85

basket.addProduct('B01');
basket.addProduct('B01');
basket.addProduct('R01');
basket.addProduct('R01');
basket.addProduct('R01');
console.log('Total:', basket.total()); // Should print: $98.27
