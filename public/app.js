// API configuration
const API_BASE_URL = '/api/products';

// DOM elements
const productForm = document.getElementById('productForm');
const productsList = document.getElementById('productsList');

// Event listeners
document.addEventListener('DOMContentLoaded', loadProducts);
productForm.addEventListener('submit', handleAddProduct);

// Load all products
async function loadProducts() {
  try {
    const response = await fetch(API_BASE_URL);
    const products = await response.json();
    renderProducts(products);
  } catch (error) {
    console.error('Error loading products:', error);
    showError('Failed to load products');
  }
}

// Render products list
function renderProducts(products) {
  productsList.innerHTML = '';
  
  if (products.length === 0) {
    productsList.innerHTML = '<p class="loading">No products found. Add one to get started!</p>';
    return;
  }

  products.forEach(product => {
    const productCard = createProductCard(product);
    productsList.appendChild(productCard);
  });
}

// Create product card DOM element
function createProductCard(product) {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.dataset.productId = product.id;
  
  card.innerHTML = `
    <h3>${escapeHtml(product.name)}</h3>
    <p>${escapeHtml(product.description)}</p>
    <p class="product-price">$${parseFloat(product.price).toFixed(2)}</p>
    <p><strong>Quantity:</strong> ${product.quantity}</p>
    <div class="product-actions">
      <button class="btn btn-secondary" onclick="editProduct(${product.id})">Edit</button>
      <button class="btn btn-danger" onclick="deleteProduct(${product.id})">Delete</button>
    </div>
  `;
  
  return card;
}

// Handle add product form submission
async function handleAddProduct(e) {
  e.preventDefault();
  
  const formData = {
    name: document.getElementById('name').value.trim(),
    description: document.getElementById('description').value.trim(),
    price: document.getElementById('price').value,
    quantity: document.getElementById('quantity').value
  };

  // Validation
  if (!formData.name || !formData.description || !formData.price || !formData.quantity) {
    showError('All fields are required');
    return;
  }

  if (parseFloat(formData.price) < 0) {
    showError('Price cannot be negative');
    return;
  }

  if (parseInt(formData.quantity) < 0) {
    showError('Quantity cannot be negative');
    return;
  }

  try {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create product');
    }

    showSuccess('Product added successfully!');
    productForm.reset();
    loadProducts();
  } catch (error) {
    console.error('Error adding product:', error);
    showError(error.message || 'Failed to add product');
  }
}

// Edit product
async function editProduct(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`);
    if (!response.ok) throw new Error('Product not found');
    
    const product = await response.json();
    
    // Populate form with product data
    document.getElementById('name').value = product.name;
    document.getElementById('description').value = product.description;
    document.getElementById('price').value = product.price;
    document.getElementById('quantity').value = product.quantity;
    
    // Change form button text and handler
    const submitBtn = productForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Update Product';
    
    // Bind new submit handler
    const updateHandler = async (e) => {
      e.preventDefault();
      
      const formData = {
        name: document.getElementById('name').value.trim(),
        description: document.getElementById('description').value.trim(),
        price: document.getElementById('price').value,
        quantity: document.getElementById('quantity').value
      };

      try {
        const updateResponse = await fetch(`${API_BASE_URL}/${id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        });

        if (!updateResponse.ok) {
          const error = await updateResponse.json();
          throw new Error(error.error || 'Failed to update product');
        }

        showSuccess('Product updated successfully!');
        productForm.removeEventListener('submit', updateHandler);
        productForm.addEventListener('submit', handleAddProduct);
        submitBtn.textContent = originalText;
        productForm.reset();
        loadProducts();
      } catch (error) {
        console.error('Error updating product:', error);
        showError(error.message || 'Failed to update product');
      }
    };
    
    productForm.removeEventListener('submit', handleAddProduct);
    productForm.addEventListener('submit', updateHandler);
    
    // Scroll to form
    productForm.scrollIntoView({ behavior: 'smooth' });
  } catch (error) {
    console.error('Error editing product:', error);
    showError('Failed to load product for editing');
  }
}

// Delete product
async function deleteProduct(id) {
  if (!confirm('Are you sure you want to delete this product?')) return;

  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'DELETE'
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to delete product');
    }

    showSuccess('Product deleted successfully!');
    loadProducts();
  } catch (error) {
    console.error('Error deleting product:', error);
    showError(error.message || 'Failed to delete product');
  }
}

// Alert functions
function showSuccess(message) {
  showAlert(message, 'success');
}

function showError(message) {
  showAlert(message, 'error');
}

function showAlert(message, type) {
  const alertDiv = document.createElement('div');
  alertDiv.className = `alert alert-${type} show`;
  alertDiv.textContent = message;
  
  const formSection = document.querySelector('.form-section');
  formSection.insertBefore(alertDiv, formSection.firstChild);
  
  setTimeout(() => {
    alertDiv.remove();
  }, 3000);
}

// Utility function to escape HTML
function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}
