/* script.js - Smash Burguer Delivery (com carrinho flutuante central) */

const WHATSAPP_NUMBER = '5542999067042';
const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}?text=`;

/* === CATEGORIES & PRODUCTS === */
const CATEGORIES = [
  { id: 'Especiais', label: 'Especiais', img: 'categorias img/especiaiss.png'},
  { id: 'Tradicionais', label: 'Tradicionais', img: 'categorias img/tradicional.png' },
  { id: 'Pizzas', label: 'Pizzas', img: 'categorias img/pizzas.jpg' },
  { id: 'Porções', label: 'Porções', img: 'categorias img/porção.png' },
  { id: 'Combos', label: 'Combos', img: 'categorias img/combos.png' },
  { id: 'Bebidas', label: 'Bebidas', img: 'categorias img/bebidas.png' }
];



const PRODUCTS = [
  // ESPECIAISlogo samuray.png
  { id:'esp1', category:'Especiais', name:'Duplo Burguer', desc:'Pão, dois hambúrgueres, queijo, cheddar,bacon, barbecue, pepino e molho.', price:29.90, img:'imagens/Cheeseburger duplo com queijo derretido e queijo azul _ Foto Premium.jpeg', adicionais:[{name:'Extra hambúrguer', price:8.00},{name:'Extra bacon', price:6.00},{name:'Extra cheddar', price:5.00},{name:'Molho barbecue extra', price:2.00}] },
  { id:'esp2', category:'Especiais', name:'Burguer de Costela', desc:'Pão, hamburguer, queijo, cheddar,marmelada de cebola, costela bovina acebolada, queijo,tchimichuri, pepino, alface, tomate e molho.', price:29.90, img:'imagens/Hambúrguer artesanal.jpeg', adicionais:[{name:'Extra costela', price:10.00},{name:'Extra alface', price:3.00},{name:'Extra tomate', price:3.00},{name:'Tchimichuri extra', price:3.00}] },
  { id:'esp3', category:'Especiais', name:'Bacon Cheese', desc:'Pão, hamburguer, bacon queijo chedar, creme de queijo, barbecue, alfaçe, queijo, tomate e molho.', price:29.90, img:'imagens/American Food fans.jpeg', adicionais:[{name:'Extra bacon', price:6.00},{name:'Extra cheddar', price:5.00},{name:'Extra tomate', price:3.00},{name:'Creme de queijo extra', price:4.00}] },
  { id:'esp4', category:'Especiais', name:'Blumenau', desc:'Pão, hamburguer suíno, marmelada de cebola, queijo cheddar, molho barbecue, quijo, mussarela, ovo, pepino, alfaçe, tomate e molho', price:29.90, img:"imagens/XBLUMENAU.jpg", adicionais:[{name:'Extra ovo', price:4.00},{name:'Extra mussarela', price:5.00},{name:'Extra cebola', price:2.50},{name:'Extra alface', price:3.00}] },
  { id:'esp5', category:'Especiais', name:'Alcatra Supremo', desc:'Pão, tiras de alcatra acebolada, molho de mostarda e mel, queijo, alface, tomate e molho.', price:29.90, img:'imagens/alcatrasupremo.jpg', adicionais:[{name:'Extra alcatra', price:9.00},{name:'Extra alface', price:3.00},{name:'Extra tomate', price:3.00},{name:'Molho mostarda e mel extra', price:2.00}] },
  { id:'esp6', category:'Especiais', name:'Costela ao BBQ', desc:'Pão, costela suína, molho barbecue, bacon crisp, queijo, alface, tomate e molho', price:29.90, img:"imagens/COSTELABBQQ.jpg", adicionais:[{name:'Extra costela', price:10.00},{name:'Extra bacon', price:6.00},{name:'Extra alface', price:3.00},{name:'Molho barbecue extra', price:2.00}] },


  // TRADICIONAIS
  { id:'cla1', category:'Tradicionais', name:'X-Burger', desc:'Pão, hambúrguer, queijo, presunto e molho.', price:18.90, img:'imagens/xbaacon.jpg', adicionais:[{name:'Extra hambúrguer', price:8.00},{name:'Extra presunto', price:4.00},{name:'Extra queijo', price:4.00}] },
  { id:'cla2', category:'Tradicionais', name:'X-Salada', desc:'Pão, Hambúrguer, queijo, presunto, alface, tomate e molho.', price:19.90, img:'imagens/xsalada.jpg', adicionais:[{name:'Extra alface', price:3.00},{name:'Extra tomate', price:3.00},{name:'Extra presunto', price:4.00},{name:'Extra queijo', price:4.00}] },
  { id:'cla3', category:'Tradicionais', name:'X-Bacon', desc:'Pão, hamburguer, queijo, presunto, bacon, alface, tomate e molho.', price:23.90, img:'imagens/xbascon (1).jpeg', adicionais:[{name:'Extra bacon', price:6.00},{name:'Extra alface', price:3.00},{name:'Extra tomate', price:3.00},{name:'Extra presunto', price:4.00}] },
  { id:'cla4', category:'Tradicionais', name:'X-Egg', desc:'Pão, hamburguer, queijo, presunto, ovo, alface, tomatte e molho.', price:23.90, img:'imagens/x egg.jpeg', adicionais:[{name:'Extra ovo', price:4.00},{name:'Extra alface', price:3.00},{name:'Extra bacon', price:6.00},{name:'Extra presunto', price:4.00}] },
  { id:'cla5', category:'Tradicionais', name:'X-Calabresa', desc:'Pão, hamburguer, queijo, presunto, calabresa acebolada, alface, tomate e molho.', price:23.90, img:'imagens/xcalabresa.jpeg', adicionais:[{name:'Extra calabresa', price:5.00},{name:'Extra alface', price:3.00},{name:'Extra tomate', price:3.00},{name:'Extra presunto', price:4.00}] },
  { id:'cla6', category:'Tradicionais', name:'X-Beeg', desc:'Pão, hamburguer, queijo, presunto, bacon, ovo, alface, tomate e molho.', price:28.90, img:'imagens/xbeeg.jpeg', adicionais:[{name:'Extra bacon', price:6.00},{name:'Extra ovo', price:4.00},{name:'Extra queijo', price:4.00},{name:'Extra alface', price:3.00}] },
 
  // COMBOS
  { id:'com1', category:'Combos', name:'Salada img ilustrativa', desc:'Pão, hamburguer, queijo, tomate e molho.', price:24.90, img:'imagens/comboss.jpg', adicionais:[{name:'Extra queijo', price:4.00},{name:'Extra tomate', price:3.00},{name:'Extra hambúrguer', price:8.00}] },
  { id:'com2', category:'Combos', name:'Bacon img ilustrativa', desc:'Pão, hamburguer, queijo, presunto, bacon, alface, tomate e molho.', price:27.90, img:'imagens/comboss.jpg', adicionais:[{name:'Extra bacon', price:6.00},{name:'Extra presunto', price:4.00},{name:'Extra queijo', price:4.00},{name:'Extra alface', price:3.00}] },
  { id:'com3', category:'Combos', name:'Begg img ilustrativa', desc:'Pão, hamburguer, queijo, presunto, bacon, ovo, queijo, presunto, alface, tomate e molho.', price:29.90, img:'imagens/comboss.jpg', adicionais:[{name:'Extra bacon', price:6.00},{name:'Extra ovo', price:4.00},{name:'Extra presunto', price:4.00},{name:'Extra queijo', price:4.00}] },
  { id:'com4', category:'Combos', name:'Duplo img ilustrativa', desc:'Pão, 2 hamburguer, queijo, mussarela, bacon, pepino azedo e molho.', price:28.90, img:'imagens/comboss.jpg', adicionais:[{name:'Extra hambúrguer', price:8.00},{name:'Extra bacon', price:6.00},{name:'Extra mussarela', price:5.00}] },
  { id:'com5', category:'Combos', name:'Costela img ilustrativa', desc:'Pão, hamburguer, cheddar, costela chimi churi, pepinio, queijo, alface, tomate e molho.', price:32.90, img:'imagens/comboss.jpg', adicionais:[{name:'Extra costela', price:10.00},{name:'Extra cheddar', price:5.00},{name:'Extra alface', price:3.00},{name:'Tchimichuri extra', price:3.00}] },
  { id:'com6', category:'Combos', name:'Frango img ilustrativa', desc:'Pão, frango grelhado, acebolado, queijo, alface, tomate e molho', price:25.90, img:'imagens/comboss.jpg', adicionais:[{name:'Extra frango', price:7.00},{name:'Extra queijo', price:4.00},{name:'Extra alface', price:3.00},{name:'Extra tomate', price:3.00}] },
 
  // BEBIDAS
  { id:'beb1', category:'Bebidas', name:'Coca-Cola Lata 350ml', desc:'Refrescante e Gelada.', price:5.00, img:'imagens/cocalata.jpeg' },
  { id:'beb2', category:'Bebidas', name:'Guaraná Lata 350ml', desc:'Refrescante e Gelada', price:5.00, img:'imagens/Guaraná Antarctica.jpeg' },
  { id:'beb3', category:'Bebidas', name:'Pepsi 350ml', desc:'Refrescante e Gelada.', price:5.00, img:'imagens/pepsilata.jpeg' },
  { id:'beb4', category:'Bebidas', name:'Sukita Uva 350ml', desc:'Refrescante e gelada.', price:5.00, img:'imagens/Lata de Sukita Uva.jpeg' },
  { id:'beb5', category:'Bebidas', name:'Brahma lata 350ml', desc:'Refrescante e Gelada.', price:6.00, img:'imagens/brahmalata.jpeg' },
  { id:'beb6', category:'Bebidas', name:'skol lata 350ml', desc:'Refrescante e Gelada.', price:6.00, img:'imagens/skollata.jpeg' },
  { id:'beb7', category:'Bebidas', name:'Kaiser lata 350ml', desc:'Refrescante e Gelada', price:6.00, img:'imagens/kaiser lata.jpeg' },
  
  // PIZZAS
  { id:'piz1', category:'Pizzas', name:'Calabresa', desc:'Molho de tomate, queijo mozzarela, calabresa fatiada e cebola.', price:42.00, img:'imagens/pizza calabresa.jpg', tamanhos:[{name:'Média', price:42.00},{name:'Grande', price:65.00},{name:'Gigante', price:82.00}], adicionais:[{name:'Bacon', precos:[4.00,6.00,8.00]},{name:'Milho', precos:[2.00,3.00,5.00]}] },
  { id:'piz2', category:'Pizzas', name:'Frango com Catupiry', desc:'Molho de tomate, frango desfiado, queijo mozzarela e catupiry.', price:42.00, img:'imagens/Pizza Catupiry.jpg', tamanhos:[{name:'Média', price:42.00},{name:'Grande', price:65.00},{name:'Gigante', price:82.00}], adicionais:[{name:'Catupiry', precos:[4.00,6.00,8.00]},{name:'Milho', precos:[2.00,3.00,5.00]}] },
  { id:'piz3', category:'Pizzas', name:'Quatro Queijos', desc:'Molho de tomate, mozzarela, provolone, gorgonzola e parmesão.', price:42.00, img:'imagens/queijo tradicional.jpg', tamanhos:[{name:'Média', price:42.00},{name:'Grande', price:65.00},{name:'Gigante', price:82.00}], adicionais:[{name:'Bacon', precos:[4.00,6.00,8.00]},{name:'Tomate', precos:[2.00,3.00,5.00]}] },
  { id:'piz4', category:'Pizzas', name:'Portuguesa', desc:'Molho de tomate, presunto, ovo, cebola, azeitona, queijo mozzarela e milho.', price:42.00, img:'imagens/pizzaportuguesa.jpg', tamanhos:[{name:'Média', price:42.00},{name:'Grande', price:65.00},{name:'Gigante', price:82.00}], adicionais:[{name:'Bacon', precos:[4.00,6.00,8.00]},{name:'Calabresa', precos:[4.00,6.00,8.00]},{name:'Milho', precos:[2.00,3.00,5.00]},{name:'Cebola', precos:[2.00,3.00,5.00]}] },
 
  // PORÇÕES
  { id:'por1', category:'Porções', name:'Alcatra acebolada', desc:'Alcatra suculenta com cebola caramelizada.', price:24.90, img:'imagens/alcatra acebolada.jpeg', tamanhos:[{name:'Pequena - 300g', price:24.90},{name:'Média - 500g', price:33.90},{name:'Grande - 750g', price:42.90}] },
  { id:'por2', category:'Porções', name:'Camarão', desc:'Camarão fresco e saboroso.', price:24.90, img:"imagens/CAMARÃO.jpg", tamanhos:[{name:'Pequena - 250g', price:24.90},{name:'Média - 400g', price:33.90},{name:'Grande - 600g', price:42.90}] },
  { id:'por3', category:'Porções', name:'Batata cheddar e bacon', desc:'Batata crocante com bacon e cheddar.', price:24.90, img:'imagens/batata com bacon.jpg', tamanhos:[{name:'Pequena - 300g', price:24.90},{name:'Média - 500g', price:33.90},{name:'Grande - 750g', price:42.90}] },
  { id:'por4', category:'Porções', name:'Batata simples', desc:'Batata crocante e quentinha.', price:24.90, img:'imagens/batatasimples.jpg', tamanhos:[{name:'Pequena - 300g', price:24.90},{name:'Média - 500g', price:33.90},{name:'Grande - 750g', price:42.90}] },
  { id:'por5', category:'Porções', name:'Isca de Frango', desc:'Frango acebolado e douradinho.', price:24.90, img:'imagens/Isca de frango acebolada_ fica pronta em 15 minutos!.jpeg', tamanhos:[{name:'Pequena - 300g', price:24.90},{name:'Média - 400g', price:33.90},{name:'Grande - 600g', price:42.90}] },
  { id:'por6', category:'Porções', name:'Filé de Tilápia', desc:'Filé de tilápia fresco na brasa.', price:24.90, img:'imagens/filá de tilápia.jpeg', tamanhos:[{name:'Pequena - 250g', price:24.90},{name:'Média - 400g', price:33.90},{name:'Grande - 600g', price:42.90}] }

];

/* === STATE === */
let cart = JSON.parse(localStorage.getItem('samuray_cart') || '[]');
let activeCategory = CATEGORIES[0].id;

/* === ELEMENTS === */
const categoriesEl = document.getElementById('categories');
const productGrid = document.getElementById('productGrid');
const catalogTitle = document.getElementById('catalogTitle');

const productModal = document.getElementById('productModal');
const productBackdrop = document.getElementById('productBackdrop');
const closeProductModal = document.getElementById('closeProductModal');
const modalProductImg = document.getElementById('modalProductImg');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalPrice = document.getElementById('modalPrice');
const modalAddBtn = document.getElementById('modalAddBtn');

const cartButton = document.getElementById('openCart');
const cartCountEl = document.getElementById('cartCount');
const cartModal = document.getElementById('cartModal');
const cartBackdrop = document.getElementById('cartBackdrop');
const closeCartModal = document.getElementById('closeCartModal');
const cartItemsEl = document.getElementById('cartItems');
const subtotalEl = document.getElementById('subtotal');
const totalEl = document.getElementById('total');
const obsEl = document.getElementById('obs');
const checkoutBtn = document.getElementById('checkoutBtn');

/* === HELPERS === */
const formatBRL = n => Number(n).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const saveCart = () => localStorage.setItem('samuray_cart', JSON.stringify(cart));
const updateCartCount = () => {
  const count = cart.reduce((s, it) => s + it.qty, 0);
  if (cartCountEl) cartCountEl.textContent = count;
};

/* === CATEGORIES RENDER === */
function renderCategories(){
  categoriesEl.innerHTML = '';
  CATEGORIES.forEach(cat => {
    const div = document.createElement('div');
    div.className = 'category' + (cat.id === activeCategory ? ' active' : '');
    div.innerHTML = `
      <button class="category-btn" data-cat="${cat.id}">
        <img class="cat-pic" src="${cat.img}" alt="${cat.label}">
        <span class="label">${cat.label}</span>
      </button>
    `;
    div.querySelector('.category-btn').onclick = () => {
      activeCategory = cat.id;
      catalogTitle.textContent = cat.label;
      renderCategories();
      renderProducts();
    };
    categoriesEl.appendChild(div);
  });
}

/* === PRODUCTS RENDER === */
function renderProducts(){
  productGrid.innerHTML = '';
  const list = PRODUCTS.filter(p => p.category === activeCategory);
  if(!list.length){
    productGrid.innerHTML = `<div class="muted">Nenhum item encontrado.</div>`;
    return;
  }
  list.forEach(p => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img class="card-img" src="${p.img}" alt="${p.name}">
      <div class="card-body">
        <div class="card-title">${p.name}</div>
        <div class="card-footer">
          <div class="price">${formatBRL(p.price)}</div>
          <button class="btn primary add-btn" data-id="${p.id}">ADICIONAR</button>
        </div>
      </div>
    `;
    card.addEventListener('click', (ev) => {
      if(ev.target.closest('.add-btn')) return;
      openProductModal(p);
    });
    card.querySelector('.add-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      addToCart(p.id);
    });
    productGrid.appendChild(card);
  });
}

