/**
 * delete.js — Delete Operation
 * ════════════════════════════════════════════════════════
 * Handles:
 *  - Opening the delete confirmation modal
 *  - Calling deleteProduct() from api.js on confirm
 *  - Removing the product from the local products[] array
 *  - Re-rendering the grid
 * ════════════════════════════════════════════════════════
 */

/* ─── DOM References ─── */
const deleteModal       = document.getElementById('delete-modal');
const deleteProductName = document.getElementById('delete-product-name');
const confirmDeleteBtn  = document.getElementById('confirm-delete-btn');
const deleteBtnText     = document.getElementById('delete-btn-text');
const deleteSpinner     = document.getElementById('delete-spinner');

// We need to remember which product the user chose to delete
// So we store it here between "open modal" and "click confirm"
let productToDelete = null;

/**
 * openDeleteModal(product)
 * Shows the confirmation dialog with the product's name.
 * Called from card buttons in view.js.
 *
 * @param {Object} product - The product to delete
 */
function openDeleteModal(product) {
  // Store the product we want to delete
  productToDelete = product;

  // Show the product name in the confirmation message
  deleteProductName.textContent = `"${product.title}"`;

  // Reset button to default state (in case a previous delete failed)
  confirmDeleteBtn.disabled = false;
  deleteBtnText.textContent  = 'Delete';
  deleteSpinner.classList.add('hidden');

  // Show the modal
  deleteModal.classList.remove('hidden');

  // Focus the confirm button — keyboard users can press Enter to confirm
  setTimeout(() => confirmDeleteBtn.focus(), 100);
}

/**
 * handleConfirmDelete()
 * Triggered when the user clicks the "Delete" button in the modal.
 * Calls the API, updates products[], closes modal, re-renders.
 */
async function handleConfirmDelete() {
  // Guard: should never happen, but just in case
  if (!productToDelete) return;

  // Show loading state
  confirmDeleteBtn.disabled = true;
  deleteBtnText.textContent = 'Deleting…';
  deleteSpinner.classList.remove('hidden');

  try {
    // Call the API — DummyJSON returns { id, isDeleted: true, deletedOn: "..." }
    await deleteProduct(productToDelete.id);

    // Remove the product from the local array using filter()
    // filter returns a NEW array without the deleted item
    // We then update the global products[] reference
    const deletedTitle = productToDelete.title;
    const deletedId    = productToDelete.id;

    // products is the global array maintained in app.js
    // We splice it in-place (or reassign — both approaches work)
    const index = products.findIndex(p => p.id === deletedId);
    if (index !== -1) {
      products.splice(index, 1); // Remove 1 item at that index
    }

    // Close modal and refresh the grid
    closeModal('delete-modal');
    renderProducts(products);

    showToast(`"${deletedTitle}" deleted.`, 'info');

    // Clear the stored reference
    productToDelete = null;

  } catch (err) {
    showToast(err.message, 'error');

    // Re-enable button so user can try again
    confirmDeleteBtn.disabled = false;
    deleteBtnText.textContent = 'Delete';
    deleteSpinner.classList.add('hidden');
  }
}

// ─── Event Listener ───
confirmDeleteBtn.addEventListener('click', handleConfirmDelete);