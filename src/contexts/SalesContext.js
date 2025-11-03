import React, { createContext, useState, useContext, useEffect } from 'react';

const SalesContext = createContext();

export const useSales = () => {
  return useContext(SalesContext);
};

export const SalesProvider = ({ children }) => {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(false);

  // Generate dummy sales data
  useEffect(() => {
    const generateSalesData = () => {
      const products = [
        { id: 1, name: 'Laptop Dell XPS 13', price: 15000000 },
        { id: 2, name: 'Mouse Wireless Logitech', price: 350000 },
        { id: 3, name: 'Keyboard Mechanical', price: 800000 },
        { id: 4, name: 'Monitor 24 inch', price: 2500000 },
        { id: 5, name: 'Webcam HD', price: 500000 }
      ];

      const salesData = [];
      const startDate = new Date('2024-01-01');
      const endDate = new Date();
      
      for (let i = 0; i < 50; i++) {
        const randomProduct = products[Math.floor(Math.random() * products.length)];
        const randomDate = new Date(startDate.getTime() + Math.random() * (endDate.getTime() - startDate.getTime()));
        const quantity = Math.floor(Math.random() * 5) + 1;
        const total = randomProduct.price * quantity;

        salesData.push({
          id: i + 1,
          transactionId: `TRX${String(i + 1).padStart(4, '0')}`,
          productId: randomProduct.id,
          productName: randomProduct.name,
          quantity: quantity,
          unitPrice: randomProduct.price,
          total: total,
          date: randomDate.toISOString().split('T')[0],
          customerName: `Customer ${i + 1}`,
          paymentMethod: ['Cash', 'Transfer', 'Credit Card'][Math.floor(Math.random() * 3)],
          status: ['Completed', 'Pending', 'Cancelled'][Math.floor(Math.random() * 3)]
        });
      }

      // Sort by date descending
      salesData.sort((a, b) => new Date(b.date) - new Date(a.date));
      
      return salesData;
    };

    const savedSales = localStorage.getItem('sales');
    if (savedSales) {
      setSales(JSON.parse(savedSales));
    } else {
      const initialSales = generateSalesData();
      setSales(initialSales);
      localStorage.setItem('sales', JSON.stringify(initialSales));
    }
  }, []);

  // Save to localStorage whenever sales change
  useEffect(() => {
    localStorage.setItem('sales', JSON.stringify(sales));
  }, [sales]);

  const addSale = (saleData) => {
    const newSale = {
      ...saleData,
      id: Date.now(),
      transactionId: `TRX${String(sales.length + 1).padStart(4, '0')}`,
      total: saleData.unitPrice * saleData.quantity
    };
    
    setSales(prev => [newSale, ...prev]);
    return newSale;
  };

  const getSalesByDateRange = (startDate, endDate) => {
    return sales.filter(sale => {
      const saleDate = new Date(sale.date);
      return saleDate >= new Date(startDate) && saleDate <= new Date(endDate);
    });
  };

  const getWeeklyRevenue = () => {
    const weeklyData = [];
    const now = new Date();
    
    for (let i = 3; i >= 0; i--) {
      const weekStart = new Date(now);
      weekStart.setDate(now.getDate() - (i * 7 + 6));
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekStart.getDate() + 6);
      
      const weekSales = sales.filter(sale => {
        const saleDate = new Date(sale.date);
        return saleDate >= weekStart && saleDate <= weekEnd;
      });
      
      const revenue = weekSales.reduce((sum, sale) => sum + sale.total, 0);
      
      weeklyData.push({
        week: `Minggu ${4 - i}`,
        revenue: revenue,
        salesCount: weekSales.length
      });
    }
    
    return weeklyData;
  };

  const getMonthlyRevenue = () => {
    const monthlyData = [];
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    
    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const month = date.getMonth();
      const year = date.getFullYear();
      
      const monthSales = sales.filter(sale => {
        const saleDate = new Date(sale.date);
        return saleDate.getMonth() === month && saleDate.getFullYear() === year;
      });
      
      const revenue = monthSales.reduce((sum, sale) => sum + sale.total, 0);
      
      monthlyData.push({
        month: `${monthNames[month]} ${year}`,
        revenue: revenue,
        salesCount: monthSales.length
      });
    }
    
    return monthlyData;
  };

  const exportToCSV = (salesData) => {
    const headers = ['Transaction ID', 'Date', 'Product', 'Quantity', 'Unit Price', 'Total', 'Customer', 'Payment Method', 'Status'];
    const csvData = salesData.map(sale => [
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

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sales-report-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    window.URL.revokeObjectURL(url);
  };

  const value = {
    sales,
    loading,
    addSale,
    getSalesByDateRange,
    getWeeklyRevenue,
    getMonthlyRevenue,
    exportToCSV
  };

  return (
    <SalesContext.Provider value={value}>
      {children}
    </SalesContext.Provider>
  );
};