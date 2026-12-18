import React, { useState, useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const MembersManagement = ({ standalone = true, sidebarOpen = true }) => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [editForm, setEditForm] = useState({
    name: '',
    email: '',
    role: 'user',
    fitnessGoal: '',
    weight: '',
    height: ''
  });

  useEffect(() => {
    loadMembers();
  }, []);

  const loadMembers = () => {
    const data = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    setMembers(data);
    setLoading(false);
  };

  const saveMembers = (data) => {
    localStorage.setItem('registeredUsers', JSON.stringify(data));
    setMembers(data);
  };

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const handleEdit = (member) => {
    setSelectedMember(member);
    setEditForm({
      name: member.user?.name || '',
      email: member.user?.email || '',
      role: member.user?.role || 'user',
      fitnessGoal: member.fitnessGoal || '',
      weight: member.weight || '',
      height: member.height || ''
    });
    setShowEditModal(true);
  };

  const handleSaveEdit = () => {
    const data = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const updated = data.map(u => {
      if (u._id === selectedMember._id) {
        return {
          ...u,
          user: { ...u.user, name: editForm.name, email: editForm.email, role: editForm.role },
          fitnessGoal: editForm.fitnessGoal,
          weight: parseFloat(editForm.weight) || 0,
          height: parseFloat(editForm.height) || 0
        };
      }
      return u;
    });
    saveMembers(updated);
    setShowEditModal(false);
    setSelectedMember(null);
    toast.success('Member updated successfully!');
  };

  const handleDelete = (member) => {
    toast.info(
      <div>
        <p>Are you sure you want to delete {member.user?.name}?</p>
        <p style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.5rem' }}>This action cannot be undone.</p>
        <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
          <button
            onClick={() => { toast.dismiss(); confirmDelete(member); }}
            style={{ padding: '5px 15px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
          >
            Delete
          </button>
          <button
            onClick={() => toast.dismiss()}
            style={{ padding: '5px 15px', background: '#6b7280', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
          >
            Cancel
          </button>
        </div>
      </div>,
      { autoClose: false, closeButton: false }
    );
  };

  const confirmDelete = (member) => {
    const data = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const updated = data.filter(u => u._id !== member._id);
    saveMembers(updated);
    toast.success('Member deleted successfully!');
  };

  const filteredMembers = members.filter(member => 
    (member.user?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (member.user?.email || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ marginLeft: sidebarOpen ? '192px' : '0', transition: 'margin-left 0.3s ease' }}>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
      
      <header className="top-bar black-card">
        <div className="top-bar-left">
          <h2 className="text-white text-xl font-semibold">Members Management</h2>
        </div>
        <div className="top-bar-right">
          <button className="theme-toggle black-bg" onClick={toggleTheme}>
            <i className={`fas ${isDarkMode ? 'fa-sun' : 'fa-moon'}`}></i>
          </button>
          <div className="search-box black-bg">
            <i className="fas fa-search"></i>
            <input 
              type="text" 
              placeholder="Search by name or email..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </header>

      <div className="settings-content">
        <div className="stats-grid">
          <div className="stat-card black-card">
            <div className="stat-icon blue"><i className="fas fa-users"></i></div>
            <div className="stat-info">
              <span className="stat-label">Total Members</span>
              <span className="stat-value">{members.length}</span>
            </div>
          </div>
          <div className="stat-card black-card">
            <div className="stat-icon green"><i className="fas fa-user-check"></i></div>
            <div className="stat-info">
              <span className="stat-label">Active Today</span>
              <span className="stat-value">{members.filter(m => m.user?.lastActive === 'Today').length}</span>
            </div>
          </div>
          <div className="stat-card black-card">
            <div className="stat-icon purple"><i className="fas fa-dumbbell"></i></div>
            <div className="stat-info">
              <span className="stat-label">With Goals</span>
              <span className="stat-value">{members.filter(m => m.fitnessGoal).length}</span>
            </div>
          </div>
          <div className="stat-card black-card">
            <div className="stat-icon yellow"><i className="fas fa-chart-line"></i></div>
            <div className="stat-info">
              <span className="stat-label">New This Month</span>
              <span className="stat-value">
                {members.filter(m => {
                  const date = new Date(m.user?.createdAt);
                  const now = new Date();
                  return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
                }).length}
              </span>
            </div>
          </div>
        </div>

        <div className="table-container black-card">
          <div className="table-header">
            <h3>All Members</h3>
            <span className="text-gray-400 text-sm">{filteredMembers.length} members found</span>
          </div>
          
          {loading ? (
            <div className="loading-state">
              <i className="fas fa-circle-notch fa-spin text-3xl text-cyan-500 mb-4"></i>
              <p className="text-gray-400">Loading members...</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="members-table">
                <thead>
                  <tr>
                    <th>Member</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Goal</th>
                    <th>Weight</th>
                    <th>Joined</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMembers.map((member) => (
                    <tr key={member._id} className="table-row">
                      <td>
                        <div className="member-info">
                          <div className="member-avatar black-bg">
                            {(member.user?.name || 'U').charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="member-name">{member.user?.name || 'Unknown'}</p>
                          </div>
                        </div>
                      </td>
                      <td className="text-gray-300">{member.user?.email || 'N/A'}</td>
                      <td>
                        <span className={`role-badge ${member.user?.role === 'admin' ? 'role-admin' : 'role-user'}`}>
                          {member.user?.role || 'user'}
                        </span>
                      </td>
                      <td className="text-gray-300">{member.fitnessGoal || '-'}</td>
                      <td className="text-gray-300">{member.weight ? `${member.weight} kg` : '-'}</td>
                      <td className="text-gray-300">
                        {member.user?.createdAt ? new Date(member.user.createdAt).toLocaleDateString() : '-'}
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button className="action-btn edit" onClick={() => handleEdit(member)}>
                            <i className="fas fa-edit"></i>
                          </button>
                          <button className="action-btn delete" onClick={() => handleDelete(member)}>
                            <i className="fas fa-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {showEditModal && (
        <div className="modal-overlay" onClick={() => setShowEditModal(false)}>
          <div className="modal-content black-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Edit Member</h3>
              <button onClick={() => setShowEditModal(false)} className="modal-close"><i className="fas fa-times"></i></button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Name</label>
                <input type="text" value={editForm.name} onChange={(e) => setEditForm({...editForm, name: e.target.value})} className="form-input black-bg" />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" value={editForm.email} onChange={(e) => setEditForm({...editForm, email: e.target.value})} className="form-input black-bg" />
              </div>
              <div className="form-group">
                <label>Role</label>
                <select value={editForm.role} onChange={(e) => setEditForm({...editForm, role: e.target.value})} className="form-input black-bg">
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="form-group">
                <label>Fitness Goal</label>
                <input type="text" value={editForm.fitnessGoal} onChange={(e) => setEditForm({...editForm, fitnessGoal: e.target.value})} className="form-input black-bg" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Weight (kg)</label>
                  <input type="number" value={editForm.weight} onChange={(e) => setEditForm({...editForm, weight: e.target.value})} className="form-input black-bg" />
                </div>
                <div className="form-group">
                  <label>Height (cm)</label>
                  <input type="number" value={editForm.height} onChange={(e) => setEditForm({...editForm, height: e.target.value})} className="form-input black-bg" />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button onClick={() => setShowEditModal(false)} className="btn-cancel">Cancel</button>
              <button onClick={handleSaveEdit} className="btn-save">Save Changes</button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .black-card { background: #000000 !important; border: 1px solid #1f2937; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.5); }
        .black-bg { background: #000000 !important; border: 1px solid #1f2937; color: #f3f4f6; }
        .black-bg:focus { border-color: #3b82f6; outline: none; }
        .top-bar { display: flex; justify-content: space-between; align-items: center; padding: 1rem 2rem; background: #000000; border-bottom: 1px solid #1f2937; position: sticky; top: 0; z-index: 100; margin-bottom: 2rem; }
        .top-bar-left { display: flex; align-items: center; gap: 1.5rem; }
        .top-bar-right { display: flex; align-items: center; gap: 1rem; }
        .theme-toggle { background: #000000; border: 1px solid #1f2937; color: #fbbf24; width: 40px; height: 40px; border-radius: 0.75rem; cursor: pointer; display: flex; align-items: center; justify-center; transition: all 0.2s; }
        .theme-toggle:hover { border-color: #3b82f6; }
        .search-box { display: flex; align-items: center; background: #000000; border: 1px solid #1f2937; border-radius: 0.75rem; padding: 0.5rem 1rem; width: 300px; }
        .search-box i { color: #9ca3af; margin-right: 0.75rem; }
        .search-box input { background: none; border: none; color: #f3f4f6; width: 100%; outline: none; font-size: 0.875rem; }
        .search-box input::placeholder { color: #6b7280; }
        .settings-content { padding: 0 2rem 2rem; }
        .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; margin-bottom: 2rem; }
        .stat-card { border-radius: 1rem; padding: 1.5rem; display: flex; align-items: center; gap: 1rem; transition: all 0.3s ease; }
        .stat-card:hover { border-color: #3b82f6; }
        .stat-icon { width: 50px; height: 50px; border-radius: 1rem; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; }
        .stat-icon.blue { background: rgba(59, 130, 246, 0.2); color: #3b82f6; }
        .stat-icon.green { background: rgba(16, 185, 129, 0.2); color: #10b981; }
        .stat-icon.purple { background: rgba(139, 92, 246, 0.2); color: #8b5cf6; }
        .stat-icon.yellow { background: rgba(245, 158, 11, 0.2); color: #f59e0b; }
        .stat-info { display: flex; flex-direction: column; }
        .stat-label { font-size: 0.875rem; color: #9ca3af; }
        .stat-value { font-size: 1.5rem; font-weight: 600; }
        .table-container { border-radius: 1rem; padding: 1.5rem; }
        .table-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
        .table-header h3 { margin: 0; font-size: 1.125rem; font-weight: 500; }
        .table-responsive { overflow-x: auto; }
        .members-table { width: 100%; border-collapse: collapse; }
        .members-table th { text-align: left; padding: 1rem; font-size: 0.75rem; font-weight: 500; color: #9ca3af; border-bottom: 1px solid #1f2937; }
        .members-table td { padding: 1rem; border-bottom: 1px solid #1f2937; font-size: 0.875rem; }
        .table-row { background: #000000; transition: background 0.2s; }
        .table-row:hover { background: #0a0a0a; }
        .member-info { display: flex; align-items: center; gap: 0.75rem; }
        .member-avatar { width: 36px; height: 36px; border-radius: 0.5rem; background: #000000; border: 1px solid #1f2937; display: flex; align-items: center; justify-content: center; font-weight: 600; color: #3b82f6; }
        .member-name { margin: 0; font-weight: 500; }
        .role-badge { padding: 0.25rem 0.75rem; border-radius: 1rem; font-size: 0.75rem; font-weight: 500; }
        .role-admin { background: rgba(239, 68, 68, 0.2); color: #ef4444; }
        .role-user { background: rgba(59, 130, 246, 0.2); color: #3b82f6; }
        .loading-state { text-align: center; padding: 3rem; }
        .action-buttons { display: flex; gap: 0.5rem; }
        .action-btn { width: 32px; height: 32px; border-radius: 0.5rem; border: 1px solid #1f2937; background: #000000; cursor: pointer; display: flex; align-items: center; justify-center; transition: all 0.2s; }
        .action-btn.edit { color: #10b981; border-color: rgba(16, 185, 129, 0.3); }
        .action-btn.delete { color: #ef4444; border-color: rgba(239, 68, 68, 0.3); }
        .action-btn.edit:hover { border-color: #10b981; background: rgba(16, 185, 129, 0.1); }
        .action-btn.delete:hover { border-color: #ef4444; background: rgba(239, 68, 68, 0.1); }
        .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.8); display: flex; align-items: center; justify-content: center; z-index: 1000; }
        .modal-content { width: 90%; max-width: 500px; border-radius: 1rem; }
        .modal-header { display: flex; justify-content: space-between; align-items: center; padding: 1.5rem; border-bottom: 1px solid #1f2937; }
        .modal-header h3 { margin: 0; font-size: 1.25rem; }
        .modal-close { background: none; border: none; color: #9ca3af; cursor: pointer; font-size: 1.5rem; }
        .modal-close:hover { color: #f3f4f6; }
        .modal-body { padding: 1.5rem; }
        .modal-footer { display: flex; justify-content: flex-end; gap: 1rem; padding: 1.5rem; border-top: 1px solid #1f2937; }
        .form-group { margin-bottom: 1rem; }
        .form-group label { display: block; margin-bottom: 0.5rem; font-size: 0.875rem; color: #9ca3af; }
        .form-input { width: 100%; padding: 0.75rem; border-radius: 0.5rem; border: 1px solid #1f2937; background: #000000; color: #f3f4f6; }
        .form-input:focus { outline: none; border-color: #3b82f6; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .btn-cancel { padding: 0.75rem 1.5rem; border-radius: 0.5rem; border: 1px solid #1f2937; background: #000000; color: #f3f4f6; cursor: pointer; }
        .btn-cancel:hover { background: #1f2937; }
        .btn-save { padding: 0.75rem 1.5rem; border-radius: 0.5rem; border: none; background: #10b981; color: white; cursor: pointer; }
        .btn-save:hover { background: #059669; }
        .btn-delete { padding: 0.75rem 1.5rem; border-radius: 0.5rem; border: none; background: #ef4444; color: white; cursor: pointer; }
        .btn-delete:hover { background: #dc2626; }
      `}</style>
    </div>
  );
};

export default MembersManagement;
