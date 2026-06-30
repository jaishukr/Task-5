function* luckyDraw() {
  const coupons = [
    "10% Off",
    "20% Off",
    "50% Off",
    "Better Luck Next Time"
  ];

  for (const coupon of coupons) {
    yield coupon;
  }
}
const draw = luckyDraw();
console.log(draw.next().value); 
console.log(draw.next().value); 
console.log(draw.next().value); 
console.log(draw.next().value); 
console.log(draw.next().value); 