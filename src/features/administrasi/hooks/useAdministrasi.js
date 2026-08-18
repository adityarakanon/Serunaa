import { useState, useEffect, useCallback } from 'react';
import { administrasiService } from '../services/administrasiService';

export function useAdministrasi(userId = 'default') {
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadDocs = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await administrasiService.getAll(userId);
      setDocs(data);
    } catch (err) {
      console.error('Error loading administrasi docs:', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    loadDocs();
  }, [loadDocs]);

  const createDoc = async (docData) => {
    try {
      const result = await administrasiService.create(userId, docData);
      await loadDocs();
      return result;
    } catch (err) {
      console.error('Error creating administrasi doc:', err);
      throw err;
    }
  };

  const updateDoc = async (id, docData) => {
    try {
      const result = await administrasiService.update(id, docData, userId);
      await loadDocs();
      return result;
    } catch (err) {
      console.error('Error updating administrasi doc:', err);
      throw err;
    }
  };

  const toggleDoc = async (id, currentStatus) => {
    try {
      const newStatus = !currentStatus;
      setDocs(prev => prev.map(d => d.id === id ? { ...d, isCompleted: newStatus } : d));
      await administrasiService.toggleComplete(id, newStatus, userId);
    } catch (err) {
      console.error('Error toggling administrasi doc:', err);
      await loadDocs();
    }
  };

  const deleteDoc = async (id) => {
    try {
      await administrasiService.delete(id, userId);
      await loadDocs();
    } catch (err) {
      console.error('Error deleting administrasi doc:', err);
      throw err;
    }
  };

  return {
    docs,
    loading,
    error,
    createDoc,
    updateDoc,
    toggleDoc,
    deleteDoc,
    reload: loadDocs
  };
}
