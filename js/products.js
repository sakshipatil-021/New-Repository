
const products = [
{
    id:1,
    name:"Laptop",
    price:50000,
    image:"https://wallpapers.com/images/featured/laptop-murjp1nk4lp1idlt.jpg"
},


{
    id:2,
    name:"Phone",
    price:25000,
    image:"https://www.pngitem.com/pimgs/m/109-1097388_feature-phone-mobile-phone-transparent-background-hd-png.png"
},
{
    id:3,
    name:"Headphones",
    price:3000,
    image:"https://headphones.com/cdn/shop/articles/MV16xx_1dfa3ee7-a3d0-4cfd-8249-0b4a01ae970f.jpg?crop=center&height=750&v=1744330017&width=1000"
},
{
    id:4,
    name:"Smart watch",
    price:5000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxuQJ-2Z7Bl4_FIIqkyb2xHdyt-g84LMpIcjFfDmQ3FA&s=10"
},
{
    id:5,
    name:"Speaker",
    price:5900,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0AEksSPj-SxxBfa7I8wzMBJ9JcbFR36Zaa3SccElF_w&s=10"
},
{
    id:6,
    name:"Camera",
    price:60000,
    image:"https://t3.ftcdn.net/jpg/07/80/21/78/360_F_780217812_WapX66xCGgnFlD5Pvgv30LgDlgwBIgOh.jpg"

},

{
    id:7,
    name:"Monitor",
    price:70000,
    image:"https://www.simplyshopping.in/cdn/shop/products/81aGVHsC6HL._SL1500_2048x.jpg?v=1622975941"

},
{
    id:8,
    name:"Tab",
    price:25000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpNRtDwPZA32KKmI0Yo68ePmYRSmmAt46CmQWG9riYvg&s=10"

},
{
    id:9,
    name:"Printer",
    price:80000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQj_yguD50UlMT5FQ7yUERSHaAWbmb78G4laaDec9ksEg&s=10"

},
{
    id:10,
    name:"Bluetooth",
    price:6000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlX8QMIaEQykRR7nbGGTuajNE9bietdo4X7oVDeGuYPA&s=10"

},
{
    id:11,
    name:"wifi",
    price:6200,
    image:"https://static.vecteezy.com/system/resources/thumbnails/044/244/680/small/a-wifi-extender-blue-wifi-symbol-connected-smart-home-photo.jpg"

},
{
    id:12,
    name:"Microphone",
    price:20000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTukH72gOZBeuJ9BK984fExdII18hcLEwc2zE1g6qu_zpwRJA_EJEsxXjCW&s=10"

},
{
    id:13,
    name:"Charger",
    price:1000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8mRdGgCfgIIfVUZvoLqvGkPKxDHWqeogIdll4P08Q-w&s=10"

},
{
    id:14,
    name:"Security Camera",
    price:52000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSk7J9TEjSVhT7mUwAyJpXJV1-ZOv6_M1t-xF3fEXLMQA&s=10"

},
{
    id:15,
    name:"Clock",
    price:6000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTS2_8Xb6Lkw-UtL8DpUMetnLz62sxI_1PJAt5rTzYBsQ&s=10"

},
{
    id:16,
    name:"Mouse",
    price:3000,
    image:"https://png.pngtree.com/background/20230527/original/pngtree-an-elegant-computer-mouse-with-blue-glowing-lights-picture-image_2770471.jpg"

},
{
    id:17,
    name:"Scanner",
    price:45000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCM0G5fIcOmyCVohSoClXYxc_oMj0Xg4BSsA11WdekWg&s=10"

},
{
    id:18,
    name:"Projector",
    price:80000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQtK-9E3Bwwg8KQEu53GQrkN0RWZE4_n0lVEZO_LUTJVK8Lz6iJlRXKiqr&s=10"

},
{
    id:19,
    name:"USB drive",
    price:10000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDWiC2sHIBzlkSnLHE-sKSDiwDLEuq711h-ZR4RnAp-Q&s=10"

},
{
    id:20,
    name:"Bulb",
    price:5000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9VTxmf69zt036X0tqCX9TON5SjuO6fg0GymNW3KRiGw&s=10"


},


];

const productDiv = document.getElementById("products");
let cart = JSON.parse(localStorage.getItem("cart")) || [];

products.map((product) => {
    productDiv.innerHTML += `
    <div class="card">
        <img src="${product.image}">
        <h2>${product.name}</h2>
        <p>₹${product.price}</p>

        <button onclick="addToCart(${product.id})">
            Add to Cart
        </button>
    </div>
    `;
});

function addToCart(id) {
    const product = products.find((item) => item.id === id);
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added successfully");
}

function goToCart() {
    window.location.href = "cart.html";
}

function logout() {
    window.location.href = "index.html";
}