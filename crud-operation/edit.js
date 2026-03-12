/**
 * edit.js — Create & Update Operations
 * ════════════════════════════════════════════════════════
 * Handles:
 *  - Opening the form modal for Add or Edit
 *  - Pre-filling fields when editing
 *  - Validating all required fields before submit
 *  - Calling createProduct() or updateProduct() from api.js
 *  - Updating the local products[] array
 * ════════════════════════════════════════════════════════
 */

/* ─── DOM References ─── */
const formModal       = document.getElementById('form-modal');
const formModalTitle  = document.getElementById('form-modal-title');
const productForm     = document.getElementById('product-form');
const submitBtn       = document.getElementById('form-submit-btn');
const submitText      = document.getElementById('form-submit-text');
const formSpinner     = document.getElementById('form-spinner');

// Form fields
const fieldId          = document.getElementById('product-id');
const fieldTitle       = document.getElementById('product-title');
const fieldDescription = document.getElementById('product-description');
const fieldPrice       = document.getElementById('product-price');
const fieldStock       = document.getElementById('product-stock');
const fieldCategory    = document.getElementById('product-category');
const fieldBrand       = document.getElementById('product-brand');

// Error message elements
const errorTitle       = document.getElementById('error-title');
const errorDescription = document.getElementById('error-description');
const errorPrice       = document.getElementById('error-price');
const errorStock       = document.getElementById('error-stock');
const errorCategory    = document.getElementById('error-category');

/**
 * openAddModal()
 * Opens the form in "Add" mode — clears all fields.
 * Called from the "+ Add Product" button in app.js.
 */
function openAddModal() {
  // Reset form to clear state
  resetForm();

  // Update modal title and button label
  formModalTitle.textContent = 'Add Product';
  submitText.textContent = 'Save Product';

  // Clear the hidden ID (empty = new product)
  fieldId.value = '';

  // Show the modal
  formModal.classList.remove('hidden');

  // Focus first field for accessibility
  setTimeout(() => fieldTitle.focus(), 100);
}

/**
 * openEditModal(product)
 * Opens the form in "Edit" mode — pre-fills fields with existing values.
 * Called from view.js card buttons or the view detail modal.
 *
 * @param {Object} product - The full product object
 */
function openEditModal(product) {
  resetForm();

  // Update modal UI for edit context
  formModalTitle.textContent = 'Edit Product';
  submitText.textContent = 'Update Product';

  // Store the product ID in the hidden field
  fieldId.value = product.id;

  // Pre-fill all form fields with current values
  fieldTitle.value       = product.title       || '';
  fieldDescription.value = product.description || '';
  fieldPrice.value       = product.price       || '';
  fieldStock.value       = product.stock       ?? '';
  fieldCategory.value    = product.category    || '';
  fieldBrand.value       = product.brand       || '';

  formModal.classList.remove('hidden');
  setTimeout(() => fieldTitle.focus(), 100);
}

/**
 * validateForm()
 * Checks all required fields and shows inline error messages.
 * Returns true if all valid, false if any errors exist.
 *
 * @returns {boolean}
 */
function validateForm() {
  // Clear previous errors first
  clearErrors();

  let isValid = true;

  // ── Title ──
  if (!fieldTitle.value.trim()) {
    showFieldError(fieldTitle, errorTitle, 'Title is required');
    isValid = false;
  } else if (fieldTitle.value.trim().length < 2) {
    showFieldError(fieldTitle, errorTitle, 'Title must be at least 2 characters');
    isValid = false;
  }

  // ── Description ──
  if (!fieldDescription.value.trim()) {
    showFieldError(fieldDescription, errorDescription, 'Description is required');
    isValid = false;
  } else if (fieldDescription.value.trim().length < 10) {
    showFieldError(fieldDescription, errorDescription, 'Description must be at least 10 characters');
    isValid = false;
  }

  // ── Price ──
  const priceVal = parseFloat(fieldPrice.value);
  if (fieldPrice.value === '' || isNaN(priceVal)) {
    showFieldError(fieldPrice, errorPrice, 'Price is required');
    isValid = false;
  } else if (priceVal < 0) {
    showFieldError(fieldPrice, errorPrice, 'Price cannot be negative');
    isValid = false;
  }

  // ── Stock ──
  const stockVal = parseInt(fieldStock.value, 10);
  if (fieldStock.value === '' || isNaN(stockVal)) {
    showFieldError(fieldStock, errorStock, 'Stock quantity is required');
    isValid = false;
  } else if (stockVal < 0) {
    showFieldError(fieldStock, errorStock, 'Stock cannot be negative');
    isValid = false;
  }

  // ── Category ──
  if (!fieldCategory.value.trim()) {
    showFieldError(fieldCategory, errorCategory, 'Category is required');
    isValid = false;
  }

  return isValid;
}

