import { Product } from "./Product";

export interface Offer {
    apply(products: Product[]): number;
  }
  
  export class RedWidgetOffer implements Offer {
    apply(products: Product[]): number {
      let discount = 0;
      const redWidgets = products.filter(p => p.code === 'R01').length;
      
      if (redWidgets >= 2) {
        discount = Math.floor(redWidgets / 2) * 32.95 / 2;
      }
      return discount;
    }
  }
  