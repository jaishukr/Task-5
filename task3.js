function calculateBill(price, quantity) {
    return price * quantity;
}
let burgerPrice = 180;
let quantity = 3;
console.log("Total Bill : ₹" + calculateBill(burgerPrice, quantity));