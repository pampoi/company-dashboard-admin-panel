import React, { createContext, useState, useContext, useEffect } from 'react';

const EmployeeContext = createContext();

export const useEmployees = () => {
  return useContext(EmployeeContext);
};

export const EmployeeProvider = ({ children }) => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load data dari localStorage saat app start
  useEffect(() => {
    const savedEmployees = localStorage.getItem('employees');
    if (savedEmployees) {
      setEmployees(JSON.parse(savedEmployees));
    } else {
      // Data dummy untuk awal
      const initialEmployees = [
        {
          id: 1,
          name: 'Ahmad Wijaya',
          email: 'ahmad@company.com',
          position: 'Software Developer',
          department: 'IT',
          salary: 12000000,
          status: 'active',
          joinDate: '2023-01-15',
          phone: '081234567890'
        },
        {
          id: 2,
          name: 'Siti Rahayu',
          email: 'siti@company.com',
          position: 'HR Manager',
          department: 'HR',
          salary: 15000000,
          status: 'active',
          joinDate: '2022-08-20',
          phone: '081298765432'
        },
        {
          id: 3,
          name: 'Budi Santoso',
          email: 'budi@company.com',
          position: 'Sales Executive',
          department: 'Sales',
          salary: 10000000,
          status: 'active',
          joinDate: '2023-03-10',
          phone: '081112223344'
        },
        {
          id: 4,
          name: 'Maya Sari',
          email: 'maya@company.com',
          position: 'Finance Staff',
          department: 'Finance',
          salary: 9000000,
          status: 'inactive',
          joinDate: '2022-11-05',
          phone: '081556677889'
        }
      ];
      setEmployees(initialEmployees);
      localStorage.setItem('employees', JSON.stringify(initialEmployees));
    }
  }, []);

  // Save to localStorage whenever employees change
  useEffect(() => {
    localStorage.setItem('employees', JSON.stringify(employees));
  }, [employees]);

  const addEmployee = (employeeData) => {
    const newEmployee = {
      ...employeeData,
      id: Date.now(), // Simple ID generation
      joinDate: new Date().toISOString().split('T')[0]
    };
    
    setEmployees(prev => [...prev, newEmployee]);
    return newEmployee;
  };

  const updateEmployee = (id, employeeData) => {
    setEmployees(prev => 
      prev.map(emp => 
        emp.id === id ? { ...emp, ...employeeData } : emp
      )
    );
  };

  const deleteEmployee = (id) => {
    setEmployees(prev => prev.filter(emp => emp.id !== id));
  };

  const getEmployeeById = (id) => {
    return employees.find(emp => emp.id === id);
  };

  const value = {
    employees,
    loading,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    getEmployeeById
  };

  return (
    <EmployeeContext.Provider value={value}>
      {children}
    </EmployeeContext.Provider>
  );
};