/* === PRODUCT MODAL === */
let currentProduct = null;
let selectedAdicionais = {};
let selectedSize = null;

const modalAdicionaisEl = document.getElementById('modalAdicionais');
const adicionaisListEl = document.getElementById('adicionaisList');

function updateModalPrice(){
  if(!currentProduct) return;
  let total = currentProduct.price;
  
  // Se há tamanhos selecionado, usar o preço do tamanho
  if(currentProduct.tamanhos && selectedSize !== null){
    total = currentProduct.tamanhos[selectedSize].price;
  } else if(currentProduct.adicionais){
    // Caso contrário, calcular preço dos adicionais (se houver)
    currentProduct.adicionais.forEach((ad, idx) => {
      const checkbox = document.querySelector(`input[data-adicional="${idx}"]`);
      if(checkbox && checkbox.checked){
        // Se é pizza com preços dinâmicos
        if(ad.precos){
          total += ad.precos[selectedSize !== null ? selectedSize : 0];
        } else {
          total += ad.price;
        }
      }
    });
  }
  
  modalPrice.textContent = formatBRL(total);
}

function openProductModal(prod){
  currentProduct = prod;
  selectedAdicionais = {};
  selectedSize = null;
  modalProductImg.src = prod.img;
  modalTitle.textContent = prod.name;
  modalDesc.textContent = prod.desc;
  modalPrice.textContent = formatBRL(prod.price);
  
  // Renderizar tamanhos se existirem
  if(prod.tamanhos && prod.tamanhos.length > 0){
    modalAdicionaisEl.classList.remove('hidden');
    adicionaisListEl.innerHTML = '';
    
    // Título dos tamanhos
    const tituloTamanho = document.createElement('div');
    tituloTamanho.style.fontWeight = 'bold';
    tituloTamanho.style.marginBottom = '8px';
    tituloTamanho.style.fontSize = '14px';
    tituloTamanho.textContent = 'Tamanho:';
    adicionaisListEl.appendChild(tituloTamanho);
    
    // Container para tamanhos
    const tamanhoContainer = document.createElement('div');
    tamanhoContainer.style.marginBottom = '15px';
    
    prod.tamanhos.forEach((size, idx) => {
      const div = document.createElement('div');
      div.className = 'adicional-item';
      div.style.marginBottom = '6px';
      div.innerHTML = `
        <input type="radio" id="size${idx}" name="tamanho" data-size="${idx}">
        <label for="size${idx}" style="margin: 0;">
          <span>${size.name}</span>
          <span class="adicional-price">${formatBRL(size.price)}</span>
        </label>
      `;
      div.querySelector(`input[data-size="${idx}"]`).addEventListener('change', () => {
        selectedSize = idx;
        updateModalPrice();
        // Atualizar preços dos adicionais visíveis
        updateAdicionaisDisplay();
      });
      tamanhoContainer.appendChild(div);
    });
    adicionaisListEl.appendChild(tamanhoContainer);
    
    // Renderizar adicionais com preços dinâmicos
    if(prod.adicionais && prod.adicionais.length > 0){
      const tituloAdicionais = document.createElement('div');
      tituloAdicionais.style.fontWeight = 'bold';
      tituloAdicionais.style.marginBottom = '8px';
      tituloAdicionais.style.fontSize = '14px';
      tituloAdicionais.textContent = 'Adicionais:';
      adicionaisListEl.appendChild(tituloAdicionais);
      
      prod.adicionais.forEach((ad, idx) => {
        const div = document.createElement('div');
        div.className = 'adicional-item';
        div.style.marginBottom = '6px';
        const precoAtual = selectedSize !== null ? ad.precos[selectedSize] : ad.precos[0];
        div.innerHTML = `
          <input type="checkbox" id="ad${idx}" data-adicional="${idx}">
          <label for="ad${idx}" style="margin: 0;">
            <span>${ad.name}</span>
            <span class="adicional-price adicional-preco-${idx}">+${formatBRL(precoAtual)}</span>
          </label>
        `;
        div.querySelector(`input[data-adicional="${idx}"]`).addEventListener('change', () => {
          selectedAdicionais[idx] = div.querySelector(`input[data-adicional="${idx}"]`).checked;
          updateModalPrice();
        });
        adicionaisListEl.appendChild(div);
      });
    }
  } 
  // Renderizar adicionais simples se não houver tamanhos
  else if(prod.adicionais && prod.adicionais.length > 0){
    modalAdicionaisEl.classList.remove('hidden');
    adicionaisListEl.innerHTML = '';
    prod.adicionais.forEach((ad, idx) => {
      const div = document.createElement('div');
      div.className = 'adicional-item';
      div.innerHTML = `
        <input type="checkbox" id="ad${idx}" data-adicional="${idx}">
        <label for="ad${idx}">
          <span>${ad.name}</span>
          <span class="adicional-price">+${formatBRL(ad.price)}</span>
        </label>
      `;
      div.querySelector(`input[data-adicional="${idx}"]`).addEventListener('change', () => {
        selectedAdicionais[idx] = div.querySelector(`input[data-adicional="${idx}"]`).checked;
        updateModalPrice();
      });
      adicionaisListEl.appendChild(div);
    });
  } else {
    modalAdicionaisEl.classList.add('hidden');
  }
  
  productModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function updateAdicionaisDisplay(){
  if(!currentProduct || !currentProduct.adicionais || selectedSize === null) return;
  currentProduct.adicionais.forEach((ad, idx) => {
    const priceEl = document.querySelector(`.adicional-preco-${idx}`);
    if(priceEl){
      priceEl.textContent = `+${formatBRL(ad.precos[selectedSize])}`;
    }
  });
}

function closeProduct(){
  productModal.classList.add('hidden');
  document.body.style.overflow = '';
}

if (productBackdrop) productBackdrop.addEventListener('click', closeProduct);
if (closeProductModal) closeProductModal.addEventListener('click', closeProduct);
if (modalAddBtn) modalAddBtn.addEventListener('click', () => {
  if(!currentProduct) return;
  addToCart(currentProduct.id);
  closeProduct();
});

/* === CART LOGIC === */
function addToCart(id){
  const p = PRODUCTS.find(p => p.id === id);
  if(!p) return;
  const existing = cart.find(it => it.id === id);
  if(existing) existing.qty++;
  else cart.push({...p, qty:1});
  saveCart();
  updateCartCount();
}

/* render cart (fills modal) */
function renderCart() {
  if (!cartItemsEl) return;
  cartItemsEl.innerHTML = '';
  if (!cart.length) {
    cartItemsEl.innerHTML = `<li class="muted">Seu carrinho está vazio.</li>`;
    subtotalEl.textContent = totalEl.textContent = formatBRL(0);
    return;
  }

  let subtotal = 0;
  cart.forEach(item => {
    subtotal += item.price * item.qty;
    const li = document.createElement('li');
    li.className = 'cart-item';
    li.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <div class="info">
        <div class="name">${item.name}</div>
        <div class="price">${formatBRL(item.price)}</div>
      </div>
      <div class="qty">
        <button class="decrease">−</button>
        <span>${item.qty}</span>
        <button class="increase">+</button>
      </div>
      <button class="remove-item">🗑️</button>
    `;

// diminuir quantidade
li.querySelector('.decrease').onclick = () => {
  item.qty--;
  if (item.qty <= 0) cart = cart.filter(c => c.id !== item.id);
  saveCart();
  renderCart();
  updateCartCount();
};

// aumentar quantidade
li.querySelector('.increase').onclick = () => {
  item.qty++;
  saveCart();
  renderCart();
  updateCartCount();
};

// remover item completamente
li.querySelector('.remove-item').onclick = () => {
  cart = cart.filter(c => c.id !== item.id);
  saveCart();
  renderCart();
  updateCartCount();
};



    cartItemsEl.appendChild(li);
  });

  subtotalEl.textContent = formatBRL(subtotal);
  totalEl.textContent = formatBRL(subtotal);
}


/* === CART MODAL === */
function openCart(){
  renderCart();
  cartModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}
function closeCart(){
  cartModal.classList.add('hidden');
  document.body.style.overflow = '';
}
if (cartBackdrop) cartBackdrop.addEventListener('click', closeCart);
if (closeCartModal) closeCartModal.addEventListener('click', closeCart);
if (cartButton) cartButton.addEventListener('click', openCart);

/* === WHATSAPP CHECKOUT === */
if (checkoutBtn) checkoutBtn.addEventListener('click', () => {
  if(!cart.length) return alert('Seu carrinho está vazio.');
  let msg = '*MEU PEDIDO - SMASH BURGUER*%0A%0A';
  cart.forEach(it => msg += `🍔 ${it.name} x${it.qty} - ${formatBRL(it.price*it.qty)}%0A`);
  msg += `%0A*Total:* ${totalEl.textContent}%0A`;
  if(obsEl.value.trim()) msg += `%0A*Observações:* ${encodeURIComponent(obsEl.value.trim())}`;
  const url = WHATSAPP_BASE + msg;
  window.open(url, '_blank');
});

/* === CAROUSEL LOGIC === */
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-img');
const dots = document.querySelectorAll('.dot');
const carouselWrapper = document.querySelector('.carousel-wrapper');

function updateCarousel() {
  if (carouselWrapper) {
    carouselWrapper.style.transform = `translateX(-${currentSlide * 100}%)`;
  }
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  updateCarousel();
}

dots.forEach(dot => {
  dot.addEventListener('click', (e) => {
    currentSlide = parseInt(e.target.dataset.index);
    updateCarousel();
    clearInterval(carouselInterval);
    carouselInterval = setInterval(nextSlide, 4000);
  });
});

let carouselInterval = setInterval(nextSlide, 4000);

/* === INIT === */
renderCategories();
renderProducts();
updateCartCount();
