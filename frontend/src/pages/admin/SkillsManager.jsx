import React, { useState } from 'react';
import { Plus, Pencil, Trash2, X, Loader2 } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { SKILL_ICON_OPTIONS, getSkillIcon } from '../../lib/skillIcons';

const CATEGORIES = [
  'Frontend Engineering',
  'Backend & Databases',
  'Tools & Workflow',
];

const EMPTY_FORM = {
  name: '',
  category: 'Frontend Engineering',
  iconKey: 'react',
  color: '#61DAFB',
};

const SkillsManager = ({ skills, onChange, onNotify }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (skill) => {
    setEditing(skill);
    setForm({
      name: skill.name || '',
      category: skill.category || 'Frontend Engineering',
      iconKey: skill.iconKey || 'code',
      color: skill.color || '#38BDF8',
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) {
        await apiFetch(`/api/skills/${editing._id}`, {
          method: 'PUT',
          auth: true,
          body: form,
        });
        onNotify('success', 'Skill updated.');
      } else {
        await apiFetch('/api/skills', {
          method: 'POST',
          auth: true,
          body: form,
        });
        onNotify('success', 'Skill added.');
      }
      setModalOpen(false);
      await onChange();
    } catch (err) {
      onNotify('error', err.message || 'Failed to save skill.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (skill) => {
    if (!window.confirm(`Delete skill "${skill.name}"?`)) return;
    setDeletingId(skill._id);
    try {
      await apiFetch(`/api/skills/${skill._id}`, { method: 'DELETE', auth: true });
      onNotify('success', `Deleted "${skill.name}".`);
      await onChange();
    } catch (err) {
      onNotify('error', err.message || 'Failed to delete skill.');
    } finally {
      setDeletingId(null);
    }
  };

  const PreviewIcon = getSkillIcon(form.iconKey);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">Skills</h2>
          <p className="text-sm text-zinc-400 mt-0.5">
            Organize your technical stack across categories ({skills.length} total).
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 cursor-pointer self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>Add Skill</span>
        </button>
      </div>

      <div className="space-y-5">
        {CATEGORIES.map((category) => {
          const items = skills.filter((s) => s.category === category);
          return (
            <div
              key={category}
              className="rounded-2xl border border-white/[0.08] bg-[#111113] p-5"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-base font-semibold text-white">
                  {category}
                </h3>
                <span className="font-mono text-xs text-zinc-500">{items.length}</span>
              </div>

              {items.length === 0 ? (
                <p className="text-xs text-zinc-500">No skills in this category yet.</p>
              ) : (
                <div className="flex flex-wrap gap-2.5">
                  {items.map((skill) => {
                    const Icon = getSkillIcon(skill.iconKey);
                    return (
                      <div
                        key={skill._id}
                        className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-zinc-900/80 pl-3 pr-2 py-2 text-sm text-zinc-200"
                      >
                        <Icon size={15} style={{ color: skill.color || '#38BDF8' }} />
                        <span>{skill.name}</span>
                        <div className="ml-1 flex items-center gap-0.5 border-l border-white/10 pl-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(skill)}
                            aria-label={`Edit ${skill.name}`}
                            className="p-1 text-zinc-400 hover:text-white cursor-pointer"
                          >
                            <Pencil size={12} />
                          </button>
                          <button
                            type="button"
                            disabled={deletingId === skill._id}
                            onClick={() => handleDelete(skill)}
                            aria-label={`Delete ${skill.name}`}
                            className="p-1 text-zinc-400 hover:text-red-400 disabled:opacity-50 cursor-pointer"
                          >
                            {deletingId === skill._id ? (
                              <Loader2 size={12} className="animate-spin" />
                            ) : (
                              <Trash2 size={12} />
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => !saving && setModalOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/15 bg-[#111113] p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display text-xl font-semibold text-white">
                {editing ? 'Edit Skill' : 'Add Skill'}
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
              {/* Live preview chip */}
              <div className="flex items-center justify-center rounded-xl border border-white/[0.07] bg-zinc-950 p-4">
                <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900 px-4 py-2 text-sm font-medium text-white">
                  <PreviewIcon size={16} style={{ color: form.color }} />
                  <span>{form.name || 'Skill Preview'}</span>
                </span>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                  Skill Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. TypeScript"
                  className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400/60"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400/60"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                    Icon
                  </label>
                  <select
                    value={form.iconKey}
                    onChange={(e) => {
                      const opt = SKILL_ICON_OPTIONS.find((o) => o.key === e.target.value);
                      setForm({
                        ...form,
                        iconKey: e.target.value,
                        color: opt?.defaultColor || form.color,
                      });
                    }}
                    className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-400/60"
                  >
                    {SKILL_ICON_OPTIONS.map((opt) => (
                      <option key={opt.key} value={opt.key}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                    Icon Color
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={form.color}
                      onChange={(e) => setForm({ ...form, color: e.target.value })}
                      className="h-10 w-12 rounded-lg border border-white/10 bg-zinc-950 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={form.color}
                      onChange={(e) => setForm({ ...form, color: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-zinc-950 px-2.5 py-2.5 font-mono text-xs text-white outline-none focus:border-cyan-400/60"
                    />
                  </div>
                </div>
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
                  <span>{editing ? 'Save Changes' : 'Add Skill'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillsManager;
