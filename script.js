(() => {
  if(window.location.pathname==="/" || window.location.pathname.endsWith("index.html") ){
    init()
  }else{
    console.log("wrong page :( ");
  }
  function init (){
      console.log(" init tetiklendi");
    CreateHtml(),
    CreateCss(),
    Setevent()
  };
  function CreateHtml() {
    //! const url = "https://gist.githubusercontent.com/sevindi/8bcbde9f02c1d4abe112809c974e1f49/raw/9bf93b58df623a9b16f1db721cd0a7a539296cf0/products.json";
    //! cors hatası aldığım için dosyayı json olarak indirdim  
    const url = "./products.json"
    const main_container = `
        <section class="container">
          <div class="header">
            <h2 class="carousel-title" >Beğenebileceğinizi Düşündüklerimiz</h2>
          </div>
          <button class="prev">
             <i class="fa-solid fa-arrow-left"></i>
          </button>
          <div class="carousel-wrapper"></div>
          <button class="next">
             <i class="fa-solid fa-arrow-right"></i>
          </button>
        </section>
        `;
  if (!document.querySelector(".container")) {
  document.body.insertAdjacentHTML("afterbegin", main_container);
}
   
  let products = JSON.parse(localStorage.getItem("products"));
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  console.log(favorites);
  if (!products) {
    const products = fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("✅ fetch ile data geldi:", data);
        localStorage.setItem("products", JSON.stringify(data));
        createProduct(data,favorites);
      });
  } else {
    createProduct(products,favorites);
  }
   function createProduct (products,favorites) {
    console.log(favorites);
    const carouselwrapper = document.querySelector(".carousel-wrapper");
    products.forEach((product) => {
        
        const calculated_discount = product?.original_price !== product.price
            ? Math.round(Math.abs(((product.original_price - product.price) /product.original_price *100)))
            : null;
          
        const [whole, decimal] = product.price.toString().split("."); 
      
        const product_html = `
           <div class="product-wrapper">
             <span class="heart-icon ${favorites.includes(String(product.id)) ? "active" : ""}" data-id="${product.id}">
              ♡
             </span>
             <img src="${product.img}" alt="${product.name}"  class="product-image" data-url="${product.url}"  >
             <p class="product-name">
             <b class= "product-brand" >${product.brand}</b>
             <span>-${product.name}</span>
             </p>
             <div class="spacer"></div>
             <div class="product-price-wrapper">
              <div class="product-top-section" >
               ${product.original_price !== product.price 
                ?`<s class="product_original_price">${product.original_price} TL</s>` 
                :""
              }
              ${product.original_price !== product.price 
                ? `<span class="discount"> %${calculated_discount} </span>`
                : ""
              }
              </div>
              <div class="current-price-wrapper">
               ${product.original_price !== product.price ? `<span class="big">${whole}</span><span class="small">.${decimal} TL</span>` 
               : `<span class="big-not-discount">${whole}</span><span class="small-not-discount">.${decimal} TL</span> ` }
               
              </div> 
            </div>
   
           </div>
    `;
      carouselwrapper.insertAdjacentHTML("beforeend",product_html);
      });
    
   };

  
 };
 // CSS start
 function CreateCss(){

   const css =`
  
/* Container */
.container {
  position: relative;
  width: 100%;
  max-width: 1200px; 
  margin: 0 auto;
  padding: 0 16px;
}

/* === Başlık === */
.header {
  padding-left: 40px; 
  margin-bottom: 10px;
}

.carousel-title {
  display:flex
  height:40px
  width:200px
  
  font-size: 14px;
  font-weight: 700;
  margin: 0;
  color: #2b2f33;
}
  

/* === Carousel === */
.carousel-wrapper {
  display: flex;
  gap: 16px;
  overflow-x: auto;
  scroll-behavior: smooth;
  padding: 10px 40px;
  box-sizing: border-box;
}

.carousel-wrapper::-webkit-scrollbar {
  display: none; 
}

.carousel-wrapper .product-wrapper {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 200px;
  min-width: 200px;
  background: #fff;
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 12px;
  box-sizing: border-box;
  flex-shrink: 0;
  transition: border-color 0.3s ease;
}

/*  prduct hover */ 

.carousel-wrapper .product-wrapper:hover {
  border-color: #007bff;          
}

/* Kalp ikonu */
.heart-icon {
  position: absolute;
  top: 8px;
  right: 8px;
  font-size: 18px;
  color: #ccc;
  cursor: pointer;
  transition: color 0.2s ease;
}

.heart-icon.active {
  color: red;
}

/* Ürün adı */
.product-wrapper .product-image {
  width: 100%;
  height: auto;
  object-fit: contain;
  cursor: pointer;
}

.product-wrapper .product-name {
  font-size: 12px;
  color: #2b2f33;
  text-overflow: ellipsis;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  display: -webkit-box;
  margin-bottom: 10px;
}

.product-wrapper .product-name .product-brand {
  font-weight: 600;
  font-size: 12px;
  color: #333;
}

/* === Fiyat alanı === */
.product-price-wrapper {
  display: flex;
  flex-direction: column;
  margin-top: auto;
}

.product-top-section {
  display: flex;
  align-items: center;
  gap: 6px;
}

.product_original_price {
  color: #a2b1bc;
  font-size: 13px;
  text-decoration: line-through;
}

.product-top-section .discount {
  font-family: Quicksand-SemiBold;
  background-color: #00a365;
  color: #fff;
  border-radius: 16px; 
  padding: 0px 6px;
  font-size: 12px;
  text-align: center;
  font-weight: 600;
}

/* güncel fiyat */
.current-price-wrapper {
  font-family: Quicksand-SemiBold;
  font-weight: 700;
  line-height: 20px;
 
}

.current-price-wrapper .big {
  font-size: 20px;
   color: #00a365;
}

.current-price-wrapper .small {
  font-size: 14px;
  vertical-align: top;
   color: #00a365;
}
.current-price-wrapper .small-not-discount {
  color:#2b2f33
}
.current-price-wrapper .big-not--discount {
 color:#2b2f33
}

/*  Prev  Next butonları  */
.prev,
.next  {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255,255,255,0.95);
  border: 1px solid #ddd;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 1px rgba(0,0,0,0.1);
  z-index: 10;
  font-size: 18px;
  color: #333;
}
  i{
   width:50%;
   height:50%
  }


/* default */
.prev { left: -30px; }
.next { right: -30px; }

/* Tablet */
@media (max-width: 1199px) {
  .prev { left: -20px; }
  .next { right: -20px; }
}

/* Mobile */
@media (max-width: 767px) {
  .prev { left: 10px; }
  .next { right: 10px; }
  .prev, .next {
    width: 32px;
    height: 32px;
    font-size: 16px;
  }
}

/* === Responsive === */
@media (max-width: 992px) { /* tablet */
  .carousel-wrapper .product-wrapper {
    width: 160px;
    min-width: 160px;
  }
}

@media (max-width: 768px) { 
  .carousel-wrapper {
    padding: 10px 20px;
  }

  .carousel-wrapper .product-wrapper {
    width: 140px;
    min-width: 140px;
  }

  .carousel-title {
    font-size: 16px;
  }

  .prev,
  .next  {
    width: 32px;
    height: 32px;
    font-size: 16px;
  }
}

@media (max-width: 480px) {
  .carousel-wrapper {
    gap: 10px;
  }
  .carousel-wrapper .product-wrapper {
    width: 120px;
    min-width: 120px;
    padding: 8px;
  }
  .carousel-title {
    font-size: 14px;
  }
}

   `
   const create_style = document.createElement("style");
   create_style.innerHTML=css;
  document.head.appendChild(create_style);
 
 };

 function Setevent(){
  const wrapper = document.querySelector(".carousel-wrapper");
  const prevBtn = document.querySelector(".prev");
  const nextBtn = document.querySelector(".next");

  document.body.onclick = ((e)=>{

    if(e.target.getAttribute("class")?.includes("fa-arrow-left")){
      wrapper.scrollBy({left:-236,behavior:"smooth"})
    }
    if(e.target.getAttribute("class")?.includes("fa-arrow-right")){
      console.log("tıknladnı")
      wrapper.scrollBy({left:236,behavior:"smooth"})
    }
     if(e.target.getAttribute("class")?.includes("prev")){
      wrapper.scrollBy({left:-236,behavior:"smooth"})
    }
    if(e.target.getAttribute("class")?.includes("next")){
      console.log("tıknladnı")
      wrapper.scrollBy({left:236,behavior:"smooth"})
    }
    if(e.target.getAttribute("class")?.includes("heart-icon")){
      const id = e.target.dataset.id
      console.log(id);
      let favorites = JSON.parse(localStorage.getItem("favorites")) ||  []

    
      if(favorites.includes(id)){
        favorites = favorites.filter(item=> item !==id )
        e.target.classList.remove("active");
      }else{
        favorites.push(id)
        e.target.classList.add("active");
      }
      localStorage.setItem("favorites",JSON.stringify(favorites));
      // ramda tutulduğundan değişiklikleri kaydetmek için  local storage e tekrar yazıyorum 
    }
    if(e.target.classList.contains("product-image")){
      const url = e.target.dataset.url;
       url ? window.open(url,"_blank") : "";
    }
  })
 }

 init()
})();




