import React, { useCallback, useEffect, useState } from 'react';
import {
  FolderKanban,
  Wrench,
  Briefcase,
  Award,
  FileText,
  Shield,
  LogOut,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Loader2,
  X,
} from 'lucide-react';
import { apiFetch, clearAuthToken } from '../../lib/api';
import ProjectsManager from './ProjectsManager';
import SkillsManager from './SkillsManager';
import ExperienceManager from './ExperienceManager';
import CertificatesManager from './CertificatesManager';
import ResumeManager from './ResumeManager';
import SettingsPanel from './SettingsPanel';

const TABS = [
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'skills', label: 'Skills', icon: Wrench },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'certificates', label: 'Certificates', icon: Award },
  { id: 'resume', label: 'Resume', icon: FileText },
  { id: 'security', label: 'Security', icon: Shield },
];

const AdminDashboard = ({ admin, onLogout }) => {
  const [activeTab, setActiveTab] = useState('projects');
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [resume, setResume] = useState(null);
  const [toast, setToast] = useState(null);

  const notify = useCallback((type, message) => {
    setToast({ type, message });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  const loadAll = useCallback(async () => {
    try {
      const [p, s, e, c, r] = await Promise.all([
        apiFetch('/api/projects'),
        apiFetch('/api/skills'),
        apiFetch('/api/experiences'),
        apiFetch('/api/certificates'),
        apiFetch('/api/resume'),
      ]);
      setProjects(Array.isArray(p) ? p : []);
      setSkills(Array.isArray(s) ? s : []);
      setExperiences(Array.isArray(e) ? e : []);
      setCertificates(Array.isArray(c) ? c : []);
      setResume(r || null);
    } catch (err) {
      notify('error', err.message || 'Failed to load data from server.');
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleLogout = () => {
    clearAuthToken();
    onLogout();
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:w-64 lg:min-h-screen border-b lg:border-b-0 lg:border-r border-white/[0.08] bg-[#0c0c0f] p-4 sm:p-5 flex flex-col gap-5 shrink-0">
        <div className="flex items-center justify-between lg:block">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/10 font-mono text-xs font-semibold text-cyan-300">
              HS
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-white leading-tight">
                Portfolio Admin
              </p>
              <p className="text-[11px] text-zinc-500 truncate max-w-[150px]">
                {admin?.email}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="lg:hidden inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-300 hover:text-white cursor-pointer"
          >
            <LogOut size={13} /> Logout
          </button>
        </div>

        <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0">
          {TABS.map((tab) => {
            const TabIcon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-white text-zinc-950'
                    : 'text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-100'
                }`}
              >
                <TabIcon size={16} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="hidden lg:flex mt-auto flex-col gap-2 pt-4 border-t border-white/[0.07]">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-zinc-900 px-3.5 py-2.5 text-xs font-medium text-zinc-200 hover:border-white/25 hover:text-white"
          >
            <ExternalLink size={14} />
            <span>View Live Portfolio</span>
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/[0.07] px-3.5 py-2.5 text-xs font-medium text-red-300 hover:bg-red-500/15 cursor-pointer"
          >
            <LogOut size={14} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-6xl w-full mx-auto">
        {/* Quick Stats Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-8">
          {[
            { label: 'Projects', val: projects.length },
            { label: 'Skills', val: skills.length },
            { label: 'Experience', val: experiences.length },
            { label: 'Certificates', val: certificates.length },
            { label: 'Resume', val: resume ? 'Active' : 'None' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/[0.07] bg-[#111113]/80 px-4 py-3"
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                {stat.label}
              </p>
              <p className="mt-1 font-display text-xl font-bold text-white">{stat.val}</p>
            </div>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-24 text-zinc-400 gap-2.5">
            <Loader2 size={18} className="animate-spin text-cyan-400" />
            <span className="text-sm">Loading dashboard data...</span>
          </div>
        ) : (
          <>
            {activeTab === 'projects' && (
              <ProjectsManager
                projects={projects}
                onChange={loadAll}
                onNotify={notify}
              />
            )}
            {activeTab === 'skills' && (
              <SkillsManager skills={skills} onChange={loadAll} onNotify={notify} />
            )}
            {activeTab === 'experience' && (
              <ExperienceManager
                experiences={experiences}
                onChange={loadAll}
                onNotify={notify}
              />
            )}
            {activeTab === 'certificates' && (
              <CertificatesManager
                certificates={certificates}
                onChange={loadAll}
                onNotify={notify}
              />
            )}
            {activeTab === 'resume' && (
              <ResumeManager resume={resume} onChange={loadAll} onNotify={notify} />
            )}
            {activeTab === 'security' && (
              <SettingsPanel admin={admin} onNotify={notify} />
            )}
          </>
        )}
      </main>

      {/* Toast notification */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm shadow-2xl animate-fade-in-up ${
            toast.type === 'success'
              ? 'border-emerald-500/30 bg-[#0d1f18] text-emerald-200'
              : 'border-red-500/30 bg-[#231113] text-red-200'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle size={16} className="text-red-400 shrink-0" />
          )}
          <span>{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="ml-1 opacity-70 hover:opacity-100 cursor-pointer"
          >
            <X size={14} />
          </button>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
