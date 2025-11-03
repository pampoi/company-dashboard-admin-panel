import React, { useState, useEffect } from 'react';

// Data dummy produk
const dummyProducts = [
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

const Products = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [stockFilter, setStockFilter] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({});
  const [formErrors, setFormErrors] = useState({});

  const categories = ['Electronics', 'Accessories', 'Furniture', 'Office Supplies', 'Software'];
  const stockStatuses = ['all', 'low', 'adequate', 'out-of-stock'];

  useEffect(() => {
    setProducts(dummyProducts);
  }, []);

  // Handle Edit Button Click
  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      sku: product.sku,
      category: product.category,
      price: product.price,
      stock: product.stock,
      minStock: product.minStock,
      supplier: product.supplier,
      description: product.description
    });
    setFormErrors({});
    setShowEditModal(true);
  };

  // Handle Delete Button Click
  const handleDelete = (product) => {
    setShowDeleteConfirm(product);
  };

  const confirmDelete = () => {
    if (showDeleteConfirm) {
      setProducts(prev => prev.filter(prod => prod.id !== showDeleteConfirm.id));
      setShowDeleteConfirm(null);
    }
  };

  // Handle Form Input Changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Validate Form
  const validateForm = () => {
    const errors = {};
    
    if (!formData.name?.trim()) {
      errors.name = 'Nama produk harus diisi';
    }
    
    if (!formData.sku?.trim()) {
      errors.sku = 'SKU harus diisi';
    }
    
    if (!formData.category) {
      errors.category = 'Kategori harus dipilih';
    }
    
    if (!formData.price || formData.price <= 0) {
      errors.price = 'Harga harus lebih dari 0';
    }
    
    if (!formData.stock || formData.stock < 0) {
      errors.stock = 'Stok tidak boleh negatif';
    }
    
    if (!formData.minStock || formData.minStock < 0) {
      errors.minStock = 'Stok minimum tidak boleh negatif';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle Form Submit
  const handleFormSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Update product data
      setProducts(prev => 
        prev.map(prod => 
          prod.id === editingProduct.id 
            ? { 
                ...prod, 
                ...formData, 
                price: Number(formData.price),
                stock: Number(formData.stock),
                minStock: Number(formData.minStock)
              } 
            : prod
        )
      );
      
      // Close modal and reset
      setShowEditModal(false);
      setEditingProduct(null);
      setFormData({});
      setFormErrors({});
    }
  };

  // Handle Add New Product
  const handleAddProduct = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      sku: '',
      category: '',
      price: '',
      stock: '',
      minStock: '',
      supplier: '',
      description: ''
    });
    setFormErrors({});
    setShowEditModal(true);
  };

  const handleSaveNewProduct = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const newProduct = {
        id: Date.now(), // Simple ID generation
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock),
        minStock: Number(formData.minStock)
      };
      
      setProducts(prev => [...prev, newProduct]);
      setShowEditModal(false);
      setFormData({});
      setFormErrors({});
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const getStockStatus = (stock, minStock) => {
    if (stock === 0) {
      return { status: 'out-of-stock', text: 'Habis', class: 'bg-red-100 text-red-800' };
    } else if (stock < minStock) {
      return { status: 'low', text: 'Stok Rendah', class: 'bg-yellow-100 text-yellow-800' };
    } else {
      return { status: 'adequate', text: 'Tersedia', class: 'bg-green-100 text-green-800' };
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !categoryFilter || product.category === categoryFilter;
    
    // Filter by stock status
    let matchesStock = true;
    if (stockFilter === 'low') {
      matchesStock = product.stock < product.minStock && product.stock > 0;
    } else if (stockFilter === 'out-of-stock') {
      matchesStock = product.stock === 0;
    } else if (stockFilter === 'adequate') {
      matchesStock = product.stock >= product.minStock;
    }
    
    return matchesSearch && matchesCategory && matchesStock;
  });

  // Statistics
  const totalProducts = products.length;
  const lowStockProducts = products.filter(prod => prod.stock < prod.minStock && prod.stock > 0).length;
  const outOfStockProducts = products.filter(prod => prod.stock === 0).length;
  const totalStockValue = products.reduce((sum, prod) => sum + (prod.price * prod.stock), 0);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Manajemen Produk</h1>
        <button 
          onClick={handleAddProduct}
          className="btn btn-primary"
        >
          + Tambah Produk
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="stats-card">
          <div className="flex items-center">
            <div className="stats-icon bg-blue-500 text-white">
              📦
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-600">Total Produk</h3>
              <p className="text-2xl font-bold text-gray-800">{totalProducts}</p>
            </div>
          </div>
        </div>

        <div className="stats-card">
          <div className="flex items-center">
            <div className="stats-icon bg-yellow-500 text-white">
              ⚠️
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-600">Stok Rendah</h3>
              <p className="text-2xl font-bold text-gray-800">{lowStockProducts}</p>
            </div>
          </div>
        </div>

        <div className="stats-card">
          <div className="flex items-center">
            <div className="stats-icon bg-red-500 text-white">
              ❌
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-600">Stok Habis</h3>
              <p className="text-2xl font-bold text-gray-800">{outOfStockProducts}</p>
            </div>
          </div>
        </div>

        <div className="stats-card">
          <div className="flex items-center">
            <div className="stats-icon bg-green-500 text-white">
              💰
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-600">Total Nilai Stok</h3>
              <p className="text-2xl font-bold text-gray-800">{formatPrice(totalStockValue)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="filter-section">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cari Produk
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-input"
              placeholder="Cari nama atau SKU..."
            />
          </div>

          {/* Category Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter Kategori
            </label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="form-input"
            >
              <option value="">Semua Kategori</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          {/* Stock Status Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter Status Stok
            </label>
            <select
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value)}
              className="form-input"
            >
              <option value="all">Semua Status</option>
              <option value="adequate">Stok Cukup</option>
              <option value="low">Stok Rendah</option>
              <option value="out-of-stock">Stok Habis</option>
            </select>
          </div>

          {/* Clear Filters */}
          <div className="flex items-end">
            <button
              onClick={() => {
                setSearchTerm('');
                setCategoryFilter('');
                setStockFilter('');
              }}
              className="btn btn-secondary w-full"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Produk
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  SKU
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Kategori
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Harga
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stok
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Supplier
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProducts.map((product) => {
                const stockStatus = getStockStatus(product.stock, product.minStock);
                return (
                  <tr key={product.id} className="table-row">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="employee-avatar bg-purple-500">
                          📦
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {product.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {product.description}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {product.sku}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {product.category}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatPrice(product.price)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <div className="flex items-center">
                        <span className={`font-medium ${
                          product.stock < product.minStock ? 'text-red-600' : 'text-green-600'
                        }`}>
                          {product.stock}
                        </span>
                        <span className="text-gray-400 mx-1">/</span>
                        <span className="text-gray-500 text-xs">
                          min: {product.minStock}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${stockStatus.class}`}>
                        {stockStatus.text}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {product.supplier}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button 
                        onClick={() => handleEdit(product)}
                        className="action-btn btn-edit mr-3"
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => handleDelete(product)}
                        className="action-btn btn-delete"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">Tidak ada data produk yang ditemukan.</p>
          </div>
        )}
      </div>

      {/* Edit/Add Product Modal */}
      {showEditModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '600px' }}>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {editingProduct ? 'Edit Produk' : 'Tambah Produk Baru'}
            </h2>
            
            <form onSubmit={editingProduct ? handleFormSubmit : handleSaveNewProduct}>
              <div className="form-grid">
                {/* Nama Produk */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nama Produk *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name || ''}
                    onChange={handleInputChange}
                    className={`form-input ${formErrors.name ? 'error' : ''}`}
                    placeholder="Masukkan nama produk"
                  />
                  {formErrors.name && (
                    <p className="error-message">{formErrors.name}</p>
                  )}
                </div>

                {/* SKU */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    SKU *
                  </label>
                  <input
                    type="text"
                    name="sku"
                    value={formData.sku || ''}
                    onChange={handleInputChange}
                    className={`form-input ${formErrors.sku ? 'error' : ''}`}
                    placeholder="Kode SKU produk"
                  />
                  {formErrors.sku && (
                    <p className="error-message">{formErrors.sku}</p>
                  )}
                </div>

                {/* Kategori */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Kategori *
                  </label>
                  <select
                    name="category"
                    value={formData.category || ''}
                    onChange={handleInputChange}
                    className={`form-input ${formErrors.category ? 'error' : ''}`}
                  >
                    <option value="">Pilih Kategori</option>
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                  {formErrors.category && (
                    <p className="error-message">{formErrors.category}</p>
                  )}
                </div>

                {/* Harga */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Harga (IDR) *
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price || ''}
                    onChange={handleInputChange}
                    className={`form-input ${formErrors.price ? 'error' : ''}`}
                    placeholder="1000000"
                    min="0"
                  />
                  {formErrors.price && (
                    <p className="error-message">{formErrors.price}</p>
                  )}
                </div>

                {/* Stok */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Stok Saat Ini *
                  </label>
                  <input
                    type="number"
                    name="stock"
                    value={formData.stock || ''}
                    onChange={handleInputChange}
                    className={`form-input ${formErrors.stock ? 'error' : ''}`}
                    placeholder="50"
                    min="0"
                  />
                  {formErrors.stock && (
                    <p className="error-message">{formErrors.stock}</p>
                  )}
                </div>

                {/* Stok Minimum */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Stok Minimum *
                  </label>
                  <input
                    type="number"
                    name="minStock"
                    value={formData.minStock || ''}
                    onChange={handleInputChange}
                    className={`form-input ${formErrors.minStock ? 'error' : ''}`}
                    placeholder="10"
                    min="0"
                  />
                  {formErrors.minStock && (
                    <p className="error-message">{formErrors.minStock}</p>
                  )}
                </div>

                {/* Supplier */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Supplier
                  </label>
                  <input
                    type="text"
                    name="supplier"
                    value={formData.supplier || ''}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Nama supplier"
                  />
                </div>

                {/* Deskripsi */}
                <div className="md:col-span-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Deskripsi
                  </label>
                  <textarea
                    name="description"
                    value={formData.description || ''}
                    onChange={handleInputChange}
                    rows="3"
                    className="form-input"
                    placeholder="Deskripsi produk"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setShowEditModal(false);
                    setEditingProduct(null);
                    setFormData({});
                    setFormErrors({});
                  }}
                  className="btn btn-outline"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                >
                  {editingProduct ? 'Update Produk' : 'Tambah Produk'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              Konfirmasi Hapus
            </h3>
            <p className="text-gray-600 mb-4">
              Apakah Anda yakin ingin menghapus produk <strong>{showDeleteConfirm.name}</strong>? Tindakan ini tidak dapat dibatalkan.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className="btn btn-outline"
              >
                Batal
              </button>
              <button
                onClick={confirmDelete}
                className="btn btn-danger"
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;