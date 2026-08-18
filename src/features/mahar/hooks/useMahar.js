import { useState, useEffect, useCallback } from 'react';
import { maharService } from '../services/maharService';

export function useMahar(userId = 'default') {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totals, setTotals] = useState({
    totalItems: 0,
    totalHarga: 0,
    totalSudah: 0,
    totalBelum: 0,
    sudahCount: 0,
    progress: 0
  });

  const loadItems = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await maharService.getAll(userId);
      setItems(data);
      setTotals(maharService.calculateTotals(data));
    } catch (err) {
      console.error('Error loading mahar items:', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  const createMahar = async (itemData) => {
    try {
      const result = await maharService.create(userId, itemData);
      await loadItems();
      return result;
    } catch (err) {
      console.error('Error creating mahar item:', err);
      throw err;
    }
  };

  const updateMahar = async (id, itemData) => {
    try {
      const result = await maharService.update(id, itemData, userId);
      await loadItems();
      return result;
    } catch (err) {
      console.error('Error updating mahar:', err);
      throw err;
    }
  };

  const deleteMahar = async (id) => {
    try {
      await maharService.delete(id, userId);
      await loadItems();
    } catch (err) {
      console.error('Error deleting mahar:', err);
      throw err;
    }
  };

  return {
    items,
    totals,
    loading,
    error,
    refreshMahar: loadItems,
    createMahar,
    updateMahar,
    deleteMahar
  };
}
