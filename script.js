document.addEventListener('DOMContentLoaded', () => {
    // Sample product data
    const products = [
        { id:1, title:'Wireless Headphones', price:59.99, img:'https://via.placeholder.com/600x400?text=Headphones' },
        { id:2, title:'Smart Watch', price:99.99, img:'https://via.placeholder.com/600x400?text=Smart+Watch' },
        { id:3, title:'Vintage Camera', price:129.99, img:'https://via.placeholder.com/600x400?text=Camera' },
        { id:4, title:'Running Shoes', price:79.99, img:'https://via.placeholder.com/600x400?text=Shoes' },
        { id:5, title:'Sunglasses', price:29.99, img:'https://via.placeholder.com/600x400?text=Sunglasses' },
        { id:6, title:'Backpack', price:49.99, img:'https://via.placeholder.com/600x400?text=Backpack' }
    ];

    const productGrid = document.querySelector('#products');
    const cartCountElem = document.querySelector('#cart-count');
    const searchInput = document.querySelector('#search');

    // Get cart from localStorage or initialize an empty array
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');

    function updateCartCount(){
      const count = cart.reduce((s,item)=> s + (item.qty||1), 0);
      cartCountElem.textContent = count;
      localStorage.setItem('cart', JSON.stringify(cart));
    }

    // Function to render products on the homepage
    function renderProducts(list){
      productGrid.innerHTML = '';
      list.forEach(p=>{
        const card = document.createElement('article');
        card.className = 'product-card';
        card.innerHTML = `
          <img src="${p.img}" alt="${p.title}" loading="lazy" />
          <div class="product-title">${p.title}</div>
          <div class="card-row">
            <div class="product-price">$${p.price.toFixed(2)}</div>
            <div>
              <button class="btn btn-outline btn-view" data-id="${p.id}">View</button>
              <button class="btn btn-add" data-id="${p.id}">Add</button>
            </div>
          </div>
        `;
        productGrid.appendChild(card);
      });
    }

    function addToCart(id){
      const prod = products.find(p=>p.id===id);
      if(!prod) return;
      const existing = cart.find(i=>i.id===id);
      if(existing) existing.qty = (existing.qty || 1) + 1;
      else cart.push({ id:prod.id, title:prod.title, price:prod.price, img:prod.img, qty:1});
      updateCartCount();
    }

    // Event delegation for clicks
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if(!btn) return;
        const id = Number(btn.dataset.id);
        // Add to cart
        if(btn.classList.contains('btn-add')) addToCart(id);
        // View product
        if(btn.classList.contains('btn-view')) alert('Product: ' + (products.find(p=>p.id===id).title));
    });

    searchInput && searchInput.addEventListener('input', (e)=>{
      const q = e.target.value.trim().toLowerCase();
      if(!q) return renderProducts(products);
      renderProducts(products.filter(p=>p.title.toLowerCase().includes(q)));
    });

    // simple mobile menu toggle
    document.querySelector('#menu-toggle')?.addEventListener('click', ()=>{
      const links = document.querySelector('.nav-links');
      if(links.style.display === 'flex') links.style.display = '';
      else links.style.display = 'flex';
    });

    // Initial render
    renderProducts(products);
    updateCartCount();
});
