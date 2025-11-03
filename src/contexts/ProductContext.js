import React, { createContext, useState, useContext, useEffect } from 'react';

const ProductContext = createContext();

export const useProducts = () => {
  return useContext(ProductContext);
};

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load data dari localStorage saat app start
  useEffect(() => {
    const savedProducts = localStorage.getItem('products');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      // Data dummy untuk awal
      const initialProducts = [
        {
          id: 1,
          name: 'Laptop Dell XPS 13',
          sku: 'DLXPS13-001',
          category: 'Electronics',
          price: 15000000,
          stock: 25,
          minStock: 10,
          supplier: 'Dell Indonesia',
          description: 'Laptop premium dengan processor Intel i7'
        },
        {
          id: 2,
          name: 'Mouse Wireless Logitech',
          sku: 'LOGMW-002',
          category: 'Accessories',
          price: 350000,
          stock: 8,
          minStock: 15,
          supplier: 'Logitech',
          description: 'Mouse wireless dengan ergonomic design'
        },
        {
          id: 3,
          name: 'Keyboard Mechanical',
          sku: 'MECHKB-003',
          category: 'Accessories',
          price: 800000,
          stock: 12,
          minStock: 10,
          supplier: 'Keychron',
          description: 'Keyboard mechanical dengan RGB lighting'
        },
        {
          id: 4,
          name: 'Monitor 24 inch',
          sku: 'MON24-004',
          category: 'Electronics',
          price: 2500000,
          stock: 30,
          minStock: 5,
          supplier: 'Samsung',
          description: 'Monitor Full HD 24 inch'
        },
        {
          id: 5,
          name: 'Webcam HD',
          sku: 'WEBCAM-005',
          category: 'Electronics',
          price: 500000,
          stock: 3,
          minStock: 8,
          supplier: 'Logitech',
          description: 'Webcam HD 1080p untuk meeting online'
        }
      ];
      setProducts(initialProducts);
      localStorage.setItem('products', JSON.stringify(initialProducts));
    }
  }, []);

  // Save to localStorage whenever products change
  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  const addProduct = (productData) => {
    const newProduct = {
      ...productData,
      id: Date.now(), // Simple ID generation
      price: Number(productData.price),
      stock: Number(productData.stock),
      minStock: Number(productData.minStock)
    };
    
    setProducts(prev => [...prev, newProduct]);
    return newProduct;
  };

  const updateProduct = (id, productData) => {
    setProducts(prev => 
      prev.map(product => 
        product.id === id 
          ? { 
              ...product, 
              ...productData, 
              price: Number(productData.price),
              stock: Number(productData.stock),
              minStock: Number(productData.minStock)
            } 
          : product
      )
    );
  };

  const deleteProduct = (id) => {
    setProducts(prev => prev.filter(product => product.id !== id));
  };

  const getProductById = (id) => {
    return products.find(product => product.id === id);
  };

  const getLowStockProducts = () => {
    return products.filter(product => product.stock < product.minStock);
  };

  const value = {
    products,
    loading,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductById,
    getLowStockProducts
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};