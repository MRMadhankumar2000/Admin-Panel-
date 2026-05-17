// user.js - Fetching data from same LocalStorage Key
const cardContainer = document.getElementById('products-card-container');

// Load Data from Admin saved local storage engine
let userProducts = JSON.parse(localStorage.getItem('myProducts')) || [];

function displayUserCards() {
    // Container-ai munaadiye clear panni vaipom
    cardContainer.innerHTML = "";

    // Data-ve illati oru placeholder alert message templates
    if (userProducts.length === 0) {
        cardContainer.innerHTML = `<p class="no-products">No products available at the moment.</p>`;
        return;
    }

    // Loop through local storage array data
    // user.js snippet inside the loop
    userProducts.forEach((product) => {
        const card = document.createElement('div');
        card.classList.add('product-card');

        card.innerHTML = `
        <div class="img-container">
            <span class="badge">New Release</span>
            <img src="${product.img}" alt="${product.name}">
        </div>
        <div class="info-content">
            <h3>${product.name}</h3>
            <p class="desc">${product.descripation}</p>
        </div>
        <div class="card-footer">
            <p class="price">$${product.price}</p>
            <button class="buy-btn">
                Add to Cart <i class="fa-solid fa-arrow-right"></i>
            </button>
        </div>
    `;
        cardContainer.appendChild(card);
    });
}

// Initial script execution on page run
displayUserCards();