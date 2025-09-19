import { Basket } from '../models/Basket';
import { StandardDeliveryCharge } from '../models/DeliveryCharge';
import { RedWidgetOffer } from '../models/Offer';

describe('Basket', () => {

  it('should calculate total for B01, G01 ', () => {
    const basket = new Basket(
      new StandardDeliveryCharge(),
      new RedWidgetOffer()  // Offer doesn't apply here, as there are no Red Widgets
    );
    basket.addProduct('B01');
    basket.addProduct('G01');
    
    expect(basket.total()).toBe(37.85);  // 15.90 for products + 4.95 for delivery
  });

  it('should calculate total for R01, R01 with offer', () => {
    const basket = new Basket(
      new StandardDeliveryCharge(),
      new RedWidgetOffer()  // Offer applies here
    );
    basket.addProduct('R01');
    basket.addProduct('R01');
    
    expect(basket.total()).toBe(54.37);  // Expected total after applying the discount
  });

  it('should calculate total for R01, G01', () => {
    const basket = new Basket(
      new StandardDeliveryCharge(),
      new RedWidgetOffer()  // Offer doesn't apply here, as only one Red Widget
    );
    basket.addProduct('R01');
    basket.addProduct('G01');
    
    expect(basket.total()).toBe(60.85);  // 65.85 for products + 2.95 for delivery
  });

  it('should calculate total for B01, B01, R01, R01, R01 ', () => {
    const basket = new Basket(
      new StandardDeliveryCharge(),
      new RedWidgetOffer()  // Offer applies here
    );
    basket.addProduct('B01');
    basket.addProduct('B01');
    basket.addProduct('R01');
    basket.addProduct('R01');
    basket.addProduct('R01');
    
    expect(basket.total()).toBe(98.27);  // 65.90 for products + 0 for free delivery
  });

});
