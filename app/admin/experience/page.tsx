'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Experience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate?: string | null;
  current: boolean;
  location?: string | null;
  description: string[];
}

const empty = { company: '', role: '', startDate: '', endDate: '', current: false, location: '', description: [] };

export default function AdminExperiencePage() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Experience | null>(null);
  const [form, setForm] = useState<any>(empty);
  const [descInput, setDescInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const load = async () => {
    const res = await fetch('/api/experiences');
    setExperiences(await res.json());
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => {
    setEditing(null);
    setForm(empty);
    setDescInput('');
    setModalOpen(true);
  };

  const openEdit = (e: Experience) => {
    setEditing(e);
    setForm({ company: e.company, role: e.role, startDate: e.startDate, endDate: e.endDate ?? '', current: e.current, location: e.location ?? '' });
    setDescInput(e.description.join('\n'));
    setModalOpen(true);
  };

  const handleSave = async () => {
    setSaving(true);
    const payload = { ...form, description: descInput.split('\n').map(d => d.trim()).filter(Boolean) };
    const url = editing ? `/api/experiences/${editing.id}` : '/api/experiences';
    const method = editing ? 'PUT' : 'POST';
    await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    await load();
    setSaving(false);
    setModalOpen(false);
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/experiences/${id}`, { method: 'DELETE' });
    setDeleteId(null);
    await load();
  };

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-[#f0f0ff] mb-2">Experience</h1>
          <p className="text-[#8888aa]">Manage your work history & internships</p>
        </div>
        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={openCreate} className="btn-primary font-semibold flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Experience
        </motion.button>
      </div>

      {loading ? (
        <div className="space-y-4">{[1,2,3].map(i => <div key={i} className="h-28 rounded-2xl skeleton" />)}</div>
      ) : (
        <div className="space-y-4">
          {experiences.map((exp) => (
            <motion.div key={exp.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="flex items-start justify-between gap-4 p-5 rounded-2xl bg-[#0d0d18] border border-[#1a1a2e] hover:border-[rgba(0,229,255,0.15)] transition-colors"
            >
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="font-semibold text-[#f0f0ff]">{exp.role}</h3>
                  <span className="text-[#00e5ff]">@ {exp.company}</span>
                  {exp.current && <span className="text-xs px-2 py-0.5 rounded-full bg-[rgba(0,229,255,0.08)] text-[#00e5ff] border border-[rgba(0,229,255,0.2)]">Current</span>}
                </div>
                <div className="text-[#8888aa] text-sm mb-2 font-mono">
                  {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                  {exp.location && ` · ${exp.location}`}
                </div>
                <ul className="space-y-1">
                  {exp.description.slice(0, 2).map((d, i) => (
                    <li key={i} className="text-[#44445a] text-sm flex gap-2">
                      <span className="text-[#00e5ff]/40 mt-1">•</span>{d}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => openEdit(exp)} className="p-2 rounded-lg text-[#8888aa] hover:text-[#00e5ff] hover:bg-[rgba(0,229,255,0.08)] transition-all">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </button>
                <button onClick={() => setDeleteId(exp.id)} className="p-2 rounded-lg text-[#8888aa] hover:text-red-400 hover:bg-red-500/10 transition-all">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setModalOpen(false)}
          >
            <motion.div initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }}
              className="w-full max-w-xl bg-[#0d0d18] border border-[#1a1a2e] rounded-2xl p-8 overflow-y-auto max-h-[90vh]"
              onClick={e => e.stopPropagation()}
            >
              <h2 className="font-display text-2xl font-bold text-[#f0f0ff] mb-6">{editing ? 'Edit Experience' : 'Add Experience'}</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#8888aa] text-sm mb-2">Company *</label>
                    <input className="admin-input" value={form.company} onChange={e => setForm((f: any) => ({ ...f, company: e.target.value }))} placeholder="Company name" />
                  </div>
                  <div>
                    <label className="block text-[#8888aa] text-sm mb-2">Role *</label>
                    <input className="admin-input" value={form.role} onChange={e => setForm((f: any) => ({ ...f, role: e.target.value }))} placeholder="Job title" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#8888aa] text-sm mb-2">Start Date *</label>
                    <input className="admin-input" value={form.startDate} onChange={e => setForm((f: any) => ({ ...f, startDate: e.target.value }))} placeholder="May 2024" />
                  </div>
                  <div>
                    <label className="block text-[#8888aa] text-sm mb-2">End Date</label>
                    <input className="admin-input" value={form.endDate} onChange={e => setForm((f: any) => ({ ...f, endDate: e.target.value }))} placeholder="Sep 2025" disabled={form.current} />
                  </div>
                </div>
                <div>
                  <label className="block text-[#8888aa] text-sm mb-2">Location</label>
                  <input className="admin-input" value={form.location} onChange={e => setForm((f: any) => ({ ...f, location: e.target.value }))} placeholder="City, State" />
                </div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" checked={form.current} onChange={e => setForm((f: any) => ({ ...f, current: e.target.checked }))} className="w-4 h-4 accent-[#00e5ff]" />
                  <span className="text-[#8888aa] text-sm">Currently working here</span>
                </label>
                <div>
                  <label className="block text-[#8888aa] text-sm mb-2">Description (one point per line)</label>
                  <textarea className="admin-input resize-none" rows={5} value={descInput} onChange={e => setDescInput(e.target.value)} placeholder={"Built RESTful APIs using Node.js\nImproved app performance by 40%"} />
                </div>
              </div>
              <div className="flex gap-3 mt-8">
                <button onClick={() => setModalOpen(false)} className="btn-outline flex-1">Cancel</button>
                <motion.button onClick={handleSave} disabled={saving} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="btn-primary flex-1 flex items-center justify-center gap-2">
                  {saving ? <><span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />Saving...</> : (editing ? 'Update' : 'Add')}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirm */}
      <AnimatePresence>
        {deleteId && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          >
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              className="bg-[#0d0d18] border border-[#1a1a2e] rounded-2xl p-8 max-w-sm w-full text-center"
            >
              <div className="text-4xl mb-4">⚠️</div>
              <h3 className="font-display text-xl font-bold text-[#f0f0ff] mb-2">Delete Experience?</h3>
              <p className="text-[#8888aa] text-sm mb-6">This action cannot be undone.</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteId(null)} className="btn-outline flex-1">Cancel</button>
                <button onClick={() => handleDelete(deleteId)} className="flex-1 bg-red-500/20 border border-red-500/30 text-red-400 hover:bg-red-500/30 transition-colors rounded-lg py-3 font-semibold">Delete</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
