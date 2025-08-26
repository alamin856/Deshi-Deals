// Function to Get Element by Id
    function getElement(id){
        const element = parseInt(document.getElementById(id).innerText)
        return element
}

// Curt Button Event Handler With DOM Tavers
// document.getElementById("kitchen-btn-1").addEventListener("click", function(){
//     const title = document.getElementById("kitchen-title-1").innerText;
//     const price = document.getElementById("kitchen-price-1").innerText;

//     const kitchenPrice1 = getElement("kitchen-price-1");
//     const totalPrice = getElement("total-price");
//     const currentTotalPrice = kitchenPrice1 + totalPrice;
//     document.getElementById("total-price").innerText = currentTotalPrice;

//     const quantity = getElement("total-quantity");
//     const totalQuantity = quantity+1
//     document.getElementById("total-quantity").innerText = totalQuantity;

//     const cartContainer = document.getElementById("cart-container")
//     const newCart = document.createElement("div");
//     newCart.innerHTML = `
//             <div class="bg-white flex items-center justify-between p-5 rounded-lg mb-[24px]">
//                 <img width="50" src="./assets/kitchen-1.png" alt="">
//                 <div>
//                     <h2 class="card-title text-[#111111] text-[1rem] font-semibold">${title}</h2>
//                     <p class="text-[#11111180] text-[1rem]"><span id="kitchen-price-1">${price}</span> TK</p>
//                 </div>
//             </div>
//     `
//     cartContainer.appendChild(newCart)
// })

// const cartBtns = document.getElementsByClassName("cart-btn");
// for(let cartBtn of cartBtns){
//     cartBtn.addEventListener("click", function(){
//         const productImg = cartBtn.parentNode.parentNode.children[0].children[0].src;
//         const productTitle = cartBtn.parentNode.parentNode.children[1].children[1].innerText;
//         const productPrice = parseInt(cartBtn.parentNode.parentNode.children[1].children[2].children[0].innerText);
//         const totalPrice = getElement("total-price");
//         const quantity = getElement("quantity");

//         const currentTotalPrice = productPrice+totalPrice;
//         document.getElementById("total-price").innerText = currentTotalPrice
//         const totalQuantity = quantity+1
//         document.getElementById("quantity").innerText = totalQuantity

//         const cartContainer = document.getElementById("cart-container");
//         const newCart = document.createElement("div");
//         newCart.innerHTML = `
//                 <div class="bg-white flex items-center justify-between p-5 rounded-lg mb-[24px]">
//                     <img width="50" src="${productImg}" alt="">
//                     <div>
//                         <h2 class="card-title text-[#111111] text-[1rem] font-semibold">${productTitle}</h2>
//                         <p class="text-[#11111180] text-[1rem]"><span id="kitchen-price-1">${productPrice}</span> TK</p>
//                     </div>
//                 </div>
//             `
//             cartContainer.appendChild(newCart)
//     })
// }

// document.getElementById("clear-btn").addEventListener("click", function(){
//     const cartContainer = document.getElementById("cart-container");
//         cartContainer.innerHTML = "";
//     const totalPrice = document.getElementById("total-price");
//         totalPrice.innerText = 0
//     const totalQuantity = document.getElementById("quantity");
//         totalQuantity.innerText = 0
// })

// Cart Button Event Handler With Event Delegate
document.getElementById("product-box").addEventListener("click", function(event){
    if(event.target.className.includes("cart-btn")){
        const cartBtn = event.target
        const productImg = cartBtn.parentNode.parentNode.children[0].children[0].src;
        const productTitle = cartBtn.parentNode.parentNode.children[1].children[1].innerText;
        const productPrice = parseInt(cartBtn.parentNode.parentNode.children[1].children[2].children[0].innerText);
        const totalPrice = getElement("total-price");
        const currentTotalPrice = productPrice + totalPrice;

        document.getElementById("total-price").innerText = currentTotalPrice
        const quantity = getElement("quantity");

        const totalQuantity = quantity + 1
        document.getElementById("quantity").innerText = totalQuantity

        const cartContainer = document.getElementById("cart-container");
        const newCart = document.createElement("div");
        newCart.innerHTML =  `             
            <div class="bg-white flex items-center justify-between p-5 rounded-lg mb-[24px]">
                 <img width="50" src="${productImg}" alt="">
                 <div>
                     <h2 class="card-title text-[#111111] text-[1rem] font-semibold">${productTitle}</h2>
                     <p class="text-[#11111180] text-[1rem]"><span id="kitchen-price-1">${productPrice}</span> TK</p>
                 </div>
             </div>
        `
        cartContainer.appendChild(newCart)
    }
})

// Clear Button Event Handler
document.getElementById("clear-btn").addEventListener("click", function(){
    const cartContainer = document.getElementById("cart-container");
        cartContainer.innerHTML = "";
    
    const totalPrice = document.getElementById("total-price");
        totalPrice.innerText = 0;

    const totalQuantity = document.getElementById("quantity");
        totalQuantity.innerText = 0;
})

