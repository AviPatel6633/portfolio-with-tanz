import { useCallback, useEffect, useState } from 'react';
import axiosClient, { getErrorMessage, getFieldErrors } from '../api/axiosClient';
import { useToast } from '../components/admin/Toast';
import { clearPortfolioCache } from './usePortfolioData';

/**
 * List + create/update/delete for one admin resource (e.g. "/projects"),
 * with loading/saving state, toasts and API field errors.
 */
export const useAdminResource = (endpoint, label) => {
  const toast = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  const reload = useCallback(
    () =>
      axiosClient
        .get(endpoint)
        .then((res) => setItems(res.data.data || []))
        .catch((err) => toast.error(getErrorMessage(err, `Could not load ${label}`)))
        .finally(() => setLoading(false)),
    [endpoint, label, toast],
  );

  useEffect(() => {
    reload();
  }, [reload]);

  /** Returns true on success. */
  const save = async (id, payload) => {
    setSaving(true);
    setFieldErrors({});
    try {
      if (id) await axiosClient.put(`${endpoint}/${id}`, payload);
      else await axiosClient.post(endpoint, payload);
      toast.success(`${label} saved`);
      clearPortfolioCache();
      await reload();
      return true;
    } catch (err) {
      setFieldErrors(getFieldErrors(err));
      toast.error(getErrorMessage(err, `Could not save ${label}`));
      return false;
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id, confirmText = `Delete this ${label}?`) => {
    if (!window.confirm(confirmText)) return;
    try {
      await axiosClient.delete(`${endpoint}/${id}`);
      toast.success(`${label} deleted`);
      clearPortfolioCache();
      await reload();
    } catch (err) {
      toast.error(getErrorMessage(err, `Could not delete ${label}`));
    }
  };

  return { items, setItems, loading, saving, fieldErrors, setFieldErrors, reload, save, remove };
};
