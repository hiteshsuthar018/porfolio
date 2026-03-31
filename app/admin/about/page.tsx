'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface About {
  name: string;
  title: string;
  bio: string;
  email: string;
  phone?: string;
  location?: string;
  avatarUrl?: string;
  github?: string;
  linkedin?: string;
  twitter?: string;
}

export default function AdminAboutPage() {
  const [form, setForm] = useState<About>({
    name: '', title: '', bio: '', email: '', phone: '', location: '',
    avatarUrl: '', github: '', linkedin: '', twitter: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [uploadingImg, setUploadingImg] = useState(false);

  useEffect(() => {
    fetch('/api/about').then(r => r.json()).then(data => {
      if (data) setForm({ ...form, ...data });
      setLoading(false);
    });
  }, []);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImg(true);
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/upload', { method: 'POST', body: fd });
    const data = await res.json();
    if (data.url) setForm(f => ({ ...f, avatarUrl: data.url }));
    setUploadingImg(false);
  };

  const handleSave = async () => {
    setSaving(true);
    await fetch('/api/about', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const F = ({ label, field, type = 'text', placeholder = '' }: { label: string; field: keyof About; type?: string; placeholder?: string }) => (
    <div>
      <label className="block text-[#8888aa] text-sm mb-2">{label}</label>
      {type === 'textarea' ? (
        <textarea
          className="admin-input resize-none"
          rows={5}
          value={(form[field] as string) ?? ''}
          onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
          placeholder={placeholder}
        />
      ) : (
        <input
          type={type}
          className="admin-input"
          value={(form[field] as string) ?? ''}
          onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
          placeholder={placeholder}
        />
      )}
    </div>
  );

  if (loading) return <div className="space-y-4">{[1,2,3,4,5].map(i => <div key={i} className="h-16 rounded-xl skeleton" />)}</div>;

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-[#f0f0ff] mb-2">About</h1>
        <p className="text-[#8888aa]">Update your personal details & bio</p>
      </div>

      <div className="space-y-6">
        {/* Avatar */}
        <div className="p-6 rounded-2xl bg-[#0d0d18] border border-[#1a1a2e]">
          <h3 className="font-semibold text-[#f0f0ff] mb-4">Profile Picture</h3>
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-xl border border-[#1a1a2e] overflow-hidden bg-[#080810] flex-shrink-0">
              {form.avatarUrl ? (
                <img src={form.avatarUrl} className="w-full h-full object-cover" alt="avatar" />
              ) : (
                <div className="w-full h-full flex items-center justify-center font-display text-2xl font-bold gradient-text">
                  {form.name ? form.name.slice(0, 2).toUpperCase() : 'HS'}
                </div>
              )}
            </div>
            <div className="flex-1">
              <input
                className="admin-input mb-2"
                value={form.avatarUrl ?? ''}
                onChange={e => setForm(f => ({ ...f, avatarUrl: e.target.value }))}
                placeholder="Image URL"
              />
              <label className="btn-outline text-sm cursor-pointer inline-flex items-center gap-2">
                {uploadingImg ? <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" /> : '📁'}
                Upload Image
                <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
              </label>
            </div>
          </div>
        </div>

        {/* Personal info */}
        <div className="p-6 rounded-2xl bg-[#0d0d18] border border-[#1a1a2e] space-y-4">
          <h3 className="font-semibold text-[#f0f0ff] mb-2">Personal Info</h3>
          <div className="grid grid-cols-2 gap-4">
            <F label="Full Name *" field="name" placeholder="Hitesh Suthar" />
            <F label="Title / Role *" field="title" placeholder="Full Stack Developer" />
          </div>
          <F label="Bio *" field="bio" type="textarea" placeholder="Tell visitors about yourself..." />
        </div>

        {/* Contact */}
        <div className="p-6 rounded-2xl bg-[#0d0d18] border border-[#1a1a2e] space-y-4">
          <h3 className="font-semibold text-[#f0f0ff] mb-2">Contact Details</h3>
          <div className="grid grid-cols-2 gap-4">
            <F label="Email *" field="email" type="email" placeholder="you@example.com" />
            <F label="Phone" field="phone" placeholder="+91 9876543210" />
          </div>
          <F label="Location" field="location" placeholder="Udaipur, Rajasthan, India" />
        </div>

        {/* Social */}
        <div className="p-6 rounded-2xl bg-[#0d0d18] border border-[#1a1a2e] space-y-4">
          <h3 className="font-semibold text-[#f0f0ff] mb-2">Social Links</h3>
          <F label="GitHub URL" field="github" placeholder="https://github.com/..." />
          <F label="LinkedIn URL" field="linkedin" placeholder="https://linkedin.com/in/..." />
          <F label="Twitter / X URL" field="twitter" placeholder="https://twitter.com/..." />
        </div>

        {/* Save */}
        <motion.button
          onClick={handleSave}
          disabled={saving || saved}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`w-full btn-primary font-display font-semibold flex items-center justify-center gap-2 transition-all ${saved ? '!bg-green-500' : ''}`}
        >
          {saving ? (
            <><span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />Saving...</>
          ) : saved ? (
            '✓ Saved Successfully!'
          ) : (
            'Save Changes'
          )}
        </motion.button>
      </div>
    </div>
  );
}
