let menu = document.querySelector('#menu-bar');
let navbar = document.querySelector('.navbar');
let header = document.querySelector('.header-2');

menu.addEventListener('click', () =>{
    menu.classList.toggle('fa-times');
    navbar.classList.toggle('active');
});

window.onscroll = () =>{
    menu.classList.remove('fa-times');
    navbar.classList.remove('active');

    if(window.scrollY > 150){
        header.classList.add('active');
    }else{
        header.classList.remove('active');
    }

}



/*کد سبد خرید */
document.addEventListener('DOMContentLoaded', function () {
    let cart = [];

    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();
            const productElement = e.target.closest('.box');
            const productName = productElement.querySelector('h3').innerText;
            const productPrice = parseInt(productElement.querySelector('.price').innerText.replace(/[^0-9]/g, ''));

            const product = {
                name: productName,
                price: productPrice
            };

            cart.push(product);
            console.log(cart);
            alert(productName + ' به سبد خرید اضافه شد.');
        });
    });

    const cartButton = document.getElementById('cart-button');
    const cartPopup = document.getElementById('cart-popup');
    const closeButton = document.querySelector('.close');
    const cartItems = document.getElementById('cart-items');
    const totalPriceElement = document.getElementById('total-price');

    cartButton.addEventListener('click', function () {
        updateCartPopup();
        cartPopup.style.display = 'block';
    });

    closeButton.addEventListener('click', function () {
        cartPopup.style.display = 'none';
    });

    window.addEventListener('click', function (event) {
        if (event.target == cartPopup) {
            cartPopup.style.display = 'none';
        }
    });

    function updateCartPopup() {
        cartItems.innerHTML = '';
        let totalPrice = 0;

        cart.forEach((item, index) => {
            const li = document.createElement('li');
            li.innerHTML = `
                <button class="remove-item" data-index="${index}">حذف</button>
                <span>${item.name}</span>
                <span class="price">${item.price} تومان</span>
            `;
            cartItems.appendChild(li);
            totalPrice += item.price;
        });

        totalPriceElement.innerText = totalPrice + ' تومان';

        const removeItemButtons = document.querySelectorAll('.remove-item');
        removeItemButtons.forEach(button => {
            button.addEventListener('click', function () {
                const index = this.getAttribute('data-index');
                cart.splice(index, 1);
                updateCartPopup();
            });
        });
    }
});

