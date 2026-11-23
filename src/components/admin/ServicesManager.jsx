import { useState, useEffect } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  Eye,
  EyeOff,
  Sparkles,
  Upload,
  X,
  AlertCircle,
  Image as ImageIcon
} from 'lucide-react';
import { apiClient } from '../../services/apiClient';

export default function ServicesManager({ onRefresh }) {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [notification, setNotification] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    arabicTitle: '',
    icon: '✨',
    description: '',
    price: 'Custom Package',
    image: '',
    published: true,
    order: 1
  });

  async function loadServices() {
    setLoading(true);
    try {
      const data = await apiClient.getServices(true);
      setServices(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadServices();
  }, []);

  function notify(msg, type = 'success') {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  }

  function openCreateModal() {
    setEditingService(null);
    setFormData({
      title: '',
      arabicTitle: '',
      icon: '✨',
      description: '',
      price: 'Custom Styling',
      image: '',
      published: true,
      order: services.length + 1
    });
    setShowModal(true);
  }

  function openEditModal(srv) {
    setEditingService(srv);
    setFormData({
      title: srv.title || '',
      arabicTitle: srv.arabicTitle || '',
      icon: srv.icon || '✨',
      description: srv.description || '',
      price: srv.price || 'Custom Styling',
      image: srv.image || '',
      published: srv.published !== false,
      order: srv.order || 1
    });
    setShowModal(true);
  }

  async function handleFileUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await apiClient.uploadImage(file);
      setFormData(prev => ({ ...prev, image: res.url }));
      notify('Image uploaded successfully!');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (editingService) {
        await apiClient.saveService({ ...formData, id: editingService.id });
        notify('Service updated successfully!');
      } else {
        await apiClient.saveService(formData);
        notify('New service created successfully!');
      }
      setShowModal(false);
      loadServices();
      if (onRefresh) onRefresh();
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  async function handleDelete(id) {
    try {
      await apiClient.deleteService(id);
      setDeleteConfirmId(null);
      notify('Service removed from catalog.');
      loadServices();
      if (onRefresh) onRefresh();
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  async function togglePublish(srv) {
    try {
      await apiClient.saveService({ ...srv, published: !srv.published });
      notify(`Service ${srv.published ? 'unpublished' : 'published'}!`);
      loadServices();
      if (onRefresh) onRefresh();
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  return (
    <div className="admin-panel services-manager-root">
      {/* Toast Notification */}
      {notification && (
        <div className={`admin-toast ${notification.type}`}>
          {notification.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
          <span>{notification.msg}</span>
        </div>
      )}

      {/* Panel Header */}
      <div className="panel-header">
        <div>
          <h3>Services & Design Offerings</h3>
          <p>Manage the signature styling packages shown on the public website</p>
        </div>
        <button className="button button-primary" onClick={openCreateModal}>
          <Plus size={16} />
          <span>Add New Service</span>
        </button>
      </div>

      {/* Services Grid / Table */}
      {loading ? (
        <div className="admin-loading-state">
          <span className="spinner" />
          <p>Loading Loren Event services...</p>
        </div>
      ) : services.length === 0 ? (
        <div className="admin-empty-state">
          <Sparkles size={36} />
          <h4>No services configured</h4>
          <p>Add your first bespoke event styling service to display on the storefront.</p>
          <button className="button button-primary" onClick={openCreateModal}>
            <Plus size={15} /> Add Service
          </button>
        </div>
      ) : (
        <div className="services-admin-grid">
          {services.map(srv => (
            <div key={srv.id} className={`service-admin-card ${!srv.published ? 'unpublished' : ''}`}>
              <div className="service-card-top">
                <div className="service-icon-badge">{srv.icon || '✨'}</div>
                <div className="service-status-pill">
                  <span className={`status-dot ${srv.published ? 'active' : 'inactive'}`} />
                  <span>{srv.published ? 'Published' : 'Hidden'}</span>
                </div>
              </div>

              {srv.image && (
                <div className="service-thumb-wrap">
                  <img src={srv.image} alt={srv.title} />
                </div>
              )}

              <div className="service-card-body">
                <h4>{srv.title}</h4>
                {srv.arabicTitle && <p className="arabic-sub">{srv.arabicTitle}</p>}
                <p className="service-desc">{srv.description}</p>
                <div className="service-price-tag">
                  <span>Price / Package:</span>
                  <strong>{srv.price || 'Custom Styling'}</strong>
                </div>
              </div>

              <div className="service-card-actions">
                <button
                  className="icon-action-btn"
                  onClick={() => togglePublish(srv)}
                  title={srv.published ? 'Hide from public site' : 'Publish to website'}
                >
                  {srv.published ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
                <button
                  className="icon-action-btn edit"
                  onClick={() => openEditModal(srv)}
                  title="Edit service details"
                >
                  <Edit2 size={16} />
                </button>
                <button
                  className="icon-action-btn delete"
                  onClick={() => setDeleteConfirmId(srv.id)}
                  title="Delete service"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      {showModal && (
        <div className="modal-backdrop" role="presentation" onMouseDown={e => e.target === e.currentTarget && setShowModal(false)}>
          <div className="booking-modal admin-form-modal" role="dialog" aria-modal="true">
            <button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button>
            <p className="eyebrow">SERVICES CATALOG · إدارة الخدمات</p>
            <h2>{editingService ? 'Edit Signature Service' : 'Add New Service Offering'}</h2>

            <form onSubmit={handleSubmit} className="booking-form admin-modal-form">
              <div className="form-row-2">
                <label>
                  Service Title (English)
                  <input
                    required
                    value={formData.title}
                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Royal Wedding Canopy Setup"
                  />
                </label>
                <label>
                  Arabic Subtitle (العنوان بالعربي)
                  <input
                    value={formData.arabicTitle}
                    onChange={e => setFormData({ ...formData, arabicTitle: e.target.value })}
                    placeholder="e.g. كوشات أعراس ومسارح خاصة"
                  />
                </label>
              </div>

              <div className="form-row-2">
                <label>
                  Symbol / Icon
                  <select
                    value={formData.icon}
                    onChange={e => setFormData({ ...formData, icon: e.target.value })}
                  >
                    <option value="✨">✨ Romantic Sparkles</option>
                    <option value="🦋">🦋 Signature Butterfly</option>
                    <option value="✳">✳ Bespoke Star</option>
                    <option value="💍">💍 Ring / Engagement</option>
                    <option value="🌸">🌸 Florals & Roses</option>
                    <option value="🕯️">🕯️ Candlelight Ambiance</option>
                  </select>
                </label>
                <label>
                  Pricing Label
                  <input
                    value={formData.price}
                    onChange={e => setFormData({ ...formData, price: e.target.value })}
                    placeholder="e.g. Bespoke Package / From $800"
                  />
                </label>
              </div>

              <label>
                Service Description
                <textarea
                  rows={3}
                  required
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Detail what is included in this styling offering..."
                />
              </label>

              {/* Image Input + Upload */}
              <div className="image-input-section">
                <label>Service Image URL</label>
                <div className="image-url-upload-row">
                  <input
                    type="url"
                    value={formData.image}
                    onChange={e => setFormData({ ...formData, image: e.target.value })}
                    placeholder="https://images.unsplash.com/... or upload"
                  />
                  <label className="upload-btn-label">
                    <Upload size={14} />
                    <span>{uploading ? 'Uploading...' : 'Upload'}</span>
                    <input type="file" accept="image/*" onChange={handleFileUpload} disabled={uploading} style={{ display: 'none' }} />
                  </label>
                </div>
                {formData.image && (
                  <div className="modal-image-preview">
                    <img src={formData.image} alt="Preview" />
                  </div>
                )}
              </div>

              <div className="publish-toggle-row">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.published}
                    onChange={e => setFormData({ ...formData, published: e.target.checked })}
                  />
                  <span>Publish publicly on website storefront</span>
                </label>
              </div>

              <button type="submit" className="button button-primary button-full">
                {editingService ? 'Save Changes' : 'Create Service'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setDeleteConfirmId(null)}>
          <div className="booking-modal confirm-delete-modal" role="dialog">
            <AlertCircle size={44} className="delete-icon" />
            <h2>Remove Service?</h2>
            <p>This service will be deleted from the catalog and removed from the public website.</p>
            <div className="confirm-modal-actions">
              <button className="button button-danger" onClick={() => handleDelete(deleteConfirmId)}>
                Yes, Delete Service
              </button>
              <button className="button button-secondary" onClick={() => setDeleteConfirmId(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
