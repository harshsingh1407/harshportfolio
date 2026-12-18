import React, { useState } from 'react';
import { KeyRound, Loader2 } from 'lucide-react';
import { apiFetch } from '../../lib/api';

const SettingsPanel = ({ admin, onNotify }) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      onNotify('error', 'New passwords do not match.');
      return;
    }
    setSaving(true);
    try {
      await apiFetch('/api/auth/change-password', {
        method: 'POST',
        auth: true,
        body: { currentPassword, newPassword },
      });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      onNotify('success', 'Password updated successfully.');
    } catch (err) {
      onNotify('error', err.message || 'Failed to update password.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-lg space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-white">Security</h2>
        <p className="text-sm text-zinc-400 mt-0.5">
          Signed in as <span className="text-zinc-200 font-medium">{admin?.email}</span>
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-white/[0.08] bg-[#111113] p-6 space-y-4"
      >
        <div className="flex items-center gap-2.5 mb-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-zinc-900 text-cyan-300">
            <KeyRound size={16} />
          </span>
          <h3 className="font-display text-base font-semibold text-white">
            Change Admin Password
          </h3>
        </div>

        <div>
          <label className="block text-xs font-medium text-zinc-400 mb-1.5">
            Current Password
          </label>
          <input
            type="password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400/60"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-zinc-400 mb-1.5">
            New Password (min 8 characters)
          </label>
          <input
            type="password"
            required
            minLength={8}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400/60"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-zinc-400 mb-1.5">
            Confirm New Password
          </label>
          <input
            type="password"
            required
            minLength={8}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400/60"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-zinc-200 disabled:opacity-60 cursor-pointer"
        >
          {saving && <Loader2 size={15} className="animate-spin" />}
          <span>Update Password</span>
        </button>
      </form>
    </div>
  );
};

export default SettingsPanel;
