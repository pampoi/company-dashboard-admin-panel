import React, { useState, useEffect } from 'react';

const dummyEmployees = [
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
    status: 'inactive',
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
    status: 'active',
    joinDate: '2022-11-05',
    phone: '081556677889'
  }
];

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [formData, setFormData] = useState({});
  const [formErrors, setFormErrors] = useState({});

  const departments = ['IT', 'HR', 'Finance', 'Sales', 'Marketing', 'Operations'];
  const positions = [
    'Software Developer', 
    'HR Manager', 
    'Finance Staff', 
    'Sales Executive', 
    'Marketing Specialist',
    'Operations Manager',
    'Team Lead',
    'Senior Developer'
  ];

  useEffect(() => {
    setEmployees(dummyEmployees);
  }, []);

  // Handle Edit Button Click
  const handleEdit = (employee) => {
    setEditingEmployee(employee);
    setFormData({
      name: employee.name,
      email: employee.email,
      phone: employee.phone,
      position: employee.position,
      department: employee.department,
      salary: employee.salary,
      status: employee.status
    });
    setFormErrors({});
    setShowEditModal(true);
  };

  // Handle Delete Button Click
  const handleDelete = (employee) => {
    setShowDeleteConfirm(employee);
  };

  const confirmDelete = () => {
    if (showDeleteConfirm) {
      setEmployees(prev => prev.filter(emp => emp.id !== showDeleteConfirm.id));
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
      errors.name = 'Nama harus diisi';
    }
    
    if (!formData.email?.trim()) {
      errors.email = 'Email harus diisi';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Format email tidak valid';
    }
    
    if (!formData.phone?.trim()) {
      errors.phone = 'Nomor telepon harus diisi';
    }
    
    if (!formData.position) {
      errors.position = 'Jabatan harus dipilih';
    }
    
    if (!formData.department) {
      errors.department = 'Divisi harus dipilih';
    }
    
    if (!formData.salary || formData.salary <= 0) {
      errors.salary = 'Gaji harus lebih dari 0';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle Form Submit
  const handleFormSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Update employee data
      setEmployees(prev => 
        prev.map(emp => 
          emp.id === editingEmployee.id 
            ? { ...emp, ...formData, salary: Number(formData.salary) }
            : emp
        )
      );
      
      // Close modal and reset
      setShowEditModal(false);
      setEditingEmployee(null);
      setFormData({});
      setFormErrors({});
    }
  };

  // Handle Add New Employee
  const handleAddEmployee = () => {
    setEditingEmployee(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      position: '',
      department: '',
      salary: '',
      status: 'active'
    });
    setFormErrors({});
    setShowEditModal(true);
  };

  const handleSaveNewEmployee = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const newEmployee = {
        id: Date.now(), // Simple ID generation
        ...formData,
        salary: Number(formData.salary),
        joinDate: new Date().toISOString().split('T')[0]
      };
      
      setEmployees(prev => [...prev, newEmployee]);
      setShowEditModal(false);
      setFormData({});
      setFormErrors({});
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { class: 'bg-green-100 text-green-800', text: 'Aktif' },
      inactive: { class: 'bg-red-100 text-red-800', text: 'Tidak Aktif' },
      leave: { class: 'bg-yellow-100 text-yellow-800', text: 'Cuti' }
    };
    
    const config = statusConfig[status] || { class: 'bg-gray-100 text-gray-800', text: status };
    
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config.class}`}>
        {config.text}
      </span>
    );
  };

  const formatSalary = (salary) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(salary);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('id-ID');
  };

  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         employee.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = !departmentFilter || employee.department === departmentFilter;
    const matchesStatus = !statusFilter || employee.status === statusFilter;
    
    return matchesSearch && matchesDepartment && matchesStatus;
  });

  // Statistics
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter(emp => emp.status === 'active').length;
  const departmentsCount = [...new Set(employees.map(emp => emp.department))].length;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Manajemen Karyawan</h1>
        <button 
          onClick={handleAddEmployee}
          className="btn btn-primary"
        >
          + Tambah Karyawan
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="stats-card">
          <div className="flex items-center">
            <div className="stats-icon bg-blue-500 text-white">
              👥
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-600">Total Karyawan</h3>
              <p className="text-2xl font-bold text-gray-800">{totalEmployees}</p>
            </div>
          </div>
        </div>

        <div className="stats-card">
          <div className="flex items-center">
            <div className="stats-icon bg-green-500 text-white">
              ✅
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-600">Karyawan Aktif</h3>
              <p className="text-2xl font-bold text-gray-800">{activeEmployees}</p>
            </div>
          </div>
        </div>

        <div className="stats-card">
          <div className="flex items-center">
            <div className="stats-icon bg-purple-500 text-white">
              🏢
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-600">Total Divisi</h3>
              <p className="text-2xl font-bold text-gray-800">{departmentsCount}</p>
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
              Cari Karyawan
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-input"
              placeholder="Cari nama atau email..."
            />
          </div>

          {/* Department Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter Divisi
            </label>
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="form-input"
            >
              <option value="">Semua Divisi</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter Status
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="form-input"
            >
              <option value="">Semua Status</option>
              <option value="active">Aktif</option>
              <option value="inactive">Tidak Aktif</option>
              <option value="leave">Cuti</option>
            </select>
          </div>

          {/* Clear Filters */}
          <div className="flex items-end">
            <button
              onClick={() => {
                setSearchTerm('');
                setDepartmentFilter('');
                setStatusFilter('');
              }}
              className="btn btn-secondary w-full"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Employee Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Nama Karyawan
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Kontak
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Divisi
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Jabatan
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Gaji
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tanggal Bergabung
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredEmployees.map((employee) => (
                <tr key={employee.id} className="table-row">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="employee-avatar">
                        {employee.name.charAt(0)}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {employee.name}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{employee.email}</div>
                    <div className="text-sm text-gray-500">{employee.phone}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{employee.department}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{employee.position}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatSalary(employee.salary)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(employee.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatDate(employee.joinDate)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button 
                      onClick={() => handleEdit(employee)}
                      className="action-btn btn-edit mr-3"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(employee)}
                      className="action-btn btn-delete"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredEmployees.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">Tidak ada data karyawan yang ditemukan.</p>
          </div>
        )}
      </div>

      {/* Edit/Add Employee Modal */}
      {showEditModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '600px' }}>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {editingEmployee ? 'Edit Karyawan' : 'Tambah Karyawan Baru'}
            </h2>
            
            <form onSubmit={editingEmployee ? handleFormSubmit : handleSaveNewEmployee}>
              <div className="form-grid">
                {/* Nama */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nama Lengkap *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name || ''}
                    onChange={handleInputChange}
                    className={`form-input ${formErrors.name ? 'error' : ''}`}
                    placeholder="Masukkan nama lengkap"
                  />
                  {formErrors.name && (
                    <p className="error-message">{formErrors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email || ''}
                    onChange={handleInputChange}
                    className={`form-input ${formErrors.email ? 'error' : ''}`}
                    placeholder="email@company.com"
                  />
                  {formErrors.email && (
                    <p className="error-message">{formErrors.email}</p>
                  )}
                </div>

                {/* Telepon */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nomor Telepon *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone || ''}
                    onChange={handleInputChange}
                    className={`form-input ${formErrors.phone ? 'error' : ''}`}
                    placeholder="081234567890"
                  />
                  {formErrors.phone && (
                    <p className="error-message">{formErrors.phone}</p>
                  )}
                </div>

                {/* Divisi */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Divisi *
                  </label>
                  <select
                    name="department"
                    value={formData.department || ''}
                    onChange={handleInputChange}
                    className={`form-input ${formErrors.department ? 'error' : ''}`}
                  >
                    <option value="">Pilih Divisi</option>
                    {departments.map(dept => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                  {formErrors.department && (
                    <p className="error-message">{formErrors.department}</p>
                  )}
                </div>

                {/* Jabatan */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Jabatan *
                  </label>
                  <select
                    name="position"
                    value={formData.position || ''}
                    onChange={handleInputChange}
                    className={`form-input ${formErrors.position ? 'error' : ''}`}
                  >
                    <option value="">Pilih Jabatan</option>
                    {positions.map(position => (
                      <option key={position} value={position}>{position}</option>
                    ))}
                  </select>
                  {formErrors.position && (
                    <p className="error-message">{formErrors.position}</p>
                  )}
                </div>

                {/* Gaji */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Gaji (IDR) *
                  </label>
                  <input
                    type="number"
                    name="salary"
                    value={formData.salary || ''}
                    onChange={handleInputChange}
                    className={`form-input ${formErrors.salary ? 'error' : ''}`}
                    placeholder="10000000"
                    min="0"
                  />
                  {formErrors.salary && (
                    <p className="error-message">{formErrors.salary}</p>
                  )}
                </div>

                {/* Status */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status *
                  </label>
                  <select
                    name="status"
                    value={formData.status || 'active'}
                    onChange={handleInputChange}
                    className="form-input"
                  >
                    <option value="active">Aktif</option>
                    <option value="inactive">Tidak Aktif</option>
                    <option value="leave">Cuti</option>
                  </select>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setShowEditModal(false);
                    setEditingEmployee(null);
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
                  {editingEmployee ? 'Update Karyawan' : 'Tambah Karyawan'}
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
              Apakah Anda yakin ingin menghapus karyawan <strong>{showDeleteConfirm.name}</strong>? Tindakan ini tidak dapat dibatalkan.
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

export default Employees;