import React, { useState, useEffect } from 'react';

const SalesReport = () => {
  const [sales, setSales] = useState([]);
  const [filteredSales, setFilteredSales] = useState([]);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('');
  const [chartType, setChartType] = useState('weekly');

  // Simple data generation - langsung di useEffect
  useEffect(() => {
    const products = [
      { id: 1, name: 'Laptop Dell XPS 13', price: 15000000 },
      { id: 2, name: 'Mouse Wireless Logitech', price: 350000 },
      { id: 3, name: 'Keyboard Mechanical', price: 800000 },
      { id: 4, name: 'Monitor 24 inch', price: 2500000 },
      { id: 5, name: 'Webcam HD', price: 500000 }
    ];

    const customers = ['PT. ABC', 'CV. XYZ', 'PT. Digital', 'CV. Tech', 'PT. Solution'];
    
    const salesData = [];
    const today = new Date();
    
    // Generate 50 transactions for the last 30 days
    for (let i = 0; i < 50; i++) {
      const daysAgo = Math.floor(Math.random() * 30);
      const transactionDate = new Date(today);
      transactionDate.setDate(today.getDate() - daysAgo);
      
      const product = products[Math.floor(Math.random() * products.length)];
      const quantity = Math.floor(Math.random() * 5) + 1;
      const total = product.price * quantity;
      
      salesData.push({
        id: i + 1,
        transactionId: `TRX${String(i + 1).padStart(4, '0')}`,
        productId: product.id,
        productName: product.name,
        quantity: quantity,
        unitPrice: product.price,
        total: total,
        date: transactionDate.toISOString().split('T')[0],
        customerName: customers[Math.floor(Math.random() * customers.length)],
        paymentMethod: ['Cash', 'Transfer', 'Credit Card'][Math.floor(Math.random() * 3)],
        status: Math.random() > 0.2 ? 'Completed' : 'Pending' // 80% completed
      });
    }

    // Sort by date (newest first)
    salesData.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    console.log('Generated sales data:', salesData); // Debug log
    
    setSales(salesData);
    setFilteredSales(salesData);

    // Set default date range (last 30 days)
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - 30);
    
    setStartDate(start.toISOString().split('T')[0]);
    setEndDate(end.toISOString().split('T')[0]);
  }, []);

  // Apply filters
  useEffect(() => {
    console.log('Applying filters...'); // Debug log
    
    let filtered = sales;

    // Date filter
    if (startDate && endDate) {
      filtered = filtered.filter(sale => {
        const saleDate = new Date(sale.date);
        return saleDate >= new Date(startDate) && saleDate <= new Date(endDate);
      });
    }

    // Status filter
    if (statusFilter) {
      filtered = filtered.filter(sale => sale.status === statusFilter);
    }

    // Payment method filter
    if (paymentFilter) {
      filtered = filtered.filter(sale => sale.paymentMethod === paymentFilter);
    }

    console.log('Filtered sales:', filtered); // Debug log
    setFilteredSales(filtered);
  }, [sales, startDate, endDate, statusFilter, paymentFilter]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('id-ID');
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      Completed: { class: 'bg-green-100 text-green-800', text: 'Selesai' },
      Pending: { class: 'bg-yellow-100 text-yellow-800', text: 'Pending' },
      Cancelled: { class: 'bg-red-100 text-red-800', text: 'Dibatalkan' }
    };
    
    const config = statusConfig[status] || { class: 'bg-gray-100 text-gray-800', text: status };
    
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config.class}`}>
        {config.text}
      </span>
    );
  };

  const getPaymentBadge = (method) => {
    const methodConfig = {
      Cash: { class: 'bg-blue-100 text-blue-800', text: 'Tunai' },
      Transfer: { class: 'bg-green-100 text-green-800', text: 'Transfer' },
      'Credit Card': { class: 'bg-purple-100 text-purple-800', text: 'Kartu Kredit' }
    };
    
    const config = methodConfig[method] || { class: 'bg-gray-100 text-gray-800', text: method };
    
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config.class}`}>
        {config.text}
      </span>
    );
  };

  // Calculate statistics
  const totalRevenue = filteredSales.reduce((sum, sale) => sum + sale.total, 0);
  const totalTransactions = filteredSales.length;
  const averageTransaction = totalTransactions > 0 ? totalRevenue / totalTransactions : 0;
  const completedTransactions = filteredSales.filter(sale => sale.status === 'Completed').length;

  // Generate weekly chart data
  const getWeeklyRevenueData = () => {
    const weeklyData = [];
    const now = new Date();
    
    // Last 4 weeks
    for (let i = 3; i >= 0; i--) {
      const weekStart = new Date(now);
      weekStart.setDate(now.getDate() - (i * 7 + 6));
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekStart.getDate() + 6);
      
      const weekSales = filteredSales.filter(sale => {
        const saleDate = new Date(sale.date);
        return saleDate >= weekStart && saleDate <= weekEnd && sale.status === 'Completed';
      });
      
      const revenue = weekSales.reduce((sum, sale) => sum + sale.total, 0);
      
      weeklyData.push({
        period: `Minggu ${4 - i}`,
        revenue: revenue,
        salesCount: weekSales.length
      });
    }
    
    console.log('Weekly data:', weeklyData); // Debug log
    return weeklyData;
  };

  // Generate monthly chart data
  const getMonthlyRevenueData = () => {
    const monthlyData = [];
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    
    // Last 6 months
    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const month = date.getMonth();
      const year = date.getFullYear();
      
      const monthSales = filteredSales.filter(sale => {
        const saleDate = new Date(sale.date);
        return saleDate.getMonth() === month && saleDate.getFullYear() === year && sale.status === 'Completed';
      });
      
      const revenue = monthSales.reduce((sum, sale) => sum + sale.total, 0);
      
      monthlyData.push({
        period: `${monthNames[month]} ${year}`,
        revenue: revenue,
        salesCount: monthSales.length
      });
    }
    
    console.log('Monthly data:', monthlyData); // Debug log
    return monthlyData;
  };

  const chartData = chartType === 'weekly' ? getWeeklyRevenueData() : getMonthlyRevenueData();
  const maxChartRevenue = Math.max(...chartData.map(item => item.revenue), 1); // Avoid division by zero

  const exportToCSV = () => {
    const headers = ['ID Transaksi', 'Tanggal', 'Produk', 'Quantity', 'Harga Satuan', 'Total', 'Customer', 'Metode Bayar', 'Status'];
    const csvData = filteredSales.map(sale => [
      sale.transactionId,
      sale.date,
      sale.productName,
      sale.quantity,
      sale.unitPrice,
      sale.total,
      sale.customerName,
      sale.paymentMethod,
      sale.status
    ]);

    let csvContent = headers.join(',') + '\n';
    csvData.forEach(row => {
      csvContent += row.join(',') + '\n';
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `laporan-penjualan-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Get top selling products
  const getTopProducts = () => {
    const productSales = {};
    
    filteredSales.forEach(sale => {
      if (sale.status === 'Completed') {
        if (!productSales[sale.productName]) {
          productSales[sale.productName] = { 
            quantity: 0, 
            revenue: 0
          };
        }
        productSales[sale.productName].quantity += sale.quantity;
        productSales[sale.productName].revenue += sale.total;
      }
    });

    const topProducts = Object.entries(productSales)
      .map(([name, data]) => ({ 
        name, 
        quantity: data.quantity,
        revenue: data.revenue
      }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);

    console.log('Top products:', topProducts); // Debug log
    return topProducts;
  };

  const topProducts = getTopProducts();

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Laporan Penjualan</h1>
        <button 
          onClick={exportToCSV}
          className="btn btn-primary"
        >
          📊 Export ke CSV
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="stats-card">
          <div className="flex items-center">
            <div className="stats-icon bg-green-500 text-white">
              💰
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-600">Total Pendapatan</h3>
              <p className="text-2xl font-bold text-gray-800">{formatPrice(totalRevenue)}</p>
            </div>
          </div>
        </div>

        <div className="stats-card">
          <div className="flex items-center">
            <div className="stats-icon bg-blue-500 text-white">
              📈
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-600">Total Transaksi</h3>
              <p className="text-2xl font-bold text-gray-800">{totalTransactions}</p>
            </div>
          </div>
        </div>

        <div className="stats-card">
          <div className="flex items-center">
            <div className="stats-icon bg-purple-500 text-white">
              📦
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-600">Rata-rata Transaksi</h3>
              <p className="text-2xl font-bold text-gray-800">{formatPrice(averageTransaction)}</p>
            </div>
          </div>
        </div>

        <div className="stats-card">
          <div className="flex items-center">
            <div className="stats-icon bg-orange-500 text-white">
              ✅
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-600">Transaksi Selesai</h3>
              <p className="text-2xl font-bold text-gray-800">{completedTransactions}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="filter-section mb-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {/* Start Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tanggal Mulai
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="form-input"
            />
          </div>

          {/* End Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tanggal Akhir
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="form-input"
            />
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="form-input"
            >
              <option value="">Semua Status</option>
              <option value="Completed">Selesai</option>
              <option value="Pending">Pending</option>
            </select>
          </div>

          {/* Payment Method Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Metode Bayar
            </label>
            <select
              value={paymentFilter}
              onChange={(e) => setPaymentFilter(e.target.value)}
              className="form-input"
            >
              <option value="">Semua Metode</option>
              <option value="Cash">Tunai</option>
              <option value="Transfer">Transfer</option>
              <option value="Credit Card">Kartu Kredit</option>
            </select>
          </div>

          {/* Clear Filters */}
          <div className="flex items-end">
            <button
              onClick={() => {
                setStatusFilter('');
                setPaymentFilter('');
                // Reset to default date range (last 30 days)
                const end = new Date();
                const start = new Date();
                start.setDate(end.getDate() - 30);
                setStartDate(start.toISOString().split('T')[0]);
                setEndDate(end.toISOString().split('T')[0]);
              }}
              className="btn btn-secondary w-full"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Revenue Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-800">
              Grafik Pendapatan {chartType === 'weekly' ? 'Mingguan' : 'Bulanan'}
            </h3>
            <div className="flex space-x-2">
              <button
                onClick={() => setChartType('weekly')}
                className={`px-3 py-1 rounded text-sm ${
                  chartType === 'weekly' 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                Mingguan
              </button>
              <button
                onClick={() => setChartType('monthly')}
                className={`px-3 py-1 rounded text-sm ${
                  chartType === 'monthly' 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                Bulanan
              </button>
            </div>
          </div>
          
          <div className="space-y-4">
            {chartData.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm text-gray-600 w-24">{item.period}</span>
                <div className="flex-1 mx-4">
                  <div className="bg-gray-200 rounded-full h-4">
                    <div 
                      className="bg-blue-500 h-4 rounded-full"
                      style={{ 
                        width: `${(item.revenue / maxChartRevenue) * 100}%` 
                      }}
                    ></div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-gray-800">
                    {formatPrice(item.revenue)}
                  </div>
                  <div className="text-xs text-gray-500">
                    {item.salesCount} transaksi
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Produk Terlaris</h3>
          <div className="space-y-3">
            {topProducts.length > 0 ? (
              topProducts.map((product, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                  <div className="flex-1">
                    <div className="font-medium text-gray-800">{product.name}</div>
                    <div className="text-sm text-gray-500">
                      {product.quantity} terjual
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-gray-800">{formatPrice(product.revenue)}</div>
                    <div className="text-xs text-gray-500">pendapatan</div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-4">
                <p className="text-gray-500">Tidak ada data produk terlaris</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sales Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-800">Data Transaksi</h3>
            <span className="text-sm text-gray-600">
              Menampilkan {filteredSales.length} transaksi
            </span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ID Transaksi
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tanggal
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Produk
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Quantity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Harga Satuan
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Metode Bayar
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredSales.map((sale) => (
                <tr key={sale.id} className="table-row">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {sale.transactionId}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatDate(sale.date)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {sale.productName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {sale.quantity}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatPrice(sale.unitPrice)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                    {formatPrice(sale.total)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {sale.customerName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getPaymentBadge(sale.paymentMethod)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(sale.status)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredSales.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">Tidak ada data penjualan yang ditemukan.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SalesReport;