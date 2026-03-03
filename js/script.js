const id = [111, 112, 113, 114];
const name = ['Chocolate Cake', 'Croissant', 'Cupcake', 'Macaron'];
const price = [15.99, 3.50, 4.25, 2.75];
const imgLoc = ['resources/chococake.jpg', 'resources/croissant.jpg', 'resources/cupcake.jpg', 'resources/macaron.jpg'];
const desc = ['Rich chocolate cake', 'Buttery croissant', 'Delicious cupcake', 'Colorful macaron'];

let cartId = [];
let cartQty = [];
let orderCount = 0;
let totalQuantity = 0;
let totalRevenue = 0;

function validate(pattern, input) {
    return pattern.test(input);
}

function loadProducts() {
    let container = document.getElementById("products");
    let output = "";
    for (let i = 0; i < id.length; i++) {
        output += `
            <div class="pCard">
                <figure>
                    <img src="${imgLoc[i]}">
                </figure>
                <div class="pInfo">
                    <p>${desc[i]}</p>
                    <h3>$ ${price[i].toFixed(2)}</h3>
                    <input type="button" value="Add to Cart" onclick="addCart(${id[i]})">
                </div>
            </div>
        `;
    }
    container.innerHTML = output;
}

function addCart(productId) {
    let found = cartId.indexOf(productId);
    if (found !== -1) {
        cartQty[found]++;
    } else {
        cartId.push(productId);
        cartQty.push(1);
    }
    updateCartDisplay();
}

function updateCartDisplay() {
    let cartDiv = document.getElementById("cart");
    cartDiv.innerHTML = "";
    let subTotal = 0;
    for (let i = 0; i < cartId.length; i++) {
        let productPos = id.indexOf(cartId[i]);
        let lineTotal = price[productPos] * cartQty[i];
        subTotal += lineTotal;
        cartDiv.innerHTML += `<p>${name[productPos]} (x${cartQty[i]}) - $${lineTotal.toFixed(2)}</p>`;
    }
    let tax = subTotal * 0.13;
    let finalTotal = subTotal + tax;
    document.getElementById("subtotal").innerHTML = "Subtotal: $" + subTotal.toFixed(2);
    document.getElementById("tax").innerHTML = "HST (13%): $" + tax.toFixed(2);
    document.getElementById("total").innerHTML = "Total: $" + finalTotal.toFixed(2);
}

function checkout() {
    let nameInput = document.getElementById("fullname").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let postal = document.getElementById("postal").value.trim();
    let promo = document.getElementById("promo").value.trim().toUpperCase();
    let message = document.getElementById("errors");
    message.innerHTML = "";

    let validName = false;
    if (nameInput.length >= 2) {
        for (let i = 0; i < nameInput.length; i++) {
            if (nameInput[i] !== " ") validName = true;
        }
    }
    if (!validName) {
        message.innerHTML = "Customer name must contain at least 2 non-space characters.";
        return false;
    }
    if (!email.includes("@") || !email.includes(".")) {
        message.innerHTML = "Invalid email address.";
        return false;
    }
    let phonePattern = /^\(?\d{3}\)?[- ]\d{3}[- ]\d{4}$/;
    if (!validate(phonePattern, phone)) {
        message.innerHTML = "Invalid phone number format (123-456-7890).";
        return false;
    }
    let postalPattern = /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/;
    if (!validate(postalPattern, postal)) {
        message.innerHTML = "Invalid Canadian postal code.";
        return false;
    }
    if (cartId.length === 0) {
        message.innerHTML = "Cart cannot be empty.";
        return false;
    }
    generateReceipt(promo);
    message.innerHTML = "Order placed successfully!";
    return false;
}

function generateReceipt(promoCode = "") {
    let receiptDiv = document.getElementById("receipt");
    let receiptSection = document.getElementById("receiptSection");
    receiptSection.style.display = "block";
    let subTotal = 0;
    let qtyThisOrder = 0;
    let receiptHTML = `<h2>Receipt</h2><table>
        <thead><tr><th>Product</th><th>Qty</th><th>Price</th></tr></thead><tbody>`;
    for (let i = 0; i < cartId.length; i++) {
        let productPos = id.indexOf(cartId[i]);
        let lineTotal = price[productPos] * cartQty[i];
        subTotal += lineTotal;
        qtyThisOrder += cartQty[i];
        receiptHTML += `<tr><td>${name[productPos]}</td><td>${cartQty[i]}</td><td>$${lineTotal.toFixed(2)}</td></tr>`;
    }
    receiptHTML += `</tbody></table>`;
    let discount = 0;
    if (promoCode === "SAVE") {
        discount = subTotal * 0.10;
        subTotal -= discount;
    }
    let tax = subTotal * 0.13;
    let finalTotal = subTotal + tax;
    receiptHTML += `<p>Discount: $${discount.toFixed(2)}</p>
        <p>HST (13%): $${tax.toFixed(2)}</p>
        <h3>Total: $${finalTotal.toFixed(2)}</h3>`;
    receiptDiv.innerHTML = receiptHTML;
    orderCount++;
    totalQuantity += qtyThisOrder;
    totalRevenue += finalTotal;
    updateSummary();
}

function updateSummary() {
    let summary = document.getElementById("summary");
    summary.innerHTML = "<p>Total Orders: " + orderCount + "</p>" +
        "<p>Total Quantity: " + totalQuantity + "</p>" +
        "<p>Total Revenue: $" + totalRevenue.toFixed(2) + "</p>";
}

document.addEventListener("DOMContentLoaded", function () {
    loadProducts();
    document.getElementById("checkoutBtn").addEventListener("click", checkout);
});