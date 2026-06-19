/* =========================
   PINK BAG BOUTIQUE
========================= */

let cart =
JSON.parse(
localStorage.getItem("cart")
) || [];

/* =========================
   เพิ่มสินค้า
========================= */

function addToCart(name, price){

    const found =
    cart.find(
    item => item.name === name
    );

    if(found){

        found.quantity++;

    }else{

        cart.push({
            name:name,
            price:price,
            quantity:1
        });

    }

    localStorage.setItem(
    "cart",
    JSON.stringify(cart)
    );

    alert("👜 เพิ่มสินค้าลงตะกร้าแล้ว");

}

/* =========================
   โหลดตะกร้า
========================= */

function loadCart(){

    const container =
    document.getElementById(
    "cartContainer"
    );

    if(!container) return;

    cart =
    JSON.parse(
    localStorage.getItem("cart")
    ) || [];

    if(cart.length === 0){

        container.innerHTML = `

        <div class="empty-cart">

        <h3>🛒</h3>

        <p>
        ยังไม่มีสินค้าในตะกร้า
        </p>

        <br>

        <a href="store.html">

        <button class="pink-btn">
        เลือกซื้อสินค้า
        </button>

        </a>

        </div>

        `;

        updateSummary();

        return;
    }

    let html = "";

    cart.forEach((item,index)=>{

        html += `

        <div class="cart-item">

        <img src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500">

        <div class="cart-info">

        <h3>${item.name}</h3>

        <p>
        ฿${item.price.toLocaleString()}
        </p>

        <div class="quantity">

        <button
        onclick="decreaseQty(${index})">
        -
        </button>

        <span>
        ${item.quantity}
        </span>

        <button
        onclick="increaseQty(${index})">
        +
        </button>

        </div>

        </div>

        <button
        class="delete-btn"
        onclick="removeItem(${index})">

        🗑️

        </button>

        </div>

        `;

    });

    container.innerHTML = html;

    updateSummary();

}

/* =========================
   เพิ่มจำนวน
========================= */

function increaseQty(index){

    cart[index].quantity++;

    saveCart();

}

/* =========================
   ลดจำนวน
========================= */

function decreaseQty(index){

    if(cart[index].quantity > 1){

        cart[index].quantity--;

    }

    saveCart();

}

/* =========================
   ลบสินค้า
========================= */

function removeItem(index){

    cart.splice(index,1);

    saveCart();

}

/* =========================
   บันทึกตะกร้า
========================= */

function saveCart(){

    localStorage.setItem(
    "cart",
    JSON.stringify(cart)
    );

    loadCart();

}

/* =========================
   คำนวณยอดรวม
========================= */

function updateSummary(){

    let subtotal = 0;

    let count = 0;

    cart.forEach(item=>{

        subtotal +=
        item.price *
        item.quantity;

        count +=
        item.quantity;

    });

    const total = subtotal;

    const itemCount =
    document.getElementById(
    "itemCount"
    );

    const subtotalText =
    document.getElementById(
    "subtotal"
    );

    const totalText =
    document.getElementById(
    "totalPrice"
    );

    if(itemCount){

        itemCount.textContent =
        count;

    }

    if(subtotalText){

        subtotalText.textContent =
        "฿" +
        subtotal.toLocaleString();

    }

    if(totalText){

        totalText.textContent =
        "฿" +
        total.toLocaleString();

    }

}

/* =========================
   ชำระเงิน
========================= */

function checkout(){

    if(cart.length === 0){

        alert(
        "กรุณาเลือกสินค้าก่อน"
        );

        return;

    }

    alert(
    "🎉 สั่งซื้อสำเร็จ ขอบคุณที่ใช้บริการ Pink Bag Boutique"
    );

    localStorage.removeItem(
    "cart"
    );

    location.reload();

}

/* =========================
   โหลดอัตโนมัติ
========================= */

document.addEventListener(
"DOMContentLoaded",
function(){

    loadCart();

    updateSummary();

});