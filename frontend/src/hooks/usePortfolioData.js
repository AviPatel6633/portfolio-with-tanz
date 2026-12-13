import { useCallback, useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';

const DEFAULT_SETTINGS = {
  activeTheme: 'brutalist',
  sections: { about: true, skills: true, experience: true, projects: true, contact: true },
  showAdminLink: false,
  allowThemePreview: true,
};

// Shared across theme pages so switching themes doesn't refetch.
let cache = null;

const fetchPortfolio = async () => {
  const [about, projects, skills, experiences, settings] = await Promise.all([
    axiosClient.get('/about'),
    axiosClient.get('/projects'),
    axiosClient.get('/skills'),
    axiosClient.get('/experiences'),
    axiosClient.get('/settings').catch(() => ({ data: { data: {} } })),
  ]);
  const s = settings.data.data || {};
  return {
    about: about.data.data?.[0] || null,
    projects: projects.data.data || [],
    skills: skills.data.data || [],
    experiences: experiences.data.data || [],
    settings: { ...DEFAULT_SETTINGS, ...s, sections: { ...DEFAULT_SETTINGS.sections, ...(s.sections || {}) } },
  };
};

const toState = (data) => ({ status: data.about ? 'ready' : 'empty', data });

/**
 * Loads everything a public portfolio page needs.
 * status: 'loading' | 'ready' | 'empty' (no About record yet) | 'error'
 */
export const usePortfolioData = () => {
  const [state, setState] = useState(() => (cache ? toState(cache) : { status: 'loading', data: null }));
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let alive = true;
    fetchPortfolio()
      .then((data) => {
        cache = data;
        if (alive) setState(toState(data));
      })
      .catch((error) => alive && setState({ status: 'error', data: null, error }));
    return () => {
      alive = false;
    };
  }, [attempt]);

  const retry = useCallback(() => {
    setState({ status: 'loading', data: null });
    setAttempt((n) => n + 1);
  }, []);

  return { ...state, retry };
};

export const clearPortfolioCache = () => {
  cache = null;
};
