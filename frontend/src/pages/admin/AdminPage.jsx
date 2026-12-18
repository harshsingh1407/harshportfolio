import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { apiFetch, clearAuthToken, getAuthToken } from '../../lib/api';
import AdminLogin from './AdminLogin';
import AdminDashboard from './AdminDashboard';

const AdminPage = () => {
  const [admin, setAdmin] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    // Prevent search engine indexing of the private admin route
    const prevTitle = document.title;
    document.title = 'Sign In — Admin Console';
    let robotsMeta = document.querySelector('meta[name="robots"]');
    let created = false;
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.name = 'robots';
      document.head.appendChild(robotsMeta);
      created = true;
    }
    const prevContent = robotsMeta.content;
    robotsMeta.content = 'noindex, nofollow';

    return () => {
      document.title = prevTitle;
      if (created && robotsMeta.parentNode) {
        robotsMeta.parentNode.removeChild(robotsMeta);
      } else if (robotsMeta) {
        robotsMeta.content = prevContent;
      }
    };
  }, []);

  useEffect(() => {
    const verify = async () => {
      const token = getAuthToken();
      if (!token) {
        setChecking(false);
        return;
      }
      try {
        const res = await apiFetch('/api/auth/me', { auth: true });
        setAdmin(res.admin);
      } catch {
        clearAuthToken();
        setAdmin(null);
      } finally {
        setChecking(false);
      }
    };
    verify();
  }, []);

  if (checking) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center text-zinc-400 gap-2.5">
        <Loader2 size={18} className="animate-spin text-cyan-400" />
        <span className="text-sm">Checking session...</span>
      </div>
    );
  }

  if (!admin) {
    return <AdminLogin onAuthenticated={setAdmin} />;
  }

  return <AdminDashboard admin={admin} onLogout={() => setAdmin(null)} />;
};

export default AdminPage;
