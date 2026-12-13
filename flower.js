

// ADD TO CART

const cartButtons = document.querySelectorAll(".product-card button");

let cart = [];

cartButtons.forEach(button => {

    button.addEventListener("click", function() {

        const productCard = this.parentElement;

        const productName = productCard.querySelector("h3").innerText;

        cart.push(productName);

        alert(productName + " added to cart! 🛒");

        console.log("Your Cart:", cart);

    });

});


// FLOWER SELECTION
const flowerCards = document.querySelectorAll(".flower-card");

flowerCards.forEach(card => {
    card.addEventListener("click", function() {
        flowerCards.forEach(item => {
            item.style.border = "1px solid #D4AF72";
        });

        this.style.border = "3px solid #850033";
    });
});


// STYLE SELECTION
const styleButtons = document.querySelectorAll(".style-options button");

styleButtons.forEach(button => {
    button.addEventListener("click", function() {
        styleButtons.forEach(btn => {
            btn.style.backgroundColor = "white";
            btn.style.color = "#850033";
        });

        this.style.backgroundColor = "#850033";
        this.style.color = "white";
    });
});


// REQUIREMENTS
const requirements = document.querySelector(".garland-options textarea");


// WHATSAPP ORDER
const orderButton = document.querySelector(".order-btn");

orderButton.addEventListener("click", function() {

    const selectedFlower = document.querySelector(
        ".flower-card[style*='border']"
    );

    const selectedStyle = document.querySelector(
        ".style-options button[style*='rgb(133, 0, 51)']"
    );

    const selectedSize = document.querySelector(
        '.size-options input[type="radio"]:checked'
    );

    if (!selectedFlower || !selectedStyle) {
        alert("Please choose flower and style!");
        return;
    }

    const flower = selectedFlower.querySelector("h4").innerText;
    const style = selectedStyle.innerText;
    const size = selectedSize.parentElement.innerText;
    const notes = requirements.value;

    const message =
        "NS FLOWER GARDEN ORDER\n\n" +
        "Flower: " + flower + "\n" +
        "Style: " + style + "\n" +
        "Size: " + size + "\n" +
        "Requirements: " + (notes || "None");

    const phoneNumber = "7200785698";

    window.open(
        "https://wa.me/" + phoneNumber + "?text=" +
        encodeURIComponent(message),
        "_blank"
    );
});

// CART COUNT

let cartCount = 0;

const addButtons = document.querySelectorAll(
    ".product-card button"
);

addButtons.forEach(button => {

    button.addEventListener("click", function() {

        if (this.innerText === "Order") {
            return;
        }

        cartCount++;

        document.getElementById("cart-count").innerText = cartCount;

    });

});

// ORDER CONFIRMATION

const confirmButton = document.getElementById("confirmOrder");

confirmButton.addEventListener("click", function () {

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const address = document.getElementById("customerAddress").value.trim();

    const payment = document.querySelector(
        'input[name="payment"]:checked'
    ).value;

    if (name === "" || phone === "" || address === "") {
        alert("Please fill all customer details!");
        return;
    }

    let message =
        "🌸 NS FLOWER GARDEN ORDER 🌸\n\n" +
        "Name: " + name + "\n" +
        "Mobile: " + phone + "\n" +
        "Address: " + address + "\n" +
        "Payment: " + payment + "\n\n";

    if (payment === "Online") {
        message += "Please send the payment QR code.";
    } else {
        message += "Cash on Delivery selected.";
    }

    const whatsappNumber = "7200785698";

    const whatsappURL =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

    document.getElementById("successMessage").textContent =
        "Thank you! Your order details have been sent. 🌸";

});