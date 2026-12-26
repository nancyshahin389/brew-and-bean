// Add product to cart

function addToCart(productName) {
    alert(productName + " has been added to your cart!");
}


// Special Offer

function orderSpecial() {
    alert("Caramel Macchiato ordered! You got 20% OFF.");
}


// Contact Form

function sendMessage(event) {
    event.preventDefault();
    let name = document.getElementById("name").value;
    alert("Thank you " + name + "! Your message has been sent.");
}