import React, { useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Upload,
  Loader2,
  Award,
  ExternalLink,
} from 'lucide-react';
import { apiFetch, resolveApiUrl } from '../../lib/api';

const EMPTY_FORM = {
  cname: '',
  publisher: '',
  badge: 'Verified',
  viewLink: '',
  imageUrl: '',
};

const CertificatesManager = ({ certificates, onChange, onNotify }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setImageFile(null);
    setPreviewUrl('');
    setModalOpen(true);
  };

  const openEdit = (cert) => {
    setEditing(cert);
    setForm({
      cname: cert.cname || '',
      publisher: cert.publisher || '',
      badge: cert.badge || 'Verified',
      viewLink: cert.viewLink || '',
      imageUrl: cert.imageUrl || '',
    });
    setImageFile(null);
    setPreviewUrl(cert.image ? resolveApiUrl(cert.image) : '');
    setModalOpen(true);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append('cname', form.cname);
      fd.append('publisher', form.publisher);
      fd.append('badge', form.badge);
      fd.append('viewLink', form.viewLink);
      if (imageFile) {
        fd.append('imageFile', imageFile);
      } else if (form.imageUrl.trim()) {
        fd.append('imageUrl', form.imageUrl.trim());
      }

      if (editing) {
        await apiFetch(`/api/certificates/${editing._id}`, {
          method: 'PUT',
          auth: true,
          body: fd,
        });
        onNotify('success', 'Certificate updated.');
      } else {
        await apiFetch('/api/certificates', {
          method: 'POST',
          auth: true,
          body: fd,
        });
        onNotify('success', 'Certificate added.');
      }

      setModalOpen(false);
      await onChange();
    } catch (err) {
      onNotify('error', err.message || 'Failed to save certificate.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (cert) => {
    if (!window.confirm(`Delete "${cert.cname}"?`)) return;
    setDeletingId(cert._id);
    try {
      await apiFetch(`/api/certificates/${cert._id}`, { method: 'DELETE', auth: true });
      onNotify('success', 'Certificate deleted.');
      await onChange();
    } catch (err) {
      onNotify('error', err.message || 'Failed to delete certificate.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">Certifications</h2>
          <p className="text-sm text-zinc-400 mt-0.5">
            Add, update, or remove verified credentials ({certificates.length} total).
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 cursor-pointer self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>Add Certificate</span>
        </button>
      </div>

      {certificates.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-zinc-900/40 p-12 text-center">
          <p className="text-sm text-zinc-400">No certificates yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certificates.map((cert) => (
            <div
              key={cert._id}
              className="rounded-2xl border border-white/[0.08] bg-[#111113] overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[4/3] bg-white p-2.5">
                {cert.image ? (
                  <img
                    src={resolveApiUrl(cert.image)}
                    alt={cert.cname}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-zinc-400">
                    <Award size={32} />
                  </div>
                )}
              </div>

              <div className="p-4 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2 text-xs mb-1">
                  <span className="text-cyan-300 font-medium truncate">{cert.publisher}</span>
                  {cert.badge && (
                    <span className="rounded border border-white/[0.08] bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400 shrink-0">
                      {cert.badge}
                    </span>
                  )}
                </div>
                <h3 className="font-display text-sm font-semibold text-white flex-1">
                  {cert.cname}
                </h3>

                <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
                  {cert.viewLink ? (
                    <a
                      href={cert.viewLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-cyan-300"
                    >
                      <ExternalLink size={12} /> Link
                    </a>
                  ) : (
                    <span />
                  )}

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEdit(cert)}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-zinc-900 px-2 py-1.5 text-xs text-zinc-200 hover:text-white cursor-pointer"
                    >
                      <Pencil size={12} />
                    </button>
                    <button
                      type="button"
                      disabled={deletingId === cert._id}
                      onClick={() => handleDelete(cert)}
                      className="inline-flex items-center gap-1 rounded-lg border border-red-500/25 bg-red-500/10 px-2 py-1.5 text-xs text-red-300 hover:bg-red-500/20 disabled:opacity-50 cursor-pointer"
                    >
                      {deletingId === cert._id ? (
                        <Loader2 size={12} className="animate-spin" />
                      ) : (
                        <Trash2 size={12} />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => !saving && setModalOpen(false)}
          />
          <div className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#111113] p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display text-xl font-semibold text-white">
                {editing ? 'Edit Certificate' : 'Add Certificate'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-white/10 text-zinc-400 hover:text-white cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                  Certificate Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.cname}
                  onChange={(e) => setForm({ ...form, cname: e.target.value })}
                  placeholder="e.g. Frontend Developer (React)"
                  className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400/60"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                    Publisher *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.publisher}
                    onChange={(e) => setForm({ ...form, publisher: e.target.value })}
                    placeholder="e.g. HackerRank"
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400/60"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                    Badge Label
                  </label>
                  <input
                    type="text"
                    value={form.badge}
                    onChange={(e) => setForm({ ...form, badge: e.target.value })}
                    placeholder="Verified, Role Certification"
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400/60"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                  Verification URL
                </label>
                <input
                  type="url"
                  value={form.viewLink}
                  onChange={(e) => setForm({ ...form, viewLink: e.target.value })}
                  placeholder="https://..."
                  className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400/60"
                />
              </div>

              <div className="rounded-xl border border-white/10 bg-zinc-950/60 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-xs font-medium text-zinc-300">
                    Certificate Image
                  </label>
                  <label className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-800 cursor-pointer">
                    <Upload size={13} />
                    <span>Upload Image</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                </div>

                {previewUrl && (
                  <div className="h-32 w-full rounded-lg overflow-hidden bg-white p-1.5">
                    <img
                      src={previewUrl}
                      alt="Preview"
                      className="h-full w-full object-contain"
                    />
                  </div>
                )}

                <input
                  type="text"
                  value={form.imageUrl}
                  onChange={(e) => {
                    setForm({ ...form, imageUrl: e.target.value });
                    if (!imageFile) setPreviewUrl(e.target.value);
                  }}
                  placeholder="Or paste image URL (https://...)"
                  className="w-full rounded-lg border border-white/10 bg-zinc-900 px-3 py-2 text-xs text-white placeholder-zinc-500 outline-none focus:border-cyan-400/60"
                />
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full border border-white/15 px-5 py-2 text-xs font-medium text-zinc-300 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 disabled:opacity-60 cursor-pointer"
                >
                  {saving && <Loader2 size={14} className="animate-spin" />}
                  <span>{editing ? 'Save Changes' : 'Add Certificate'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CertificatesManager;
