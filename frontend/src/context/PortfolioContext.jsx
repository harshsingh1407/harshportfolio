import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { apiFetch, resolveApiUrl } from '../lib/api';

const EMPTY_PORTFOLIO = {
  projects: [],
  skills: [],
  experiences: [],
  certificates: [],
  resumeUrl: '',
  resumeName: 'Harsh_Singh_Resume.pdf',
};

const PortfolioContext = createContext({
  ...EMPTY_PORTFOLIO,
  loading: false,
  source: 'api',
  refreshPortfolio: async () => {},
});

export const PortfolioProvider = ({ children }) => {
  const [data, setData] = useState(EMPTY_PORTFOLIO);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState('api');

  const refreshPortfolio = useCallback(async () => {
    try {
      const res = await apiFetch('/api/portfolio');
      if (!res || typeof res !== 'object') return;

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
      setSource('error');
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
