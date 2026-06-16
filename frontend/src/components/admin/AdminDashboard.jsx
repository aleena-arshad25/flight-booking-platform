import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { FaUsers, FaPlane, FaTicketAlt, FaDollarSign, FaPlus, FaEdit, FaTrash, FaSearch, FaEnvelope } from 'react-icons/fa';
import { toast } from 'react-toastify';
import axios from 'axios';
import './AdminDashboard.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [users, setUsers] = useState([]);
  const [flights, setFlights] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);

  // ============ FETCH FUNCTIONS ============
  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${API_URL}/users`);
      setUsers(response.data.data || []);
    } catch (error) {
      console.error('Error fetching users:', error);
      toast.error('Failed to load users');
    }
  };

  const fetchFlights = async () => {
    try {
      const response = await axios.get(`${API_URL}/flights`);
      setFlights(response.data.data || []);
    } catch (error) {
      console.error('Error fetching flights:', error);
      toast.error('Failed to load flights');
    }
  };

  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${API_URL}/bookings`);
      setBookings(response.data.data || []);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      toast.error('Failed to load bookings');
    }
  };

  const fetchSubscribers = async () => {
    try {
      const response = await axios.get(`${API_URL}/subscribers`);
      setSubscribers(response.data.data || []);
    } catch (error) {
      console.error('Error fetching subscribers:', error);
      toast.error('Failed to load subscribers');
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchFlights();
    fetchBookings();
    fetchSubscribers();
  }, []);

  // ============ STATS ============
  const stats = {
    totalUsers: users.length,
    activeUsers: users.filter(u => u.status === 'active').length,
    totalFlights: flights.length,
    totalBookings: bookings.length,
    totalSubscribers: subscribers.length,
    totalRevenue: bookings.reduce((sum, b) => sum + (b.status === 'confirmed' ? b.amount : 0), 0),
  };

  // ============ CRUD OPERATIONS ============
  
  const handleAdd = async (type, data) => {
    try {
      setLoading(true);
      const endpoint = type === 'user' ? '/users' : type === 'flight' ? '/flights' : '/bookings';
      const response = await axios.post(`${API_URL}${endpoint}`, data);
      
      if (response.data.success) {
        toast.success(`${type.charAt(0).toUpperCase() + type.slice(1)} added successfully!`);
        if (type === 'user') await fetchUsers();
        else if (type === 'flight') await fetchFlights();
        else await fetchBookings();
        setShowModal(false);
        setEditingItem(null);
        return true;
      } else {
        toast.error(response.data.message || `Failed to add ${type}`);
        return false;
      }
    } catch (error) {
      console.error('Add error:', error);
      toast.error(error.response?.data?.message || `Failed to add ${type}`);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = async (type, id, data) => {
    try {
      setLoading(true);
      const endpoint = type === 'user' ? '/users' : type === 'flight' ? '/flights' : '/bookings';
      const response = await axios.put(`${API_URL}${endpoint}/${id}`, data);
      
      if (response.data.success) {
        toast.success(`${type.charAt(0).toUpperCase() + type.slice(1)} updated successfully!`);
        if (type === 'user') await fetchUsers();
        else if (type === 'flight') await fetchFlights();
        else await fetchBookings();
        setShowModal(false);
        setEditingItem(null);
        return true;
      } else {
        toast.error(response.data.message || `Failed to update ${type}`);
        return false;
      }
    } catch (error) {
      console.error('Edit error:', error);
      toast.error(error.response?.data?.message || `Failed to update ${type}`);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (type, id) => {
    if (!window.confirm(`Delete this ${type}?`)) return;
    
    try {
      setLoading(true);
      const endpoint = type === 'user' ? '/users' : type === 'flight' ? '/flights' : '/bookings';
      const response = await axios.delete(`${API_URL}${endpoint}/${id}`);
      
      if (response.data.success) {
        toast.success(`${type.charAt(0).toUpperCase() + type.slice(1)} deleted successfully!`);
        if (type === 'user') await fetchUsers();
        else if (type === 'flight') await fetchFlights();
        else await fetchBookings();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || `Failed to delete ${type}`);
    } finally {
      setLoading(false);
    }
  };

  const openAddModal = (type) => {
    setModalType(type);
    setEditingItem(null);
    setShowModal(true);
  };

  const openEditModal = (type, item) => {
    setModalType(type);
    setEditingItem(item);
    setShowModal(true);
  };

  const getFilteredData = (data, searchFields) => {
    if (!searchTerm) return data;
    return data.filter(item =>
      searchFields.some(field =>
        String(item[field]).toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  };

  // ============ MODAL RENDER ============
  const renderModal = () => {
    const renderForm = () => {
      switch (modalType) {
        case 'user':
          return (
            <>
              <div className="form-group">
                <label>Full Name *</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name"
                  defaultValue={editingItem?.name || ''} 
                  placeholder="Enter full name" 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email"
                  defaultValue={editingItem?.email || ''} 
                  placeholder="Enter email" 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input 
                  type="tel" 
                  id="phone" 
                  name="phone"
                  defaultValue={editingItem?.phone || ''} 
                  placeholder="Enter phone number" 
                />
              </div>
              <div className="form-group">
                <label>Role</label>
                <select id="role" name="role" defaultValue={editingItem?.role || 'user'}>
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="form-group">
                <label>Status</label>
                <select id="status" name="status" defaultValue={editingItem?.status || 'active'}>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </>
          );
        case 'flight':
          return (
            <>
              <div className="form-group">
                <label>Flight Number *</label>
                <input type="text" id="flightNumber" name="flightNumber" defaultValue={editingItem?.flightNumber || ''} placeholder="e.g., AA123" required />
              </div>
              <div className="form-group">
                <label>Airline *</label>
                <input type="text" id="airline" name="airline" defaultValue={editingItem?.airline || ''} placeholder="Airline name" required />
              </div>
              <div className="form-group">
                <label>Airline Code *</label>
                <input type="text" id="airlineCode" name="airlineCode" defaultValue={editingItem?.airlineCode || ''} placeholder="e.g., AA" required />
              </div>
              <div className="form-group">
                <label>From *</label>
                <input type="text" id="from" name="from" defaultValue={editingItem?.from || ''} placeholder="Departure city" required />
              </div>
              <div className="form-group">
                <label>To *</label>
                <input type="text" id="to" name="to" defaultValue={editingItem?.to || ''} placeholder="Arrival city" required />
              </div>
              <div className="form-group">
                <label>Departure Date</label>
                <input type="datetime-local" id="departureTime" name="departureTime" defaultValue={editingItem?.departureTime || ''} />
              </div>
              <div className="form-group">
                <label>Arrival Date</label>
                <input type="datetime-local" id="arrivalTime" name="arrivalTime" defaultValue={editingItem?.arrivalTime || ''} />
              </div>
              <div className="form-group">
                <label>Price ($) *</label>
                <input type="number" id="price" name="price" defaultValue={editingItem?.price || ''} placeholder="Price" required />
              </div>
              <div className="form-group">
                <label>Seats *</label>
                <input type="number" id="seats" name="seats" defaultValue={editingItem?.seats || ''} placeholder="Available seats" required />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select id="status" name="status" defaultValue={editingItem?.status || 'scheduled'}>
                  <option value="scheduled">Scheduled</option>
                  <option value="delayed">Delayed</option>
                  <option value="cancelled">Cancelled</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </>
          );
        case 'booking':
          return (
            <>
              <div className="form-group">
                <label>User *</label>
                <input type="text" id="user" name="user" defaultValue={editingItem?.user || ''} placeholder="User name" required />
              </div>
              <div className="form-group">
                <label>Flight *</label>
                <input type="text" id="flight" name="flight" defaultValue={editingItem?.flight || ''} placeholder="Flight number" required />
              </div>
              <div className="form-group">
                <label>Date *</label>
                <input type="date" id="date" name="date" defaultValue={editingItem?.date || ''} required />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select id="status" name="status" defaultValue={editingItem?.status || 'pending'}>
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="cancelled">Cancelled</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <div className="form-group">
                <label>Amount ($) *</label>
                <input type="number" id="amount" name="amount" defaultValue={editingItem?.amount || ''} placeholder="Amount" required />
              </div>
              <div className="form-group">
                <label>Passengers *</label>
                <input type="number" id="passengers" name="passengers" defaultValue={editingItem?.passengers || '1'} placeholder="Number of passengers" required />
              </div>
            </>
          );
        default:
          return null;
      }
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const data = Object.fromEntries(formData.entries());

      // Convert numeric fields
      if (data.price) data.price = parseFloat(data.price);
      if (data.seats) data.seats = parseInt(data.seats);
      if (data.amount) data.amount = parseFloat(data.amount);
      if (data.passengers) data.passengers = parseInt(data.passengers);

      // Clean empty fields
      Object.keys(data).forEach(key => {
        if (data[key] === '') delete data[key];
      });

      if (editingItem) {
        await handleEdit(modalType, editingItem._id || editingItem.id, data);
      } else {
        await handleAdd(modalType, data);
      }
    };

    return (
      <div className="modal-overlay" onClick={() => { setShowModal(false); setEditingItem(null); }}>
        <div className="modal-content" onClick={e => e.stopPropagation()}>
          <h2>{editingItem ? 'Edit' : 'Add New'} {modalType.charAt(0).toUpperCase() + modalType.slice(1)}</h2>
          <form onSubmit={handleSubmit}>
            {renderForm()}
            <div className="modal-actions">
              <button type="button" className="btn btn-secondary" onClick={() => { setShowModal(false); setEditingItem(null); }}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Saving...' : (editingItem ? 'Update' : 'Add')}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  // ============ RENDER CONTENT ============
  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <>
            <div className="stats-grid">
              <div className="stat-card blue">
                <FaUsers className="stat-icon" />
                <div>
                  <h3>{stats.totalUsers}</h3>
                  <p>Total Users</p>
                  <small>{stats.activeUsers} active</small>
                </div>
              </div>
              <div className="stat-card green">
                <FaPlane className="stat-icon" />
                <div>
                  <h3>{stats.totalFlights}</h3>
                  <p>Total Flights</p>
                  <small>{flights.filter(f => f.status === 'scheduled').length} scheduled</small>
                </div>
              </div>
              <div className="stat-card purple">
                <FaTicketAlt className="stat-icon" />
                <div>
                  <h3>{stats.totalBookings}</h3>
                  <p>Total Bookings</p>
                  <small>{bookings.filter(b => b.status === 'confirmed').length} confirmed</small>
                </div>
              </div>
              <div className="stat-card orange">
                <FaDollarSign className="stat-icon" />
                <div>
                  <h3>${stats.totalRevenue}</h3>
                  <p>Total Revenue</p>
                </div>
              </div>
              <div className="stat-card pink">
                <FaEnvelope className="stat-icon" />
                <div>
                  <h3>{stats.totalSubscribers}</h3>
                  <p>Subscribers</p>
                </div>
              </div>
            </div>
            <div className="recent-section">
              <h3>Recent Bookings</h3>
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th>User</th>
                      <th>Flight</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.slice(0, 5).map(b => (
                      <tr key={b._id || b.id}>
                        <td>{b.user}</td>
                        <td>{b.flight}</td>
                        <td>{b.date}</td>
                        <td><span className={`badge badge-${b.status}`}>{b.status}</span></td>
                        <td>${b.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );

      case 'users': {
        const filteredUsers = getFilteredData(users, ['name', 'email', 'role']);
        return (
          <>
            <div className="table-toolbar">
              <h3>Manage Users</h3>
              <div className="toolbar-actions">
                <div className="search-box">
                  <FaSearch />
                  <input type="text" placeholder="Search users..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                </div>
                <button className="btn btn-primary" onClick={() => openAddModal('user')}>
                  <FaPlus /> Add User
                </button>
              </div>
            </div>
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map(u => (
                    <tr key={u._id || u.id}>
                      <td><strong>{u.name}</strong></td>
                      <td>{u.email}</td>
                      <td>{u.phone || '-'}</td>
                      <td><span className={`badge badge-${u.role}`}>{u.role}</span></td>
                      <td><span className={`badge badge-${u.status}`}>{u.status}</span></td>
                      <td>
                        <button className="action-btn edit" onClick={() => openEditModal('user', u)}>
                          <FaEdit />
                        </button>
                        <button className="action-btn delete" onClick={() => handleDelete('user', u._id || u.id)}>
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        );
      }

      case 'flights': {
        const filteredFlights = getFilteredData(flights, ['flightNumber', 'airline', 'from', 'to', 'status']);
        return (
          <>
            <div className="table-toolbar">
              <h3>Manage Flights</h3>
              <div className="toolbar-actions">
                <div className="search-box">
                  <FaSearch />
                  <input type="text" placeholder="Search flights..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                </div>
                <button className="btn btn-primary" onClick={() => openAddModal('flight')}>
                  <FaPlus /> Add Flight
                </button>
              </div>
            </div>
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>Flight #</th>
                    <th>Airline</th>
                    <th>Route</th>
                    <th>Price</th>
                    <th>Seats</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredFlights.map(f => (
                    <tr key={f._id || f.id}>
                      <td><strong>{f.flightNumber}</strong></td>
                      <td>{f.airline}</td>
                      <td>{f.from} → {f.to}</td>
                      <td>${f.price}</td>
                      <td>{f.seats}</td>
                      <td><span className={`badge badge-${f.status}`}>{f.status}</span></td>
                      <td>
                        <button className="action-btn edit" onClick={() => openEditModal('flight', f)}>
                          <FaEdit />
                        </button>
                        <button className="action-btn delete" onClick={() => handleDelete('flight', f._id || f.id)}>
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        );
      }

      case 'bookings': {
        const filteredBookings = getFilteredData(bookings, ['user', 'flight', 'status']);
        return (
          <>
            <div className="table-toolbar">
              <h3>Manage Bookings</h3>
              <div className="toolbar-actions">
                <div className="search-box">
                  <FaSearch />
                  <input type="text" placeholder="Search bookings..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                </div>
                <button className="btn btn-primary" onClick={() => openAddModal('booking')}>
                  <FaPlus /> Add Booking
                </button>
              </div>
            </div>
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Flight</th>
                    <th>Date</th>
                    <th>Passengers</th>
                    <th>Status</th>
                    <th>Amount</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map(b => (
                    <tr key={b._id || b.id}>
                      <td>{b.user}</td>
                      <td>{b.flight}</td>
                      <td>{b.date}</td>
                      <td>{b.passengers || 1}</td>
                      <td><span className={`badge badge-${b.status}`}>{b.status}</span></td>
                      <td>${b.amount}</td>
                      <td>
                        <button className="action-btn edit" onClick={() => openEditModal('booking', b)}>
                          <FaEdit />
                        </button>
                        <button className="action-btn delete" onClick={() => handleDelete('booking', b._id || b.id)}>
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        );
      }

      default:
        return null;
    }
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Welcome back, {user?.name || 'Admin'}!</p>
      </div>

      <div className="admin-tabs">
        {['overview', 'users', 'flights', 'bookings'].map(tab => (
          <button key={tab} className={activeTab === tab ? 'active' : ''} onClick={() => setActiveTab(tab)}>
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      <div className="admin-content">
        {renderContent()}
      </div>

      {showModal && renderModal()}
    </div>
  );
};

export default AdminDashboard;