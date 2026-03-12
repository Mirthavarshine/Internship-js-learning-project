/**
 * view.js — Read Operations
 * ════════════════════════════════════════════════════════
 * Handles:
 *  - Rendering product cards into the grid
 *  - Opening the View Detail modal
 *  - Helper: generating star ratings
 * ════════════════════════════════════════════════════════
 */

/* ─── DOM References ─── */
const productGrid   = document.getElementById('product-grid');
const loadingState  = document.getElementById('loading-state');
const emptyState    = document.getElementById('empty-state');
const productCount  = document.getElementById('product-count');
const viewModal     = document.getElementById('view-modal');
const viewContent   = document.getElementById('view-modal-content');

/**
 * renderProducts(products)
 * Clears the grid and injects one card per product.
 * Called by app.js whenever the products[] array changes.
 *
 * @param {Array} products - The current products array
 */
function renderProducts(products) {
  // Hide loading skeletons
  loadingState.classList.add('hidden');

  // Update count label
  productCount.textContent = `${products.length} product${products.length !== 1 ? 's' : ''}`;

  // Handle empty state
  if (products.length === 0) {
    productGrid.classList.add('hidden');
    emptyState.classList.remove('hidden');
    return;
  }

  // Show grid, hide empty state
  emptyState.classList.add('hidden');
  productGrid.classList.remove('hidden');

  // Build card HTML for each product and inject into grid
  productGrid.innerHTML = products.map(product => createCardHTML(product)).join('');

  // Attach click listeners to each card's buttons
  // Using event delegation would also work for large lists
  products.forEach(product => {
    // Clicking the card body opens the view modal
    const card = document.querySelector(`[data-id="${product.id}"]`);
    if (!card) return;

    card.addEventListener('click', (e) => {
      // Don't open view modal if the user clicked Edit or Delete button
      if (e.target.closest('.card-actions')) return;
      openViewModal(product.id);
    });

    // Edit button
    const editBtn = card.querySelector('.edit-btn');
    editBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      openEditModal(product); // openEditModal is defined in edit.js
    });

    // Delete button
    const deleteBtn = card.querySelector('.delete-btn');
    deleteBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      openDeleteModal(product); // openDeleteModal is defined in delete.js
    });
  });
}

/**
 * createCardHTML(product)
 * Returns the HTML string for a single product card.
 *
 * @param {Object} product
 * @returns {string} HTML
 */
function createCardHTML(product) {
  // Choose stock status label + CSS class
  let stockLabel = `${product.stock} in stock`;
  let stockClass = '';
  if (product.stock === 0)   { stockLabel = 'Out of stock'; stockClass = 'out'; }
  else if (product.stock < 10) { stockLabel = `Low — ${product.stock} left`; stockClass = 'low'; }

  // Image or placeholder emoji
  const imageHTML = product.thumbnail
    ? `<img class="card-image" src="${product.thumbnail}" alt="${escapeHtml(product.title)}" loading="lazy" />`
    : `<span class="card-image-placeholder">📦</span>`;

  return `
    <article class="product-card" data-id="${product.id}" role="button" tabindex="0" aria-label="View ${escapeHtml(product.title)}">
      <div class="card-image-wrapper">
        ${imageHTML}
        <span class="card-badge">${escapeHtml(product.category || 'General')}</span>
      </div>
      <div class="card-body">
        <h3 class="card-title">${escapeHtml(product.title)}</h3>
        <p class="card-desc">${escapeHtml(product.description || '')}</p>
        <div class="card-meta">
          <span class="card-price">$${Number(product.price).toFixed(2)}</span>
          <span class="card-stock ${stockClass}">${stockLabel}</span>
        </div>
      </div>
      <div class="card-actions">
        <button class="btn btn-ghost edit-btn" aria-label="Edit ${escapeHtml(product.title)}">✎ Edit</button>
        <button class="btn btn-danger delete-btn" aria-label="Delete ${escapeHtml(product.title)}">✕ Delete</button>
      </div>
    </article>
  `;
}

