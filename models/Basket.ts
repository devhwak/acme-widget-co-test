import { Product, productCatalogue } from "./Product";
import { DeliveryChargeStrategy } from "./DeliveryCharge";
import { Offer } from "./Offer";

export class Basket {
  private products: Product[] = [];
  private deliveryStrategy: DeliveryChargeStrategy;
  private offer: Offer;

  constructor(deliveryStrategy: DeliveryChargeStrategy, offer: Offer) {
    this.deliveryStrategy = deliveryStrategy;
    this.offer = offer;
  }

  addProduct(productCode: string): void {
    const product = productCatalogue.find((p) => p.code === productCode);
    if (product) {
      this.products.push(product);
    } else {
      throw new Error(`Product with code ${productCode} not found.`);
    }
  }

  total(): number {
    const productTotal = this.products.reduce(
      (total, product) => total + product.price,
      0
    );

    const offerDiscount =
      Math.round(this.offer.apply(this.products) * 100) / 100;

    const deliveryCost = this.deliveryStrategy.calculate(
      productTotal - offerDiscount
    );

    const finalTotal = productTotal - offerDiscount + deliveryCost;

    return Math.round(finalTotal * 100) / 100;
  }
}
