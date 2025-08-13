let products = JSON.parse(localStorage.getItem('products')) || [
    { id: 1, name: 'iPhone X', price: 400, qty: 5 },
    { id: 2, name: 'iPhone 11', price: 450, qty: 3 },
    { id: 3, name: 'iPhone 12', price: 500, qty: 2 }
];
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Pointers for both pages
let table = document.querySelector(`table tbody`);
let productDiv = document.querySelector(`#productDiv`);
let totalSpan = document.querySelector('#totalSpan');
let newPhoneName = document.querySelector(`.PhoneName`);
let newPhonePrice = document.querySelector(`.PhonePrice`);
let newPhoneQty = document.querySelector(`.PhoneQty`);
let adminTable = document.querySelector(`.productTable tbody`);

function saveProducts() {
    localStorage.setItem('products', JSON.stringify(products));
}
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

/**Add product to admin */
let AddNewProduct = () => {
    let lastId = products.length > 0 ? products[products.length - 1].id : 0;
    let name = newPhoneName.value.trim();
    let price = parseFloat(newPhonePrice.value.trim());
    let qty = parseInt(newPhoneQty.value.trim());

    if (name && !isNaN(price) && !isNaN(qty) && qty > 0) {
        let exists = products.some(el => el.name.toLowerCase() === name.toLowerCase());
        if (exists) {
            alert('This product name already exists!');
            return;
        }
        products.push({ id: lastId + 1, name, price, qty });
        saveProducts();
        newPhoneName.value = '';
        newPhonePrice.value = '';
        newPhoneQty.value = '';
        if (typeof shoAdminProduct !== 'undefined') shoAdminProduct();
        bootstrap.Modal.getInstance(document.getElementById('exampleModal')).hide();
    } else {
        alert('Please enter valid product name, price and quantity');
    }
};


/** Product card in index */
let showProducts = () => {
    if (!productDiv) return;
    productDiv.innerHTML = '';
    products.forEach((el) => {
        productDiv.innerHTML += `
            <div class="d-flex align-items-center justify-content-between p-3 bg-white shadow rounded border">
                <div>
                    <h1 class="phoneName">${el.name}</h1>
                    <p>Price: <span class="phonePrice">${el.price}</span></p>
                    <p>Available: <span class="phoneQty">${el.qty}</span></p>
                </div>
                <button onclick="addToCart(${el.id})" class="btn btn-success">Add to cart</button>
            </div>
        `;
    });
};

let resetBill = () => {
    cart = [];
    saveCart();
    showCart();
};

let getTotal = () => {
    let final = cart.reduce((sum, el) => sum + el.price * el.qty, 0);
    if (totalSpan) totalSpan.innerText = final;
};


/** Bill table in index */
let showCart = () => {
    if (!table) return;
    table.innerHTML = '';
    cart.forEach((el, index) => {
        table.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${el.name}</td>
            <td>${el.price}</td>
            <td>
                <div class="d-flex align-items-center justify-content-center gap-2">
                    <button class="btn btn-danger" onclick="decreaseQty(${el.id})">-</button>
                    <p class="productQty">${el.qty}</p>
                    <button class="btn btn-success" onclick="increaseQty(${el.id})">+</button>
                </div>
            </td>
            <td>${el.price * el.qty}</td>
            <td>
                <button class="btn btn-danger" onclick="deleteFromCart(${el.id})">Delete</button>
            </td>
        </tr>
        `;
    });
    getTotal();
};


/**Add To card function */
let addToCart = (id) => {
    let selected = products.find(el => el.id === id);
    if (!selected || selected.qty <= 0) {
        alert("Out of stock!");
        return;
    }
    let productIndex = cart.findIndex(el => el.id === id);
    if (productIndex === -1) {
        cart.push({ ...selected, qty: 1 });
    } else {
        if (cart[productIndex].qty < selected.qty) {
            cart[productIndex].qty++;
        } else {
            alert("No more stock available!");
        }
    }
    saveCart();
    showCart();
};

let deleteFromCart = (id) => {
    cart = cart.filter(p => p.id !== id);
    saveCart();
    showCart();
};

let increaseQty = (id) => {
    let product = cart.find(p => p.id === id);
    let stock = products.find(p => p.id === id)?.qty || 0;
    if (product && product.qty < stock) {
        product.qty++;
        saveCart();
        showCart();
    } else {
        alert("Reached max stock!");
    }
};
let decreaseQty = (id) => {
    let product = cart.find(p => p.id === id);
    if (product.qty > 1) {
        product.qty--;
    } else {
        cart = cart.filter(p => p.id !== id);
    }
    saveCart();
    showCart();
};

/**Show product table in dashboard */
let shoAdminProduct = () => {
    if (!adminTable) return;
    adminTable.innerHTML = '';
    products.forEach((el, index) => {
        adminTable.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${el.name}</td>
                <td>${el.price}</td>
                <td>${el.qty}</td>
                <td class="d-flex gap-2"> 
                    <button class="btn btn-warning" onclick="editProduct(${el.id})">Edit</button>
                    <button class="btn btn-danger" onclick="deleteProduct(${el.id})">Delete</button>
                </td>
            </tr>
        `;
    });
};

/** delet from dashboard*/
let deleteProduct = (id) => {
    products = products.filter(p => p.id !== id);
    saveProducts();
    if (typeof showProducts !== 'undefined') showProducts();
    if (typeof shoAdminProduct !== 'undefined') shoAdminProduct();
};


/** Edit  dashboard***/
let editProduct = (id) => {
    let product = products.find(p => p.id === id);
    if (!product) return;

    let newName = prompt("Enter new name", product.name);
    let newPrice = parseFloat(prompt("Enter new price", product.price));
    let newQty = parseInt(prompt("Enter new quantity", product.qty));

    if (newName && !isNaN(newPrice) && !isNaN(newQty) && newQty >= 0) {
        product.name = newName.trim();
        product.price = newPrice;
        product.qty = newQty;
        saveProducts();
        if (typeof showProducts !== 'undefined') showProducts();
        if (typeof shoAdminProduct !== 'undefined') shoAdminProduct();
    } else {
        alert("Invalid input!");
    }
};

// Initial calls
showProducts();
showCart();
shoAdminProduct();