let products = [
    { id: 1, name: 'iPhone x', price: 400 },
    { id: 2, name: 'iPhone 11', price: 450 },
    { id: 3, name: 'iPhone 12', price: 500 },
    { id: 4, name: 'iPhone 13', price: 550 },
    { id: 5, name: 'iPhone 14', price: 600 },
];

let cart = [];

let table = document.querySelector(`table tbody`);
let productDiv = document.querySelector(`#productDiv`);
let totalSpan = document.querySelector('#totalSpan');
let newPhoneName = document.querySelector(`.PhoneName`);
let newPhonePrice = document.querySelector(`.PhonePrice`);

let AddNewProduct = () => {
    let lastId = products.length > 0 ? products[products.length - 1].id : 0;
    let name = newPhoneName.value.trim();
    let price = newPhonePrice.value.trim();

    if (name !== '' && price !== '') {
        let exists = products.some(el => el.name.toLowerCase() === name.toLowerCase());

        if (exists) {
            alert('This product name already exists!');
            return;
        }

        let newOBjProduct = {
            id: lastId + 1,
            name: name,
            price: price
        };

        products.push(newOBjProduct);
        newPhoneName.value = '';
        newPhonePrice.value = '';
        showProducts();

        const modal = bootstrap.Modal.getInstance(document.getElementById('exampleModal'));
        modal.hide();
    } else {
        alert('Please enter product name and price');
    }
};

let showProducts = () => {
    productDiv.innerHTML = '';
    products.forEach((el, index) => {
        productDiv.innerHTML += `
            <div class=" d-flex align-items-center justify-content-between p-3 bg-white shadow rounded border">
                <div>
                    <h1 class = "phoneName">${el.name}</h1>
                    <p >Price: 
                        <span class = "phonePrice"> ${el.price} </span>
                    </p>
                </div>
                <button onclick="addToCart(${el.id})" class="addToCartBtn btn btn-success">Add to cart</button>
            </div>
        `

    });
}

let resetBill = () => {
    table.innerHTML = '';
    totalSpan.innerText = '';
}

let getTotal = () => {
    let final = 0;
    cart.forEach((el) => {
        final += el.price * el.qty;
    });
    totalSpan.innerText = final;
};

let showCart = () => {
    table.innerHTML = '';
    cart.forEach((el, index) => {
        table.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${el.name}</td>
            <td>${el.price}</td>
            <td>
                <div class="d-flex align-items-center justify-content-center gap-2">
                    <button class="btn btn-danger"  onclick = "decreaseQty(${el.id})">-</button>
                    <p class = "productQty">${el.qty}</p>
                    <button class="btn btn-success"  onclick = "increaseQty(${el.id})">+</button>
                </div>
            </td>
            <td >${el.price * el.qty}</td>
            <td>
                <button class="btn btn-danger" onclick = "deleProduct(${el.id})"> Delete</button>
            </td>
        </tr>
        `;
    });
    getTotal();

};

let addToCart = (id) => {
    let selected = products.find(el => el.id === id);

    let newObj = {
        id: selected.id,
        name: selected.name,
        price: selected.price,
        qty: 1
    };

    let productIndex = cart.findIndex(el => el.id === selected.id);

    if (productIndex === -1) {
        cart.push(newObj);
    }
    else {
        cart[productIndex].qty += 1;
    }

    showCart();
};

let deleProduct = (id) => {
   cart = cart.filter(p => p.id !== id);
    showCart();

}

let increaseQty = (id) => {
    let product = cart.find(p => p.id === id);
    product.qty += 1;
    showCart();
}
let decreaseQty = (id) => {
    let product = cart.find(p => p.id === id);
    if (product.qty>1){
        product.qty -= 1;
    }else{
        cart = cart.filter(p => p.id !== id);
    }
    showCart();
}

showProducts();
showCart();




