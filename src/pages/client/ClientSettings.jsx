// pages/client/ClientSettings.jsx
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { updateProfile, updateNotifications } from '../../features/client/clientSlice';
import ClientLayout from '../../components/layout/ClientLayout';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import toast from 'react-hot-toast';

export default function ClientSettings() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { notifications, isLoading } = useSelector((state) => state.client);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    city: '',
  });
  const [notifSettings, setNotifSettings] = useState({
    requests: true,
    messages: true,
    offers: false,
  });

  useEffect(() => {
    if (user) {
      setFormData({
        first_name: user.first_name || '',
        last_name: user.last_name || '',
        email: user.email || '',
        phone: user.phone || '',
        city: user.city || '',
      });
    }
    if (notifications) {
      setNotifSettings(notifications);
    }
  }, [user, notifications]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(updateProfile(formData)).unwrap();
      toast.success('تم تحديث المعلومات الشخصية بنجاح');
    } catch (err) {
      toast.error(err.message || 'حدث خطأ');
    }
  };

  const toggleNotif = async (key) => {
    const newSettings = { ...notifSettings, [key]: !notifSettings[key] };
    setNotifSettings(newSettings);
    try {
      await dispatch(updateNotifications(newSettings)).unwrap();
      toast.success('تم تحديث إعدادات الإشعارات');
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (isLoading) return <LoadingSpinner />;

  return (
    <ClientLayout title="الإعدادات">
      <div className="settings-grid">
        {/* Profile Form */}
        <div className="card">
          <div className="card-title">المعلومات الشخصية</div>
          <form onSubmit={handleProfileSubmit}>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 20}}>
              <div>
                <label className="field-label">الاسم الأول</label>
                <input 
                  className="field-input" 
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleInputChange}
                />
              </div>
              <div>
                <label className="field-label">الاسم الأخير</label>
                <input 
                  className="field-input" 
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleInputChange}
                />
              </div>
              <div>
                <label className="field-label">رقم الهاتف</label>
                <input 
                  className="field-input" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                />
              </div>
              <div>
                <label className="field-label">المدينة</label>
                <input 
                  className="field-input" 
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                />
              </div>
              <div style={{gridColumn: 'span 2'}}>
                <label className="field-label">البريد الإلكتروني</label>
                <input 
                  className="field-input" 
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            <button className="btn btn--navy" type="submit">
              حفظ التغييرات
            </button>
          </form>
        </div>

        {/* Right Column */}
        <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
          {/* Notifications */}
          <div className="card">
            <div className="card-title">🔔 الإشعارات</div>
            <div className="settings-row">
              <div className="settings-row__label">طلبات جديدة</div>
              <button 
                className={`toggle-wrap${notifSettings.requests ? ' on' : ''}`}
                onClick={() => toggleNotif('requests')}
              />
            </div>
            <div className="settings-row">
              <div className="settings-row__label">الرسائل</div>
              <button 
                className={`toggle-wrap${notifSettings.messages ? ' on' : ''}`}
                onClick={() => toggleNotif('messages')}
              />
            </div>
            <div className="settings-row">
              <div className="settings-row__label">عروض جديدة</div>
              <button 
                className={`toggle-wrap${notifSettings.offers ? ' on' : ''}`}
                onClick={() => toggleNotif('offers')}
              />
            </div>
          </div>

          {/* Links */}
          <div className="card">
            <Link to="/client/change-password" className="settings-row" style={{textDecoration: 'none'}}>
              <div className="settings-row__label">🔒 تغيير كلمة المرور</div>
              <span style={{color: 'var(--text3)', fontSize: 18}}>←</span>
            </Link>
            <div className="settings-row">
              <div className="settings-row__label">💳 طرق الدفع</div>
              <span style={{color: 'var(--text3)', fontSize: 18}}>←</span>
            </div>
            <div className="settings-row">
              <div className="settings-row__label" style={{color: 'var(--error)'}}>🗑️ حذف الحساب</div>
              <span style={{color: 'var(--error)', fontSize: 18}}>←</span>
            </div>
          </div>
        </div>
      </div>
    </ClientLayout>
  );
}