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
    const container = document.getElementById("products");
    container.innerHTML = "";

    for (let i = 0; i < id.length; i++) {
        const card = document.createElement("div");
        card.className = "pCard";
        card.innerHTML = `
            <figure><img src="${imgLoc[i]}" alt="${name[i]}"></figure>
            <div class="pInfo">
                <p>${desc[i]}</p>
                <h3>$${price[i].toFixed(2)}</h3>
                <input type="button" value="Add to Cart" onclick="addCart(${id[i]})">
            </div>
        `;
        container.appendChild(card);
    }
}

function addCart(productId) {
    const found = cartId.indexOf(productId);
    if (found !== -1) {
        cartQty[found]++;
    } else {
        cartId.push(productId);
        cartQty.push(1);
    }
    updateCartDisplay();
}

function updateCartDisplay() {
    const cartDiv = document.getElementById("cart");
    cartDiv.innerHTML = "";

    let subTotal = 0;

    for (let i = 0; i < cartId.length; i++) {
        const pos = id.indexOf(cartId[i]);
        const lineTotal = price[pos] * cartQty[i];
        subTotal += lineTotal;
        cartDiv.innerHTML += `<p>${name[pos]} (x${cartQty[i]}) - $${lineTotal.toFixed(2)}</p>`;
    }

    const tax = subTotal * 0.13;
    const finalTotal = subTotal + tax;

    document.getElementById("subtotal").innerText = "Subtotal: $" + subTotal.toFixed(2);
    document.getElementById("tax").innerText = "HST (13%): $" + tax.toFixed(2);
    document.getElementById("total").innerText = "Total: $" + finalTotal.toFixed(2);
}

function checkout() {
    const nameInput = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const postal = document.getElementById("postal").value.trim();
    const message = document.getElementById("errors");
    message.innerHTML = "";

    if (nameInput.replace(/ /g, "").length < 2) {
        message.innerHTML = "Customer name must contain at least 2 characters.";
        return false;
    }
    if (!email.includes("@") || !email.includes(".")) {
        message.innerHTML = "Invalid email address.";
        return false;
    }
    const phonePattern = /^\(?\d{3}\)?[- ]\d{3}[- ]\d{4}$/;
    if (!validate(phonePattern, phone)) {
        message.innerHTML = "Invalid phone number format (123-456-7890).";
        return false;
    }
    const postalPattern = /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/;
    if (!validate(postalPattern, postal)) {
        message.innerHTML = "Invalid Canadian postal code.";
        return false;
    }
    if (cartId.length === 0) {
        message.innerHTML = "Cart cannot be empty.";
        return false;
    }

    generateReceipt();
    message.innerHTML = "Order placed successfully!";
    return false;
}

function generateReceipt() {
    const receiptDiv = document.getElementById("receipt");
    document.getElementById("receiptSection").style.display = "block";

    let subTotal = 0;
    let qtyThisOrder = 0;

    let table = `<h2>Receipt</h2>
        <table>
        <thead><tr><th>Item</th><th>Quantity</th><th>Price</th></tr></thead>
        <tbody>`;

    for (let i = 0; i < cartId.length; i++) {
        const pos = id.indexOf(cartId[i]);
        const lineTotal = price[pos] * cartQty[i];
        subTotal += lineTotal;
        qtyThisOrder += cartQty[i];

        table += `<tr>
            <td>${name[pos]}</td>
            <td>${cartQty[i]}</td>
            <td>$${lineTotal.toFixed(2)}</td>
        </tr>`;
    }

    const tax = subTotal * 0.13;
    const finalTotal = subTotal + tax;

    table += `</tbody>
        <tfoot>
            <tr><td colspan="2">Subtotal</td><td>$${subTotal.toFixed(2)}</td></tr>
            <tr><td colspan="2">HST 13%</td><td>$${tax.toFixed(2)}</td></tr>
            <tr><td colspan="2">Total</td><td>$${finalTotal.toFixed(2)}</td></tr>
        </tfoot>
        </table>`;

    receiptDiv.innerHTML = table;

    orderCount++;
    totalQuantity += qtyThisOrder;
    totalRevenue += finalTotal;

    updateSummary();
}

function updateSummary() {
    const summary = document.getElementById("summary");
    summary.innerHTML = `
        <p>Total Orders: ${orderCount}</p>
        <p>Total Quantity: ${totalQuantity}</p>
        <p>Total Revenue: $${totalRevenue.toFixed(2)}</p>
    `;
}

document.addEventListener("DOMContentLoaded", () => {
    loadProducts();
    document.getElementById("checkoutBtn").addEventListener("click", checkout);
});