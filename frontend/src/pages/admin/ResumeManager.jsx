import React, { useState } from 'react';
import {
  FileText,
  Upload,
  Download,
  ExternalLink,
  Trash2,
  Loader2,
  Info,
} from 'lucide-react';
import { apiFetch, resolveApiUrl } from '../../lib/api';

const formatBytes = (bytes) => {
  if (!bytes) return '0 KB';
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const ResumeManager = ({ resume, onChange, onNotify }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      onNotify('error', 'Only PDF files are allowed for the resume.');
      return;
    }
    setSelectedFile(file);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('resumeFile', selectedFile);
      await apiFetch('/api/resume', { method: 'PUT', auth: true, body: fd });
      setSelectedFile(null);
      onNotify('success', 'Active resume replaced successfully.');
      await onChange();
    } catch (err) {
      onNotify('error', err.message || 'Failed to upload resume.');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Remove the currently active resume?')) return;
    setDeleting(true);
    try {
      await apiFetch('/api/resume', { method: 'DELETE', auth: true });
      onNotify('success', 'Active resume removed.');
      await onChange();
    } catch (err) {
      onNotify('error', err.message || 'Failed to remove resume.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-white">Resume</h2>
        <p className="text-sm text-zinc-400 mt-0.5">
          Only one active resume is stored at a time. Uploading a new PDF replaces the existing one automatically.
        </p>
      </div>

      {/* Info banner */}
      <div className="flex items-start gap-2.5 rounded-xl border border-cyan-400/20 bg-cyan-500/[0.06] px-4 py-3 text-xs text-cyan-200">
        <Info size={16} className="shrink-0 mt-0.5 text-cyan-300" />
        <span>
          Single-resume mode is enforced at the database level — your portfolio always serves the latest uploaded PDF.
        </span>
      </div>

      {/* Current Resume Card */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#111113] p-6">
        <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500 mb-4">
          Currently Active Resume
        </p>

        {resume ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 min-w-0">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-zinc-900 text-cyan-300">
                <FileText size={22} />
              </span>
              <div className="min-w-0">
                <p className="font-medium text-white truncate">{resume.originalName}</p>
                <p className="text-xs text-zinc-400 mt-0.5">
                  PDF • {formatBytes(resume.size)} • Updated{' '}
                  {new Date(resume.updatedAt).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href={resolveApiUrl(resume.previewUrl || `${resume.downloadUrl}&inline=1`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 hover:border-white/30 hover:text-white"
              >
                <ExternalLink size={13} />
                Preview
              </a>
              <a
                href={resolveApiUrl(resume.downloadUrl)}
                download={resume.originalName}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-zinc-950 hover:bg-zinc-200"
              >
                <Download size={13} />
                Download
              </a>
              <button
                type="button"
                disabled={deleting}
                onClick={handleDelete}
                className="inline-flex items-center gap-1.5 rounded-full border border-red-500/25 bg-red-500/10 px-3.5 py-2 text-xs font-medium text-red-300 hover:bg-red-500/20 disabled:opacity-50 cursor-pointer"
              >
                {deleting ? <Loader2 size={13} className="animate-spin" /> : <Trash2 size={13} />}
                Remove
              </button>
            </div>
          </div>
        ) : (
          <p className="text-sm text-zinc-500">
            No resume is currently uploaded. Upload a PDF below to activate it.
          </p>
        )}
      </div>

      {/* Replace / Upload Card */}
      <form
        onSubmit={handleUpload}
        className="rounded-2xl border border-white/[0.08] bg-[#111113] p-6 space-y-4"
      >
        <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
          {resume ? 'Replace Active Resume' : 'Upload Resume'}
        </p>

        <label className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-zinc-950/60 p-8 text-center cursor-pointer transition-colors hover:border-cyan-400/50 hover:bg-zinc-900/60">
          <Upload size={24} className="text-zinc-400 mb-2" />
          <span className="text-sm font-medium text-zinc-200">
            {selectedFile ? selectedFile.name : 'Click to choose a PDF file'}
          </span>
          <span className="text-xs text-zinc-500 mt-1">
            {selectedFile
              ? `${formatBytes(selectedFile.size)} selected — click upload to replace`
              : 'PDF only, max 10 MB'}
          </span>
          <input
            type="file"
            accept="application/pdf"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={!selectedFile || uploading}
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
          >
            {uploading && <Loader2 size={15} className="animate-spin" />}
            <span>{resume ? 'Replace Resume' : 'Upload Resume'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default ResumeManager;
