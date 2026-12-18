import React, { useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Star,
  ExternalLink,
  Github,
  Upload,
  Loader2,
  Image as ImageIcon,
} from 'lucide-react';
import { apiFetch, resolveApiUrl } from '../../lib/api';

const EMPTY_FORM = {
  name: '',
  subtitle: '',
  description: '',
  tech: '',
  category: 'Full-Stack',
  featured: false,
  liveLink: '',
  githubLink: '',
  imageUrl: '',
  hasBrowserChrome: false,
};

const CATEGORY_PRESETS = ['Full-Stack', 'React', 'Next.js', 'Web Apps', 'Games', 'Clones'];

const ProjectsManager = ({ projects, onChange, onNotify }) => {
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

  const openEdit = (project) => {
    setEditing(project);
    setForm({
      name: project.name || '',
      subtitle: project.subtitle || '',
      description: project.description || '',
      tech: Array.isArray(project.tech) ? project.tech.join(', ') : '',
      category: project.category || 'Web Apps',
      featured: Boolean(project.featured),
      liveLink: project.liveLink || '',
      githubLink: project.githubLink || '',
      imageUrl: project.imageUrl || '',
      hasBrowserChrome: Boolean(project.hasBrowserChrome),
    });
    setImageFile(null);
    setPreviewUrl(project.image ? resolveApiUrl(project.image) : '');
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
      fd.append('name', form.name);
      fd.append('subtitle', form.subtitle);
      fd.append('description', form.description);
      fd.append('tech', form.tech);
      fd.append('category', form.category);
      fd.append('featured', String(form.featured));
      fd.append('liveLink', form.liveLink);
      fd.append('githubLink', form.githubLink);
      fd.append('hasBrowserChrome', String(form.hasBrowserChrome));
      if (imageFile) {
        fd.append('imageFile', imageFile);
      } else if (form.imageUrl.trim()) {
        fd.append('imageUrl', form.imageUrl.trim());
      }

      if (editing) {
        await apiFetch(`/api/projects/${editing._id}`, {
          method: 'PUT',
          auth: true,
          body: fd,
        });
        onNotify('success', 'Project updated successfully.');
      } else {
        await apiFetch('/api/projects', {
          method: 'POST',
          auth: true,
          body: fd,
        });
        onNotify('success', 'Project added successfully.');
      }

      setModalOpen(false);
      await onChange();
    } catch (err) {
      onNotify('error', err.message || 'Failed to save project.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (project) => {
    if (!window.confirm(`Delete "${project.name}"? This cannot be undone.`)) return;
    setDeletingId(project._id);
    try {
      await apiFetch(`/api/projects/${project._id}`, { method: 'DELETE', auth: true });
      onNotify('success', `Deleted "${project.name}".`);
      await onChange();
    } catch (err) {
      onNotify('error', err.message || 'Failed to delete project.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">Projects</h2>
          <p className="text-sm text-zinc-400 mt-0.5">
            Add, edit, feature, or remove portfolio projects ({projects.length} total).
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 cursor-pointer self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>Add Project</span>
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-zinc-900/40 p-12 text-center">
          <p className="text-sm text-zinc-400">No projects yet. Click &ldquo;Add Project&rdquo; to create one.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project, idx) => (
            <div
              key={project._id}
              className="rounded-2xl border border-white/[0.08] bg-[#111113] overflow-hidden flex flex-col"
            >
              <div className="relative h-40 bg-zinc-950 border-b border-white/[0.06] overflow-hidden">
                {project.image ? (
                  <img
                    src={resolveApiUrl(project.image)}
                    alt={project.name}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-zinc-700">
                    <ImageIcon size={28} />
                  </div>
                )}
                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                  <span className="rounded-md bg-zinc-950/85 border border-white/10 px-2 py-0.5 font-mono text-[10px] text-zinc-200">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-amber-500/20 border border-amber-400/30 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                      <Star size={10} className="fill-amber-300" />
                      Featured
                    </span>
                  )}
                </div>
                <span className="absolute top-2.5 right-2.5 rounded-md bg-zinc-950/85 border border-white/10 px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                  #{idx + 1}
                </span>
              </div>

              <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-display text-base font-semibold text-white">{project.name}</h3>
                {project.subtitle && (
                  <p className="text-xs text-zinc-500 mt-0.5">{project.subtitle}</p>
                )}
                <p className="mt-2 text-xs text-zinc-400 line-clamp-2 flex-1">
                  {project.description}
                </p>

                <div className="mt-3 flex flex-wrap gap-1">
                  {(project.tech || []).slice(0, 5).map((t) => (
                    <span
                      key={t}
                      className="rounded border border-white/[0.07] bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 text-xs text-zinc-400">
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-cyan-300"
                      >
                        <ExternalLink size={12} /> Live
                      </a>
                    )}
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-white"
                      >
                        <Github size={12} /> Code
                      </a>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEdit(project)}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-200 hover:border-white/25 hover:text-white cursor-pointer"
                    >
                      <Pencil size={12} /> Edit
                    </button>
                    <button
                      type="button"
                      disabled={deletingId === project._id}
                      onClick={() => handleDelete(project)}
                      className="inline-flex items-center gap-1 rounded-lg border border-red-500/25 bg-red-500/10 px-2.5 py-1.5 text-xs text-red-300 hover:bg-red-500/20 disabled:opacity-50 cursor-pointer"
                    >
                      {deletingId === project._id ? (
                        <Loader2 size={12} className="animate-spin" />
                      ) : (
                        <Trash2 size={12} />
                      )}
                      Delete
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
          <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#111113] p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display text-xl font-semibold text-white">
                {editing ? 'Edit Project' : 'Add New Project'}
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                    Project Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400/60"
                    placeholder="e.g. RentFix"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                    Subtitle
                  </label>
                  <input
                    type="text"
                    value={form.subtitle}
                    onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400/60"
                    placeholder="e.g. Landlord & Tenant Management"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                  Description
                </label>
                <textarea
                  rows="3"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400/60 resize-none"
                  placeholder="Short description of what this project does..."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                    Category
                  </label>
                  <input
                    list="project-categories"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400/60"
                  />
                  <datalist id="project-categories">
                    {CATEGORY_PRESETS.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                    Tech Stack (comma separated)
                  </label>
                  <input
                    type="text"
                    value={form.tech}
                    onChange={(e) => setForm({ ...form, tech: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400/60"
                    placeholder="Next.js, Tailwind CSS, MongoDB"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                    Live URL
                  </label>
                  <input
                    type="url"
                    value={form.liveLink}
                    onChange={(e) => setForm({ ...form, liveLink: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400/60"
                    placeholder="https://..."
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    value={form.githubLink}
                    onChange={(e) => setForm({ ...form, githubLink: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400/60"
                    placeholder="https://github.com/..."
                  />
                </div>
              </div>

              {/* Image upload or URL */}
              <div className="rounded-xl border border-white/10 bg-zinc-950/60 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-xs font-medium text-zinc-300">
                    Project Screenshot (Upload PNG/JPG/WEBP or paste URL)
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
                  <div className="h-32 w-full rounded-lg overflow-hidden bg-zinc-900 border border-white/[0.08]">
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
                  placeholder="Or paste external image URL (https://...)"
                  className="w-full rounded-lg border border-white/10 bg-zinc-900 px-3 py-2 text-xs text-white placeholder-zinc-500 outline-none focus:border-cyan-400/60"
                />
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-1">
                <label className="flex items-center gap-2.5 text-sm text-zinc-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                    className="h-4 w-4 accent-cyan-400"
                  />
                  <span>Featured project</span>
                </label>
                <label className="flex items-center gap-2.5 text-xs text-zinc-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.hasBrowserChrome}
                    onChange={(e) => setForm({ ...form, hasBrowserChrome: e.target.checked })}
                    className="h-4 w-4 accent-cyan-400"
                  />
                  <span>Crop top browser bar</span>
                </label>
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
                  <span>{editing ? 'Save Changes' : 'Create Project'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectsManager;