/**
 * showFieldError(inputEl, errorEl, message)
 * Marks an input as invalid and displays the error message below it.
 */
function showFieldError(inputEl, errorEl, message) {
  inputEl.classList.add('error');
  errorEl.textContent = message;
}

/**
 * clearErrors()
 * Removes all validation error states.
 */
function clearErrors() {
  const inputs = [fieldTitle, fieldDescription, fieldPrice, fieldStock, fieldCategory];
  inputs.forEach(el => el.classList.remove('error'));

  const errors = [errorTitle, errorDescription, errorPrice, errorStock, errorCategory];
  errors.forEach(el => (el.textContent = ''));
}

/**
 * resetForm()
 * Clears all field values and error states.
 * Called whenever the modal opens.
 */
function resetForm() {
  productForm.reset();
  clearErrors();
}

/**
 * handleFormSubmit(event)
 * Called when the user submits the form.
 * Validates → builds payload → calls api.js → updates products[] → re-renders
 */
async function handleFormSubmit(event) {
  event.preventDefault(); // Stop default browser form submission

  // Step 1: Validate — stop if invalid
  if (!validateForm()) return;

  // Step 2: Build the data payload
  const productData = {
    title:       fieldTitle.value.trim(),
    description: fieldDescription.value.trim(),
    price:       parseFloat(fieldPrice.value),
    stock:       parseInt(fieldStock.value, 10),
    category:    fieldCategory.value.trim(),
    brand:       fieldBrand.value.trim() || undefined,
  };

  const id = fieldId.value; // Empty string = new product; has value = edit

  // Step 3: Show loading state — disable button, show spinner
  submitBtn.disabled = true;
  formSpinner.classList.remove('hidden');

  try {
    if (id) {
      // ── UPDATE existing product ──
      const updated = await updateProduct(Number(id), productData);

      // Update the local products[] array
      // Find the product by ID and replace it in place
      const index = products.findIndex(p => p.id === Number(id));
      if (index !== -1) {
        // Merge: keep existing fields (like thumbnail) and overwrite with updated
        products[index] = { ...products[index], ...updated };
      }

      showToast(`"${updated.title}" updated successfully!`, 'success');
    } else {
      // ── CREATE new product ──
      const created = await createProduct(productData);

      // DummyJSON returns a fake ID for new products — add to front of list
      products.unshift(created);

      showToast(`"${created.title}" added successfully!`, 'success');
    }

    // Step 4: Close modal and re-render the grid
    closeModal('form-modal');
    renderProducts(products); // renderProducts is in view.js

  } catch (err) {
    // Show error toast but keep modal open so user can retry
    showToast(err.message, 'error');
  } finally {
    // Always restore the button state (whether success or error)
    submitBtn.disabled = false;
    formSpinner.classList.add('hidden');
  }
}

// ─── Event Listeners ───

// Listen for form submission
productForm.addEventListener('submit', handleFormSubmit);

// Clear field error when user starts typing (better UX)
[fieldTitle, fieldDescription, fieldPrice, fieldStock, fieldCategory, fieldBrand].forEach(field => {
  field.addEventListener('input', () => {
    field.classList.remove('error');
    // Also clear the matching error message
    const errorId = 'error-' + field.id.replace('product-', '');
    const errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.textContent = '';
  });
});