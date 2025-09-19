export interface Product {
    code: string;
    price: number;
  }
  
  export const productCatalogue: Product[] = [
    { code: 'R01', price: 32.95 },  // Red Widget
    { code: 'G01', price: 24.95 },  // Green Widget
    { code: 'B01', price: 7.95 }    // Blue Widget
  ];
  