/**
 * openViewModal(id)
 * Fetches full product details from the API and renders the view modal.
 *
 * @param {number} id - Product ID
 */
async function openViewModal(id) {
  // Show modal with a loading indicator while fetching
  viewContent.innerHTML = `
    <div style="text-align:center; padding: 40px; color: var(--text-3);">
      <div style="width:32px;height:32px;border:3px solid var(--border);border-top-color:var(--accent);border-radius:50%;animation:spin 0.7s linear infinite;margin:0 auto 12px;"></div>
      Loading details…
    </div>`;
  viewModal.classList.remove('hidden');

  try {
    // Use the api.js function to get full details (more fields than card)
    const product = await fetchProductById(id);
    viewContent.innerHTML = createViewHTML(product);

    // Wire up the Edit and Delete buttons inside the view modal
    document.getElementById('view-edit-btn')?.addEventListener('click', () => {
      closeModal('view-modal');
      openEditModal(product);
    });

    document.getElementById('view-delete-btn')?.addEventListener('click', () => {
      closeModal('view-modal');
      openDeleteModal(product);
    });

  } catch (err) {
    viewContent.innerHTML = `<p style="color:var(--danger);text-align:center;padding:40px;">Error: ${err.message}</p>`;
    showToast(err.message, 'error');
  }
}

/**
 * createViewHTML(product)
 * Returns HTML for the full product detail view.
 *
 * @param {Object} product
 * @returns {string} HTML
 */
function createViewHTML(product) {
  const imageHTML = product.thumbnail
    ? `<img class="view-image" src="${product.thumbnail}" alt="${escapeHtml(product.title)}" />`
    : `<span style="font-size:80px;opacity:0.2">📦</span>`;

  const rating = product.rating || 0;
  const stars  = generateStars(rating);

  const discount = product.discountPercentage
    ? `<span style="color:var(--success);font-size:13px;">−${product.discountPercentage.toFixed(1)}% off</span>`
    : '';

  return `
    <div class="view-image-wrapper">${imageHTML}</div>

    <div class="view-header">
      <div class="view-category">${escapeHtml(product.category || 'Uncategorised')}</div>
      <h2 class="view-title">${escapeHtml(product.title)}</h2>
      ${product.brand ? `<p class="view-brand">by ${escapeHtml(product.brand)}</p>` : ''}
    </div>

    <p class="view-desc">${escapeHtml(product.description || 'No description available.')}</p>

    <div class="view-stats">
      <div class="stat-box">
        <div class="stat-label">Price</div>
        <div class="stat-value price-val">$${Number(product.price).toFixed(2)}</div>
        ${discount}
      </div>
      <div class="stat-box">
        <div class="stat-label">Stock</div>
        <div class="stat-value">${product.stock ?? '—'}</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">Rating</div>
        <div class="stat-value">${rating.toFixed(1)}</div>
        <div style="color:var(--warning);font-size:11px;">${stars}</div>
      </div>
    </div>

    <div class="view-actions">
      <button id="view-edit-btn" class="btn btn-ghost">✎ Edit</button>
      <button id="view-delete-btn" class="btn btn-danger">✕ Delete</button>
    </div>
  `;
}

/**
 * generateStars(rating)
 * Converts a numeric rating (0–5) into star characters.
 *
 * @param {number} rating
 * @returns {string} e.g. "★★★★☆"
 */
function generateStars(rating) {
  const full  = Math.round(rating);
  const empty = 5 - full;
  return '★'.repeat(full) + '☆'.repeat(empty);
}

/**
 * escapeHtml(str)
 * Prevents XSS by escaping special HTML characters.
 * Always use when injecting user data into innerHTML.
 *
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g,  '&amp;')
    .replace(/</g,  '&lt;')
    .replace(/>/g,  '&gt;')
    .replace(/"/g,  '&quot;')
    .replace(/'/g,  '&#39;');
}