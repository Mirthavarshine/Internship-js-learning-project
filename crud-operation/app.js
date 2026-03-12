/**
 * app.js — Application Entry Point
 * ════════════════════════════════════════════════════════
 * Handles:
 *  - Owning the global products[] array (source of truth)
 *  - Loading products on page load
 *  - Wiring up the "Add Product" button
 *  - Search with debounce
 *  - Modal close logic (overlay click, close buttons, Escape key)
 *  - Toast notification utility (used by other files too)
 * ════════════════════════════════════════════════════════
 */

/**
 * GLOBAL STATE
 * ─────────────────────────────────────────────────────
 * products[] is our "source of truth" — an in-memory list
 * of all products currently displayed.
 *
 * Why a global array?
 * - edit.js updates it when a product is added/edited
 * - delete.js removes items from it
 * - view.js reads it to render cards
 * All files share this single reference.
 */
let products = [];

/* ─── DOM References ─── */
const addProductBtn  = document.getElementById('add-product-btn');
const searchInput    = document.getElementById('search-input');
const searchSpinner  = document.getElementById('search-spinner');
const toastContainer = document.getElementById('toast-container');

/**
 * init()
 * Runs on page load. Fetches all products and renders them.
 */
async function init() {
  try {
    // fetchProducts() is defined in api.js
    const data = await fetchProducts();

    // Store in global array
    products = data;

    // Render cards (renderProducts is in view.js)
    renderProducts(products);

  } catch (err) {
    // Hide loading skeletons even on error
    document.getElementById('loading-state').classList.add('hidden');
    showToast(`Failed to load products: ${err.message}`, 'error');
  }
}

/* ══════════════════════════════════════════════════════
   SEARCH WITH DEBOUNCE
   ══════════════════════════════════════════════════════
   Debounce = wait for user to stop typing before firing.
   Without it, we'd fire a request on every keystroke.
   300ms is a good balance between responsive and efficient.
*/
let debounceTimer = null;

searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim();

  // Clear the previous timer each time user types
  clearTimeout(debounceTimer);

  // If search is cleared, restore the full list immediately
  if (query === '') {
    renderProducts(products);
    return;
  }

  // Set a new timer — fires search 300ms after user stops typing
  debounceTimer = setTimeout(async () => {
    searchSpinner.classList.remove('hidden'); // Show spinner

    try {
      // Call the search API endpoint via api.js
      const results = await searchProducts(query);

      // We render results directly WITHOUT modifying products[]
      // so that clearing the search restores the full list
      renderProducts(results);

    } catch (err) {
      showToast(`Search failed: ${err.message}`, 'error');
    } finally {
      searchSpinner.classList.add('hidden'); // Always hide spinner
    }
  }, 300);
});

/* ══════════════════════════════════════════════════════
   ADD PRODUCT BUTTON
   ══════════════════════════════════════════════════════ */
addProductBtn.addEventListener('click', () => {
  openAddModal(); // openAddModal is in edit.js
});

/* ══════════════════════════════════════════════════════
   MODAL UTILITIES
   ══════════════════════════════════════════════════════
   These are used by ALL modal files, so they live here.
*/

/**
 * closeModal(modalId)
 * Hides a modal by its ID.
 *
 * @param {string} modalId
 */
function closeModal(modalId) {
  document.getElementById(modalId)?.classList.add('hidden');
}

// ── Close buttons (✕) ──
// Any button with data-close="modal-id" closes that modal
document.querySelectorAll('[data-close]').forEach(btn => {
  btn.addEventListener('click', () => {
    const modalId = btn.getAttribute('data-close');
    closeModal(modalId);
  });
});

// ── Click outside modal to close ──
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    // Only close if user clicked the dark overlay background
    // (not the modal box itself)
    if (e.target === overlay) {
      overlay.classList.add('hidden');
    }
  });
});

// ── Escape key to close any open modal ──
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay:not(.hidden)').forEach(m => {
      m.classList.add('hidden');
    });
  }
});

/* ══════════════════════════════════════════════════════
   TOAST NOTIFICATIONS
   ══════════════════════════════════════════════════════
   Used across all files: showToast(message, type)
   Types: 'success' | 'error' | 'info'
*/

/**
 * showToast(message, type)
 * Creates and displays a toast notification.
 * Auto-dismisses after 3.5 seconds.
 *
 * @param {string} message
 * @param {'success'|'error'|'info'} type
 */
function showToast(message, type = 'info') {
  // Map type to emoji icon
  const icons = { success: '✓', error: '✕', info: '●' };
  const icon  = icons[type] || '●';

  // Create the toast element
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icon}</span>
    <span>${message}</span>
  `;

  toastContainer.appendChild(toast);

  // Auto-remove after 3.5s with exit animation
  setTimeout(() => {
    toast.classList.add('toast-out');
    // Remove from DOM after animation finishes
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
  }, 3500);
}

/* ══════════════════════════════════════════════════════
   BOOT — Run when DOM is ready
   ══════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', init);