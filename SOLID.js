// Single Responsibility Principle (SRP)
class Order {
    constructor(items) {
        this.items = items
    }

    calculateTotal() {
        return this.items.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0);
    }
}

class DiscountCalculator {
    calculateFlatDiscount(total, discountValue) {
        if(discountValue > total || discountValue < 0) {
            throw new Error('Invalid discount value')
        }
        if(total < 0){
            throw new Error('Invalid total')
        }
        return total - discountValue
    }

    calculatePercentageDiscount(total, percentageValue){
        if(percentageValue > 100 || percentageValue < 0) {
            throw new Error('Invalid discount percentage')
        }
        return total - (percentageValue * 0.01 * total)
    }

    calculateBOGODiscount(itemPrice, quantity){
        return (itemPrice * quantity) / 2
    }
}

// Open/Closed Principle

// Liskov Substitution Principle

// Interface Segregation Principle

// Dependency Inversion Principle