
class PercentageDiscount {
    constructor(percentage) {
        this.percentage = percentage;
    }

    calculate(total) {
        if (total < 0 || this.percentage < 0 || this.percentage > 100) {
            throw new Error("Invalid input");
        }

        return total - (total * this.percentage / 100);
    }
}

class FlatDiscount {
    constructor(amount) {
        this.amount = amount;
    }

    calculate(total) {
        if (total < 0 || this.amount < 0) {
            throw new Error("Invalid input");
        }

        return Math.max(0, total - this.amount);
    }
}

class DiscountService {
    constructor(discountStrategy) {
        this.discountStrategy = discountStrategy;
    }

    calculateFinalPrice(total) {
        return this.discountStrategy.calculate(total);
    }
}

// Usage
const percentage = new PercentageDiscount(20);
const flat = new FlatDiscount(100);

const service1 = new DiscountService(percentage);
const service2 = new DiscountService(flat);

console.log(service1.calculateFinalPrice(1000)); // 800
console.log(service2.calculateFinalPrice(1000)); // 900
