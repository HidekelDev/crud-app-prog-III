const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '../../data/products.json');

class Product {
  static getAllProducts() {
    try {
      if (!fs.existsSync(DATA_FILE)) {
        return [];
      }
      const data = fs.readFileSync(DATA_FILE, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      return [];
    }
  }

  static getProductById(id) {
    const products = this.getAllProducts();
    return products.find(p => p.id === parseInt(id));
  }

  static createProduct(productData) {
    const products = this.getAllProducts();
    const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
    const newProduct = {
      id: newId,
      name: productData.name,
      description: productData.description,
      price: parseFloat(productData.price),
      quantity: parseInt(productData.quantity),
      createdAt: new Date().toISOString()
    };
    products.push(newProduct);
    this.saveProducts(products);
    return newProduct;
  }

  static updateProduct(id, productData) {
    const products = this.getAllProducts();
    const index = products.findIndex(p => p.id === parseInt(id));
    if (index === -1) return null;
    
    products[index] = {
      ...products[index],
      name: productData.name,
      description: productData.description,
      price: parseFloat(productData.price),
      quantity: parseInt(productData.quantity),
      updatedAt: new Date().toISOString()
    };
    this.saveProducts(products);
    return products[index];
  }

  static deleteProduct(id) {
    const products = this.getAllProducts();
    const index = products.findIndex(p => p.id === parseInt(id));
    if (index === -1) return false;
    
    products.splice(index, 1);
    this.saveProducts(products);
    return true;
  }

  static saveProducts(products) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(products, null, 2));
  }
}

module.exports = Product;
