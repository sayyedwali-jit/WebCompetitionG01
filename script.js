let cartData = JSON.parse(localStorage.getItem("cart")) || [];

window.onload = updateCartCount;

/* ADD TO CART */
function addCart(btn){

  let card = btn.parentElement;

  let image = card.querySelector("img").src;
  let name = card.querySelector("h3").innerText;
  let price = card.querySelector("p:last-of-type").innerText;

  cartData.push({image,name,price});

  localStorage.setItem("cart", JSON.stringify(cartData));

  updateCartCount();

  alert("Product added to cart!");
}

/* CART COUNT */
function updateCartCount(){

  cartData = JSON.parse(localStorage.getItem("cart")) || [];

  let count = document.getElementById("cartCount");

  if(count){
    count.innerText = cartData.length;
  }
}

/* LOAD CART PAGE */
function loadCart(){

  let container = document.getElementById("cartItems");
  if(!container) return;

  container.innerHTML = "";

  cartData.forEach((item,index)=>{

    let div = document.createElement("div");

    div.innerHTML = `
      <div style="
      display:flex;
      align-items:center;
      gap:15px;
      margin:10px;
      background:white;
      padding:10px;
      border-radius:8px;">

        <img src="${item.image}"
        style="width:80px;height:80px;object-fit:contain;">

        <div>
          <b>${item.name}</b><br>
          ${item.price}<br>
          <button onclick="deleteItem(${index})">Delete</button>
        </div>
      </div>
    `;

    container.appendChild(div);
  });
}

/* DELETE ITEM */
function deleteItem(index){

  cartData.splice(index,1);

  localStorage.setItem("cart", JSON.stringify(cartData));

  updateCartCount();

  loadCart();
}

/* DEVELOPER */
function showDev(){
  let dev=document.getElementById("developer");
  dev.style.display="block";
  dev.scrollIntoView({behavior:"smooth"});
}

/* IMAGE POPUP */
function openPopup(src){
  document.getElementById("popup").style.display="flex";
  document.getElementById("popupImg").src=src;
}

function closePopup(){
  document.getElementById("popup").style.display="none";
}