// ── Helpers (provided — do not modify) ──────────────────────────────────────
//
// These four functions manage the loading indicator and error panel in index.html.
// Read them now so you know what they do — you will call them in Tasks 3–5.

function showLoading() {
  document.getElementById('loading').style.display = 'flex';
}

function hideLoading() {
  document.getElementById('loading').style.display = 'none';
}

function showError(message) {
  const errorEl  = document.getElementById('error');
  const messageEl = document.getElementById('error-message');
  errorEl.style.display  = 'block';
  messageEl.textContent  = message;
}

function hideError() {
  const errorEl  = document.getElementById('error');
  const messageEl = document.getElementById('error-message');
  errorEl.style.display  = 'none';
  messageEl.textContent  = '';
}


// ── Task 1 – fetchProducts ──────────────────────────────────────────────────────

async function fetchProducts() {
  // TODO: Fetch products from the dummyjson.com API.
  // URL: https://dummyjson.com/products
  const response = await fetch('https://dummyjson.com/products');

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  const data = await response.json();
  return data.products;
}


// ── Task 2 – displayProducts ────────────────────────────────────────────────────

function displayProducts(products) {
  // TODO: Render each product as a card inside the #product-list element.
  
  // Steps:
  //   1. Get the container element: document.getElementById('product-list')
  //   2. Clear any existing content: container.innerHTML = ''
  //   3. Loop over the products array using forEach
  //   4. For each product, create a <div> element and set its className to   
  //      'product-card'
  //   5. Add the product's category and title to the card
  //   6. Append each card to the container
   const container = document.getElementById('product-list');
  container.innerHTML = '';

  products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';

    const title = document.createElement('h2');
    title.textContent = product.title;

    const category = document.createElement('p');
    category.className = 'category';
    category.textContent = product.category;

    card.appendChild(title);
    card.appendChild(category);
    container.appendChild(card);
  });
}



// ── Tasks 3–5 – loadProducts ────────────────────────────────────────────────────

async function loadProducts() {
  // TODO Task 3: call fetchProducts() and pass the result to displayProducts()
  //
  // TODO Task 4: wrap everything in a try/catch block.
  //              In the catch block, call showError() with a friendly message —
  //              do not show the raw error object to the product.
  //
  // TODO Task 5: call showLoading() before the try block.
  //              Add a finally block that calls hideLoading().
  showLoading();
  try {
    hideError();
    const products = await fetchProducts();
    displayProducts(products);
  } catch (error) {
    console.error(error);
    showError('Unable to load products. Please check your connection and try again.');
  } finally {
    hideLoading();
  }
}


// ── Initialisation ───────────────────────────────────────────────────────────

// TODO Task 3: call loadProducts() here so it runs when the page loads.
document.getElementById('refresh-btn').addEventListener('click', loadProducts);
loadProducts();

// ── Task 6 – Dog API (extension) ────────────────────────────────────────────

async function fetchDog() {
  const response = await fetch('https://dog.ceo/api/breeds/image/random');

  if (!response.ok) {
    throw new Error(`Dog request failed with status ${response.status}`);
  }

  return await response.json();
}

function displayDog(data) {
  const output = document.getElementById('dog-output');
  output.innerHTML = '';

  const imageUrl = data.message;
  const breed = imageUrl.split('/breeds/')[1].split('/')[0].replace('-', ' ');

  const caption = document.createElement('p');
  caption.className = 'breed-caption';
  caption.textContent = breed;

  const img = document.createElement('img');
  img.src = imageUrl;
  img.alt = `A random ${breed} dog`;

  output.appendChild(caption);
  output.appendChild(img);
}

async function loadDog() {
  const loadingEl = document.getElementById('dog-loading');
  const errorEl = document.getElementById('dog-error');

  loadingEl.style.display = 'block';
  errorEl.style.display = 'none';

  try {
    const data = await fetchDog();
    displayDog(data);
  } catch (error) {
    console.error(error);
    errorEl.textContent = 'Unable to fetch a dog right now. Please try again.';
    errorEl.style.display = 'block';
  } finally {
    loadingEl.style.display = 'none';
  }
}

document.getElementById('dog-btn').addEventListener('click', loadDog);
