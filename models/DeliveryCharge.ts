export interface DeliveryChargeStrategy {
    calculate(total: number): number;
  }
  
  export class StandardDeliveryCharge implements DeliveryChargeStrategy {
    calculate(total: number): number {
      if (total < 50) {
        return 4.95;
      } else if (total < 90) {
        return 2.95;
      }
      return 0;
    }
  }
  