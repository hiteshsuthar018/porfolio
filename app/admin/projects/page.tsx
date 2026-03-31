'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl?: string | null;
  techStack: string[];
  githubUrl?: string | null;
  liveUrl?: string | null;
  featured: boolean;
}

const empty: Omit<Project, 'id'> = {
  title: '', description: '', imageUrl: '', techStack: [], githubUrl: '', liveUrl: '', featured: false,
};

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [form, setForm] = useState<Omit<Project, 'id'>>(empty);
  const [techInput, setTechInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploadingImg, setUploadingImg] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const load = async () => {
    const res = await fetch('/api/projects');
    const data = await res.json();
    setProjects(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => {
    setEditing(null);
    setForm(empty);
    setTechInput('');
    setModalOpen(true);
  };

  const openEdit = (p: Project) => {
    setEditing(p);
    setForm({ title: p.title, description: p.description, imageUrl: p.imageUrl ?? '', techStack: p.techStack, githubUrl: p.githubUrl ?? '', liveUrl: p.liveUrl ?? '', featured: p.featured });
    setTechInput(p.techStack.join(', '));
    setModalOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImg(true);
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/upload', { method: 'POST', body: fd });
    const data = await res.json();
    if (data.url) setForm((f) => ({ ...f, imageUrl: data.url }));
    setUploadingImg(false);
  };

  const handleSave = async () => {
    setSaving(true);
    const payload = { ...form, techStack: techInput.split(',').map((t) => t.trim()).filter(Boolean) };
    const url = editing ? `/api/projects/${editing.id}` : '/api/projects';
    const method = editing ? 'PUT' : 'POST';
    await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    await load();
    setSaving(false);
    setModalOpen(false);
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/projects/${id}`, { method: 'DELETE' });
    setDeleteId(null);
    await load();
  };

  return (
    <div className="max-w-5xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-[#f0f0ff] mb-2">Projects</h1>
          <p className="text-[#8888aa]">Manage your portfolio projects</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          onClick={openCreate}
          className="btn-primary font-semibold flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Project
        </motion.button>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1,2,3].map(i => <div key={i} className="h-24 rounded-2xl skeleton" />)}
        </div>
      ) : (
        <div className="space-y-4">
          {projects.map((p) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start justify-between gap-4 p-5 rounded-2xl bg-[#0d0d18] border border-[#1a1a2e] hover:border-[rgba(0,229,255,0.15)] transition-colors"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-[#f0f0ff] truncate">{p.title}</h3>
                  {p.featured && <span className="text-xs px-2 py-0.5 rounded-full bg-[rgba(0,229,255,0.08)] text-[#00e5ff] border border-[rgba(0,229,255,0.2)]">Featured</span>}
                </div>
                <p className="text-[#8888aa] text-sm line-clamp-2 mb-2">{p.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.techStack.slice(0, 5).map(t => (
                    <span key={t} className="text-xs px-2 py-0.5 bg-[#1a1a2e] text-[#8888aa] rounded font-mono">{t}</span>
                  ))}
                  {p.techStack.length > 5 && <span className="text-xs text-[#44445a]">+{p.techStack.length - 5}</span>}
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button onClick={() => openEdit(p)} className="p-2 rounded-lg text-[#8888aa] hover:text-[#00e5ff] hover:bg-[rgba(0,229,255,0.08)] transition-all">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </button>
                <button onClick={() => setDeleteId(p.id)} className="p-2 rounded-lg text-[#8888aa] hover:text-red-400 hover:bg-red-500/10 transition-all">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Create/Edit Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setModalOpen(false)}
          >
            <motion.div initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }}
              className="w-full max-w-2xl bg-[#0d0d18] border border-[#1a1a2e] rounded-2xl p-8 overflow-y-auto max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="font-display text-2xl font-bold text-[#f0f0ff] mb-6">
                {editing ? 'Edit Project' : 'New Project'}
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-[#8888aa] text-sm mb-2">Title *</label>
                  <input className="admin-input" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="Project name" />
                </div>
                <div>
                  <label className="block text-[#8888aa] text-sm mb-2">Description *</label>
                  <textarea className="admin-input resize-none" rows={4} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="What does this project do?" />
                </div>
                <div>
                  <label className="block text-[#8888aa] text-sm mb-2">Project Image</label>
                  <div className="flex gap-3 items-center">
                    <input className="admin-input flex-1" value={form.imageUrl ?? ''} onChange={e => setForm(f => ({ ...f, imageUrl: e.target.value }))} placeholder="Image URL or upload below" />
                    <label className="btn-outline text-sm cursor-pointer whitespace-nowrap flex items-center gap-2">
                      {uploadingImg ? <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" /> : '📁'}
                      Upload
                      <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                    </label>
                  </div>
                  {form.imageUrl && <img src={form.imageUrl} className="mt-2 h-20 rounded-lg object-cover border border-[#1a1a2e]" alt="preview" />}
                </div>
                <div>
                  <label className="block text-[#8888aa] text-sm mb-2">Tech Stack (comma-separated)</label>
                  <input className="admin-input" value={techInput} onChange={e => setTechInput(e.target.value)} placeholder="React, Node.js, PostgreSQL" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#8888aa] text-sm mb-2">GitHub URL</label>
                    <input className="admin-input" value={form.githubUrl ?? ''} onChange={e => setForm(f => ({ ...f, githubUrl: e.target.value }))} placeholder="https://github.com/..." />
                  </div>
                  <div>
                    <label className="block text-[#8888aa] text-sm mb-2">Live URL</label>
                    <input className="admin-input" value={form.liveUrl ?? ''} onChange={e => setForm(f => ({ ...f, liveUrl: e.target.value }))} placeholder="https://..." />
                  </div>
                </div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" checked={form.featured} onChange={e => setForm(f => ({ ...f, featured: e.target.checked }))} className="w-4 h-4 accent-[#00e5ff]" />
                  <span className="text-[#8888aa] text-sm">Mark as Featured</span>
                </label>
              </div>
              <div className="flex gap-3 mt-8">
                <button onClick={() => setModalOpen(false)} className="btn-outline flex-1">Cancel</button>
                <motion.button onClick={handleSave} disabled={saving} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="btn-primary flex-1 flex items-center justify-center gap-2">
                  {saving ? <><span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />Saving...</> : (editing ? 'Update' : 'Create')}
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
              <div className="text-4xl mb-4">🗑️</div>
              <h3 className="font-display text-xl font-bold text-[#f0f0ff] mb-2">Delete Project?</h3>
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
