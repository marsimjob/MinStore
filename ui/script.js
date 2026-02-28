
// Update cart count on page load
document.addEventListener("DOMContentLoaded", function () {
    var count = localStorage.getItem("cartCount");
    if (count === null) {
        count = "0";
        localStorage.setItem("cartCount", count);
    }
    var cartNumber = document.querySelector(".cart-count");
    if (cartNumber) {
        cartNumber.textContent = count;
    }

    // Add click listeners to all "Lägg i varukorg" buttons
    var addButtons = document.querySelectorAll(".product-card button");
    addButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            var current = parseInt(localStorage.getItem("cartCount")) || 0;
            current++;
            localStorage.setItem("cartCount", String(current));
            var badge = document.querySelector(".cart-count");
            if (badge) badge.textContent = current;
        });
    });
});

function handleCheckout() {
    const selectedPayment = document.querySelector('input[name="payment"]:checked');

    // Check if cart is empty
    var cartCount = parseInt(localStorage.getItem("cartCount")) || 0;
    if (cartCount === 0) {
        showErrorMessage("Varukorgen är tom. Det finns inget att köpa.");
        return;
    }

    // Check if a payment method is selected
    if (!selectedPayment) {
        showErrorMessage("Vänligen välj en betalningsmetod.");
        return;
    }

    // Swish and PayPal are not available
    if (selectedPayment.value === "swish") {
        showErrorMessage("Swish är inte tillgängligt just nu. Vänligen välj en annan betalningsmetod.");
        return;
    }

    if (selectedPayment.value === "paypal") {
        showErrorMessage("PayPal är inte tillgängligt just nu. Vänligen välj en annan betalningsmetod.");
        return;
    }

    // Success - clear cart count and redirect
    localStorage.setItem("cartCount", "0");
    const orderId = "ORD-" + Date.now();
    localStorage.setItem("orderId", orderId);
    localStorage.setItem("orderTotal", "12 998 kr");
    localStorage.setItem("orderPayment", selectedPayment.value);
    localStorage.setItem("orderDate", new Date().toLocaleDateString("sv-SE"));
    window.location.href = "succeed.html";
}

function showErrorMessage(message) {
    // Remove existing popup
    const existing = document.getElementById("error-popup");
    if (existing) existing.remove();

    const overlay = document.createElement("div");
    overlay.id = "error-popup";
    overlay.className = "popup-overlay";

    overlay.innerHTML =
        '<div class="popup-box error-popup-box">' +
            '<h3>Fel</h3>' +
            '<p>' + message + '</p>' +
            '<button onclick="closePopup()">Stäng</button>' +
        '</div>';

    document.body.appendChild(overlay);
}

function closePopup() {
    const modal = document.getElementById("error-popup");
    if (modal) modal.remove();
}
