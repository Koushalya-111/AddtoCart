let navbar = document.getElementById("navbar")
window.addEventListener("scroll", () => {
    if (window.scrollY > 70) {
        navbar.classList.add("nav_active");
    } else {
        navbar.classList.remove("nav_active");
    }
})

let cart_counter = document.querySelector(".cart_number");
let counter = 0;
let i;
const cart_btn = document.getElementById("cart_button");
const nav_float = document.querySelector(".add_nav");
const p_name = document.querySelectorAll(".pro_name");
const price = document.querySelectorAll(".cart_price")
let ul = document.getElementById("addedCart_items");
let add_cart = document.querySelectorAll(".btn");
const cart_images = document.querySelectorAll(".cart_img")

cart_btn.addEventListener("click", () => {
    nav_float.classList.toggle("add_active");
});


for (let i = 0; i < add_cart.length; i++) {
    let item = p_name[i].innerHTML;
    let item1 = price[i].innerHTML;
    add_cart[i].addEventListener("click", () => {
        alert("Added Successfull")
        counter = counter + 1;
        cart_counter.innerText = counter;
        const li = document.createElement("li");
        li.id = "list"
        const img = document.createElement("img");
        img.id = "citem_img"
        img.src = cart_images[i].src;
        li.innerHTML = item;
        li.innerHTML = item1;
        const h4 = document.createElement("h4");
        h4.innerHTML = item;
        const p = document.createElement("p");
        p.innerHTML = "X";
        p.id = "cross";
        p.addEventListener("click", () => {
            p.parentElement.remove();
            counter = counter - 1;
            cart_counter.innerText = counter;
        })
        li.appendChild(p)
        li.prepend(h4);
        li.prepend(img);
        ul.appendChild(li);
    })
}

// let cart_price = document.querySelectorAll(".cart_price");
// let a = parseInt(cart_price[3].innerText.replace(",", ""));
// let b = parseInt(cart_price[4].innerText.replace(",", ""));
// let res = a + b;
// console.log(res)

let totalAmount = 0;
let totalText = document.getElementById("total");

for (let i = 0; i < add_cart.length; i++) {

    add_cart[i].addEventListener("click", () => {

        let itemPrice = parseInt(price[i].innerText.replace(",", ""));

        totalAmount += itemPrice;
        totalText.innerText = totalAmount;

        // remove click
        cross.addEventListener("click", () => {
            totalAmount -= itemPrice;
            totalText.innerText = totalAmount;
        });
    });
}


function handleClick()
{
    alert("Button hs been clicked");
}