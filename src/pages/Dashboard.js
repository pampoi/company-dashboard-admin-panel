import React from 'react';

const Dashboard = () => {
  // Data dummy untuk sementara
  const stats = [
    { title: 'Total Karyawan', value: '24', color: 'bg-blue-500' },
    { title: 'Total Penjualan Bulan Ini', value: 'Rp 125.000.000', color: 'bg-green-500' },
    { title: 'Produk dengan Stok Rendah', value: '8', color: 'bg-red-500' },
    { title: 'Transaksi Hari Ini', value: '15', color: 'bg-purple-500' }
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-6">
            <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center text-white mb-4`}>
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-600">{stat.title}</h3>
            <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
<div className="bg-white rounded-lg shadow p-6 mb-6">
  <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
    <a href="/employees" className="flex flex-col items-center p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
      <div className="text-2xl mb-2">👥</div>
      <span className="text-sm font-medium text-gray-700">Kelola Karyawan</span>
    </a>
    <a href="/products" className="flex flex-col items-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
      <div className="text-2xl mb-2">📦</div>
      <span className="text-sm font-medium text-gray-700">Kelola Produk</span>
    </a>
    <a href="/sales-report" className="flex flex-col items-center p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
      <div className="text-2xl mb-2">📊</div>
      <span className="text-sm font-medium text-gray-700">Laporan Penjualan</span>
    </a>
    <a href="/settings" className="flex flex-col items-center p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors">
      <div className="text-2xl mb-2">⚙️</div>
      <span className="text-sm font-medium text-gray-700">Pengaturan</span>
    </a>
  </div>
</div>

      {/* Chart Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Grafik Penjualan</h3>
          <div className="h-64 bg-gray-100 rounded flex items-center justify-center">
            <p className="text-gray-500">Chart akan ditampilkan di sini</p>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Produk Stok Rendah</h3>
          <div className="space-y-3">
            {['Laptop Dell XPS', 'Mouse Wireless', 'Keyboard Mechanical'].map((product, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-red-50 rounded">
                <span className="text-red-700">{product}</span>
                <span className="bg-red-500 text-white px-2 py-1 rounded text-sm">Stok: 5</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;