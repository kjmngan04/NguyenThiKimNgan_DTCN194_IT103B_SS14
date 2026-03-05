const products = [
  { id: 1, name: "Bánh Chưng", price: 150000, img: "BTTH/BTTH-IT103B-Session-14-main/img/banhchung.webp" },
  { id: 2, name: "Giò Lụa", price: 180000, img: "./img/giolua.jpg" },
  { id: 3, name: "Cành Đào", price: 500000, img: "./img/canhdao.webp" },
  { id: 4, name: "Mứt Tết", price: 120000, img: "./img/muttet.webp" },
  { id: 5, name: "Lì Xì (Tệp)", price: 20000, img: "./img/lixi.webp" },
  { id: 6, name: "Dưa Hấu", price: 60000, img: "./img/duahau.jpg" },
];

const cart = [
  {
    id: 1,
    product: {
      id: 1,
      name: "Bánh Chưng",
      price: 150000,
      img: "BTTH/BTTH-IT103B-Session-14-main/img/banhchung.webp",
    },
    quantity: 2,
  },
  {
    id: 2,
    product: {
      id: 6,
      name: "Dưa Hấu",
      price: 60000,
      img: "./img/duahau.jpg",
    },
    quantity: 24,
  },
];
const productListElement = document.querySelector("#product-list");
const cartListElement = document.querySelector("#cart-list");
const formatCurrency = (price) => {
  return price.toLocaleString("it-IT", { style: "currency", currency: "VND" });
};
const renderProducts = (products) => {
  if (Array.isArray(products)) {
    let productCartHTML = "";
    products.forEach((product) => {
      productCartHTML += `
            <div class="product-card">
                    <img src="${product.img}" alt="">
                    <h3>${product.name}</h3>
                    <p class="price">${formatCurrency(product.price)}</p>
                    <button onclick="addToCart(${product.id})" class="btn-add" id="btn-add-${product.id}">Thêm vào giỏ</button>
                </div>
            `;
    });
    productListElement.innerHTML = productCartHTML;
  }
};
renderProducts(products);
const renderCart = (cart) => {
  if (Array.isArray(cart)) {
    if (cart.length == 0) {
      cartListElement.innerHTML =
        '<li class="empty-msg">Chưa có món nào...</li>';
      return;
    }
    const cartMap = cart.map((element) => {
      return `
        <li>
                        <span class="cart-item-name">${element.product.name}</span>                         <div>
                           <span class="cart-item-price">${formatCurrency(element.product.price)}đ</span>
                         <button onclick="removeFromCart(${element.id})" class="btn-remove">X</button>
                        </div>
                   </li>
        `;
    });
    cartListElement.innerHTML = cartMap.join("");
  }
};
renderCart(cart);
const addToCart = (id) => {
  const findProduct = products.find((product) => product.id === id);
  if (findProduct) {
    const newCart = {
      id: cart.length + 1,
      product: findProduct,
      quantity: 1,
    };
    cart.push(newCart);
    renderCart(cart);
  } else {
    alert("Khong tim thay san pham");
  }
};
const removeFromCart = (id) => {
  console.log("delete");
  const newCart = cart.filter((item) => item.id !== id);

  cart.length = 0;
  cart.push(...newCart);

  renderCart(cart);
};