import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { useTimetable } from '../../context/TimetableContext';
import { Bell, Plus, Pencil, Trash2, X, Save, Calendar, Sparkles, AlertCircle } from 'lucide-react';

const EMPTY = { title: '', description: '', date: new Date().toISOString().split('T')[0] };

const NotificationForm = ({ initial, onSave, onCancel }) => {
  const [form, setForm] = useState(initial);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.description || !form.date) {
      toast.error('Please fill all required fields');
      return;
    }
    onSave(form);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 shadow-md border border-indigo-100 mb-8 animate-in fade-in-50 duration-200">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
        <h3 className="font-heading text-lg font-bold text-slate-800 flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Bell size={16} />
          </div>
          {initial.id ? 'Edit Announcement' : 'Create New Announcement'}
        </h3>
        <button
          type="button"
          onClick={onCancel}
          className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
        >
          <X size={16} />
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
            Announcement Title <span className="text-rose-500">*</span>
          </label>
          <input
            value={form.title}
            onChange={e => set('title', e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 focus:bg-white rounded-xl px-4 py-2.5 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            placeholder="e.g. Mid-Term Examination Schedule Spring 2026"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
            Announcement Details <span className="text-rose-500">*</span>
          </label>
          <textarea
            value={form.description}
            onChange={e => set('description', e.target.value)}
            rows={4}
            className="w-full bg-slate-50 border border-slate-200 focus:bg-white rounded-xl px-4 py-2.5 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none"
            placeholder="Provide complete details, dates, or department instructions..."
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
            <Calendar size={13} className="text-indigo-500" />
            Announcement Date <span className="text-rose-500">*</span>
          </label>
          <input
            type="date"
            value={form.date}
            onChange={e => set('date', e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 focus:bg-white rounded-xl px-4 py-2.5 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 pt-5 mt-5 border-t border-slate-100">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 border border-slate-200 text-slate-600 font-semibold py-2.5 rounded-xl text-xs sm:text-sm hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
        >
          <X size={15} /> Cancel
        </button>
        <button
          type="submit"
          className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-xl text-xs sm:text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
        >
          <Save size={15} /> Save Announcement
        </button>
      </div>
    </form>
  );
};

const AdminNotifications = () => {
  const { notifications, addNotification, updateNotification, deleteNotification } = useTimetable();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const handleAdd = async (data) => {
    try {
      await addNotification({ ...data, id: Date.now().toString(), createdAt: new Date().toISOString() });
      toast.success('Notification published successfully!');
      setShowForm(false);
    } catch (error) {
      toast.error('Failed to add notification');
    }
  };

  const handleEdit = async (data) => {
    try {
      await updateNotification(data.id, data);
      toast.success('Notification updated!');
      setEditing(null);
    } catch (error) {
      toast.error('Failed to update notification');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this notification?')) {
      try {
        await deleteNotification(id);
        toast.success('Notification removed');
      } catch (error) {
        toast.error('Failed to delete notification');
      }
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-bold uppercase tracking-wider mb-1.5">
            <Sparkles size={12} />
            Campus Broadcast
          </div>
          <h1 className="font-heading text-2xl font-bold text-slate-900">Notifications Manager</h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">Publish & manage official announcements for University of Okara students</p>
        </div>

        <button
          onClick={() => { setShowForm(true); setEditing(null); }}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2.5 rounded-xl text-xs sm:text-sm shadow-sm transition-all shrink-0 self-start sm:self-auto"
        >
          <Plus size={16} />
          Create Announcement
        </button>
      </div>

      {showForm && !editing && (
        <NotificationForm
          initial={{ ...EMPTY }}
          onSave={handleAdd}
          onCancel={() => setShowForm(false)}
        />
      )}

      {editing && (
        <NotificationForm
          initial={editing}
          onSave={handleEdit}
          onCancel={() => setEditing(null)}
        />
      )}

      {notifications.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-xs my-6">
          <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-slate-400">
            <Bell size={28} />
          </div>
          <h3 className="font-heading text-base font-bold text-slate-800 mb-1">No Announcements Created</h3>
          <p className="text-slate-500 text-xs max-w-sm mx-auto">Click "Create Announcement" above to broadcast a notice to all students and faculty.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {notifications.map(n => (
            <div
              key={n.id}
              className="bg-white rounded-2xl p-5 shadow-xs border border-slate-200/80 hover:shadow-md transition-all duration-200 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider border border-indigo-100">
                    Notice
                  </span>
                  <span className="flex items-center gap-1 text-slate-400 text-xs font-medium">
                    <Calendar size={12} />
                    {n.date}
                  </span>
                </div>
                <h3 className="font-semibold text-slate-900 text-sm sm:text-base leading-snug">{n.title}</h3>
                <p className="text-slate-600 text-xs sm:text-sm mt-1.5 leading-relaxed whitespace-pre-line">{n.description}</p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-start pt-2 sm:pt-0 border-t sm:border-0 border-slate-100 w-full sm:w-auto justify-end">
                <button
                  onClick={() => { setEditing(n); setShowForm(false); }}
                  className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors flex items-center gap-1 text-xs font-semibold"
                  title="Edit notice"
                >
                  <Pencil size={14} />
                  <span className="sm:hidden">Edit</span>
                </button>
                <button
                  onClick={() => handleDelete(n.id)}
                  className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors flex items-center gap-1 text-xs font-semibold"
                  title="Delete notice"
                >
                  <Trash2 size={14} />
                  <span className="sm:hidden">Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminNotifications;
