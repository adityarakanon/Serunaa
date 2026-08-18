import { useState, useEffect, useCallback, useMemo } from 'react';
import { seserahanService, normalizeSeserahanCategory } from '../services/seserahanService';
import { usePhase, PHASES } from '../../../context/PhaseContext';

const DEFAULT_CATEGORIES = ['Semua', 'ALAT SHOLAT', 'TOILETRIES', 'MAKEUP', 'SKINCARE', 'PAKAIAN', 'AKSESORIS'];

export function useSeserahan(userId) {
  const { activePhase } = usePhase();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totals, setTotals] = useState({
    totalBudget: 0,
    totalAktual: 0,
    selisih: 0,
    completedCount: 0,
    totalItems: 0,
    progress: 0
  });

  const categories = useMemo(() => {
    const list = [...DEFAULT_CATEGORIES];
    (items || []).forEach(item => {
      const norm = normalizeSeserahanCategory(item.kategori);
      if (norm && !list.includes(norm)) {
        list.push(norm);
      }
    });
    return list;
  }, [items]);

  const baseUserId = userId || 'default';
  const effectiveUserId = activePhase === PHASES.PERNIKAHAN ? baseUserId : `${baseUserId}_${activePhase}`;

  const loadItems = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await seserahanService.getAll(effectiveUserId);
      setItems(data);
      setTotals(seserahanService.calculateTotals(data));
    } catch (err) {
      console.error('Error loading seserahan:', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [effectiveUserId]);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  const createSeserahan = async (itemData) => {
    try {
      const result = await seserahanService.create(effectiveUserId, itemData);
      await loadItems();
      return result;
    } catch (err) {
      console.error('Error creating seserahan:', err);
      throw err;
    }
  };

  const updateSeserahan = async (id, itemData) => {
    try {
      const result = await seserahanService.update(id, itemData, effectiveUserId);
      await loadItems();
      return result;
    } catch (err) {
      console.error('Error updating seserahan:', err);
      throw err;
    }
  };

  const deleteSeserahan = async (id) => {
    try {
      await seserahanService.delete(id, effectiveUserId);
      await loadItems();
    } catch (err) {
      console.error('Error deleting seserahan:', err);
      throw err;
    }
  };

  return {
    items,
    totals,
    categories,
    loading,
    error,
    refreshSeserahan: loadItems,
    createSeserahan,
    updateSeserahan,
    deleteSeserahan
  };
}
