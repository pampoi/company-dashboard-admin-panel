import React, { useState, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';

const Settings = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState('id');
  const fileInputRef = useRef(null);

  // State untuk form profile - TAMBAHKAN profileImage
  const [profileData, setProfileData] = useState({
    name: user?.name || 'Administrator',
    email: user?.email || 'admin@company.com',
    phone: '+62 812 3456 7890',
    position: 'Administrator',
    department: 'IT',
    profileImage: null // Tambahkan state untuk gambar
  });

  // State untuk change password
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // State untuk messages
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    // Simpan ke localStorage
    const userData = {
      ...user,
      name: profileData.name,
      email: profileData.email
    };
    localStorage.setItem('user', JSON.stringify(userData));
    
    setMessage({ type: 'success', text: 'Profil berhasil diperbarui!' });
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  const handlePasswordUpdate = (e) => {
    e.preventDefault();
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage({ type: 'error', text: 'Password baru dan konfirmasi password tidak cocok!' });
      return;
    }

    if (passwordData.newPassword.length < 6) {
      setMessage({ type: 'error', text: 'Password baru harus minimal 6 karakter!' });
      return;
    }

    // Simulate API call
    setMessage({ type: 'success', text: 'Password berhasil diubah!' });
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  // REAL FILE UPLOAD HANDLER
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validasi tipe file
      if (!file.type.startsWith('image/')) {
        setMessage({ type: 'error', text: 'File harus berupa gambar!' });
        return;
      }

      // Validasi ukuran file (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        setMessage({ type: 'error', text: 'Ukuran file maksimal 2MB!' });
        return;
      }

      // Baca file sebagai URL data
      const reader = new FileReader();
      reader.onload = (e) => {
        // Simpan gambar ke state dan localStorage
        const imageDataUrl = e.target.result;
        setProfileData(prev => ({
          ...prev,
          profileImage: imageDataUrl
        }));

        // Simpan ke localStorage agar tetap ada setelah refresh
        const userData = {
          ...user,
          profileImage: imageDataUrl
        };
        localStorage.setItem('user', JSON.stringify(userData));

        setMessage({ type: 'success', text: 'Foto profil berhasil diupload!' });
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUpload = () => {
    fileInputRef.current?.click();
  };

  const handleDarkModeToggle = () => {
    setDarkMode(!darkMode);
    setMessage({ type: 'success', text: `Mode ${!darkMode ? 'gelap' : 'terang'} diaktifkan!` });
    setTimeout(() => setMessage({ type: '', text: '' }), 2000);
  };

  // Load profile image from localStorage on component mount
  React.useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      if (userData.profileImage) {
        setProfileData(prev => ({
          ...prev,
          profileImage: userData.profileImage
        }));
      }
    }
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Pengaturan Akun</h1>
      </div>

      {/* Message Alert */}
      {message.text && (
        <div className={`mb-6 p-4 rounded-lg ${
          message.type === 'success' ? 'bg-green-100 text-green-800 border border-green-200' : 
          message.type === 'error' ? 'bg-red-100 text-red-800 border border-red-200' : 
          'bg-blue-100 text-blue-800 border border-blue-200'
        }`}>
          {message.text}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow p-6">
            <nav className="space-y-2">
              <button
                onClick={() => setActiveTab('profile')}
                className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                  activeTab === 'profile' 
                    ? 'bg-blue-500 text-white' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                📝 Profil Saya
              </button>
              <button
                onClick={() => setActiveTab('password')}
                className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                  activeTab === 'password' 
                    ? 'bg-blue-500 text-white' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                🔒 Ubah Password
              </button>
              <button
                onClick={() => setActiveTab('preferences')}
                className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                  activeTab === 'preferences' 
                    ? 'bg-blue-500 text-white' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                ⚙️ Preferensi
              </button>
              <button
                onClick={() => setActiveTab('about')}
                className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                  activeTab === 'about' 
                    ? 'bg-blue-500 text-white' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                ℹ️ Tentang Aplikasi
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Profil Saya</h2>
              
              <div className="flex flex-col md:flex-row gap-6 mb-6">
                {/* Profile Picture */}
                <div className="flex flex-col items-center">
                  {/* Tampilkan gambar yang diupload atau fallback ke avatar */}
                  {profileData.profileImage ? (
                    <img 
                      src={profileData.profileImage} 
                      alt="Profile" 
                      className="w-32 h-32 rounded-full object-cover border-4 border-blue-500 mb-4"
                    />
                  ) : (
                    <div className="w-32 h-32 bg-blue-500 rounded-full flex items-center justify-center text-white text-4xl font-bold mb-4">
                      {user?.name?.charAt(0) || 'A'}
                    </div>
                  )}
                  
                  {/* Hidden file input */}
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                    style={{ display: 'none' }}
                  />
                  
                  {/* Upload button */}
                  <button
                    type="button"
                    onClick={handleImageUpload}
                    className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
                  >
                    <span>📷</span>
                    <span>Upload Foto</span>
                  </button>
                  
                  {/* Remove photo button jika ada foto */}
                  {profileData.profileImage && (
                    <button
                      type="button"
                      onClick={() => {
                        setProfileData(prev => ({ ...prev, profileImage: null }));
                        const userData = { ...user, profileImage: null };
                        localStorage.setItem('user', JSON.stringify(userData));
                        setMessage({ type: 'success', text: 'Foto profil dihapus!' });
                        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
                      }}
                      className="mt-2 px-3 py-1 text-sm text-red-600 hover:text-red-800"
                    >
                      Hapus Foto
                    </button>
                  )}
                  
                  <p className="text-sm text-gray-500 mt-2 text-center">
                    Format: JPG, PNG max 2MB
                  </p>
                </div>

                {/* Profile Info */}
                <div className="flex-1">
                  <form onSubmit={handleProfileUpdate}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nama Lengkap
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={profileData.name}
                          onChange={handleProfileChange}
                          className="w-full p-3 border border-gray-300 rounded-md focus:outline-blue-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={profileData.email}
                          onChange={handleProfileChange}
                          className="w-full p-3 border border-gray-300 rounded-md focus:outline-blue-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nomor Telepon
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={profileData.phone}
                          onChange={handleProfileChange}
                          className="w-full p-3 border border-gray-300 rounded-md focus:outline-blue-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Jabatan
                        </label>
                        <input
                          type="text"
                          name="position"
                          value={profileData.position}
                          onChange={handleProfileChange}
                          className="w-full p-3 border border-gray-300 rounded-md focus:outline-blue-500"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Divisi
                        </label>
                        <select
                          name="department"
                          value={profileData.department}
                          onChange={handleProfileChange}
                          className="w-full p-3 border border-gray-300 rounded-md focus:outline-blue-500"
                        >
                          <option value="IT">IT</option>
                          <option value="HR">HR</option>
                          <option value="Finance">Finance</option>
                          <option value="Sales">Sales</option>
                          <option value="Marketing">Marketing</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex justify-end mt-6">
                      <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                        Simpan Perubahan
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}

          {/* Tab lainnya tetap sama... */}
          {activeTab === 'password' && (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Ubah Password</h2>
              
              <form onSubmit={handlePasswordUpdate} className="max-w-md">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Password Saat Ini
                    </label>
                    <input
                      type="password"
                      name="currentPassword"
                      value={passwordData.currentPassword}
                      onChange={handlePasswordChange}
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-blue-500"
                      placeholder="Masukkan password saat ini"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Password Baru
                    </label>
                    <input
                      type="password"
                      name="newPassword"
                      value={passwordData.newPassword}
                      onChange={handlePasswordChange}
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-blue-500"
                      placeholder="Masukkan password baru"
                      required
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Minimal 6 karakter
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Konfirmasi Password Baru
                    </label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordChange}
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-blue-500"
                      placeholder="Konfirmasi password baru"
                      required
                    />
                  </div>
                </div>

                <div className="flex justify-end mt-6">
                  <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                    Ubah Password
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Tab Preferences dan About tetap sama... */}
        </div>
      </div>
    </div>
  );
};

export default Settings;