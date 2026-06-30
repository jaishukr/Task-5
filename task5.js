function calculateFinalAmount(price, discount) {
    return price - discount;
}
let price = 5000;
let discount = 500;
console.log("Final Amount : ₹" + calculateFinalAmount(price, discount));