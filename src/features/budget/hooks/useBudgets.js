import { useState, useEffect, useCallback } from 'react';
import { budgetService } from '../services/budgetService';
import { usePhase, PHASES } from '../../../context/PhaseContext';

export function useBudgets(userId) {
  const { activePhase } = usePhase();
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totals, setTotals] = useState({
    totalEstimasi: 0,
    totalAktual: 0,
    totalDibayar: 0,
    totalSisa: 0,
    selisih: 0
  });

  const baseUserId = userId || 'default';
  const effectiveUserId = activePhase === PHASES.PERNIKAHAN ? baseUserId : `${baseUserId}_${activePhase}`;

  const loadBudgets = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await budgetService.getAll(effectiveUserId);
      const safeData = Array.isArray(data) ? data : [];
      setBudgets(safeData);
      setTotals(budgetService.calculateTotals(safeData));
    } catch (err) {
      console.error('Error loading budgets:', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [effectiveUserId]);

  useEffect(() => {
    loadBudgets();
  }, [loadBudgets]);

  const createBudget = async (budgetData) => {
    try {
      const result = await budgetService.create(effectiveUserId, budgetData);
      await loadBudgets();
      return result;
    } catch (err) {
      console.error('Error creating budget:', err);
      throw err;
    }
  };

  const updateBudget = async (id, budgetData) => {
    try {
      const result = await budgetService.update(id, budgetData, effectiveUserId);
      await loadBudgets();
      return result;
    } catch (err) {
      console.error('Error updating budget:', err);
      throw err;
    }
  };

  const deleteBudget = async (id) => {
    try {
      await budgetService.delete(id, effectiveUserId);
      await loadBudgets();
    } catch (err) {
      console.error('Error deleting budget:', err);
      throw err;
    }
  };

  return {
    budgets,
    totals,
    loading,
    error,
    refreshBudgets: loadBudgets,
    createBudget,
    updateBudget,
    deleteBudget
  };
}
