import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { apiFetch, resolveApiUrl } from '../lib/api';
import {
  DEFAULT_CERTIFICATES,
  DEFAULT_EXPERIENCES,
  DEFAULT_PROJECTS,
  DEFAULT_RESUME_URL,
  DEFAULT_SKILLS,
} from '../lib/defaults';

const PortfolioContext = createContext({
  projects: DEFAULT_PROJECTS,
  skills: DEFAULT_SKILLS,
  experiences: DEFAULT_EXPERIENCES,
  certificates: DEFAULT_CERTIFICATES,
  resumeUrl: DEFAULT_RESUME_URL,
  resumeName: 'Harsh_Singh_Resume.pdf',
  loading: false,
  source: 'default',
  refreshPortfolio: async () => {},
});

export const PortfolioProvider = ({ children }) => {
  const [data, setData] = useState({
    projects: DEFAULT_PROJECTS,
    skills: DEFAULT_SKILLS,
    experiences: DEFAULT_EXPERIENCES,
    certificates: DEFAULT_CERTIFICATES,
    resumeUrl: DEFAULT_RESUME_URL,
    resumeName: 'Harsh_Singh_Resume.pdf',
  });
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState('default');

  const refreshPortfolio = useCallback(async () => {
    try {
      const res = await apiFetch('/api/portfolio');
      if (!res || typeof res !== 'object') return;

      const hasSeededData =
        (res.projects?.length || 0) > 0 ||
        (res.skills?.length || 0) > 0 ||
        (res.experiences?.length || 0) > 0 ||
        (res.certificates?.length || 0) > 0 ||
        Boolean(res.resume);

      if (!hasSeededData) {
        setSource('default');
        return;
      }

      setData({
        projects: Array.isArray(res.projects)
          ? res.projects.map((p) => ({
              ...p,
              image: resolveApiUrl(p.image),
            }))
          : [],
        skills: Array.isArray(res.skills) ? res.skills : [],
        experiences: Array.isArray(res.experiences) ? res.experiences : [],
        certificates: Array.isArray(res.certificates)
          ? res.certificates.map((c) => ({
              ...c,
              image: resolveApiUrl(c.image),
            }))
          : [],
        resumeUrl: res.resume?.downloadUrl
          ? resolveApiUrl(res.resume.downloadUrl)
          : '',
        resumeName: res.resume?.originalName || 'Harsh_Singh_Resume.pdf',
      });
      setSource('api');
    } catch {
      // Backend offline or not configured yet — keep graceful bundled defaults
      setSource('default');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshPortfolio();
  }, [refreshPortfolio]);

  return (
    <PortfolioContext.Provider value={{ ...data, loading, source, refreshPortfolio }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => useContext(PortfolioContext);
