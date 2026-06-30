function processOrder(stepFunction) {
    console.log("Order Received");
    stepFunction();
}
function prepareFood() {
    console.log("Preparing Food");
    console.log("Out for Delivery");
    console.log("Delivered");
}
processOrder(prepareFood);