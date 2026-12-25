// delivery.js - Delivery fee calculator
// Rules: Free delivery for members or orders of 50 GEL or more.
// Otherwise, delivery costs 3 GEL + 0.5 GEL per km.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const baseFee = 3;
const pricePerKm = 0.5;
let deliveryFee = baseFee + distanceKm * pricePerKm;

// decision
let message;

if (isMember || orderTotal >= 50) {
    deliveryFee = 0;
    message = "Free delivery";
} else {
    message = "Paid delivery";
}

// result
console.log(`Order: ${orderTotal} GEL, Distance: ${distanceKm} km, Member: ${isMember}, Delivery: ${deliveryFee} GEL, ${message}.`);
