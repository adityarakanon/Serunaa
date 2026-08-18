import { useState, useEffect, useCallback } from 'react';
import { budgetService } from '../../budget/services/budgetService';
import { guestService } from '../../guest/services/guestService';
import { checklistService } from '../../checklist/services/checklistService';
import { usePhase, PHASES } from '../../../context/PhaseContext';

export function useDashboardStats(userId) {
  const { activePhase } = usePhase();
  const [stats, setStats] = useState({
    totalEstimasi: 0,
    totalAktual: 0,
    totalDibayar: 0,
    totalSisa: 0,
    totalGuests: 0,
    checklistProgress: 0,
    daysUntilWedding: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const baseUserId = userId || 'default';
  const effectiveUserId = activePhase === PHASES.PERNIKAHAN ? baseUserId : `${baseUserId}_${activePhase}`;

  const loadStats = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const [budgets, guests, checklists] = await Promise.all([
        budgetService.getAll(effectiveUserId),
        guestService.getAll(effectiveUserId),
        checklistService.getAll(effectiveUserId)
      ]);

      const budgetTotals = budgetService.calculateTotals(budgets);
      const guestStats = guestService.calculateStats(guests);
      const progress = checklistService.calculateProgress(checklists);

      const storedDate = localStorage.getItem('seruna_wedding_date') || '2027-07-24';
      const weddingDate = new Date(storedDate);
      const today = new Date();
      const daysUntil = Math.max(0, Math.ceil((weddingDate - today) / (1000 * 60 * 60 * 24)));

      setStats({
        totalEstimasi: budgetTotals.totalEstimasi,
        totalAktual: budgetTotals.totalAktual,
        totalDibayar: budgetTotals.totalDibayar,
        totalSisa: budgetTotals.totalSisa,
        totalGuests: guestStats.totalGuests,
        checklistProgress: progress,
        daysUntilWedding: daysUntil,
        weddingDateStr: storedDate
      });
    } catch (err) {
      console.error('Error loading stats:', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [effectiveUserId]);

  useEffect(() => {
    loadStats();
    
    const handleUpdate = () => {
      loadStats();
    };

    window.addEventListener('weddingDateUpdated', handleUpdate);
    return () => {
      window.removeEventListener('weddingDateUpdated', handleUpdate);
    };
  }, [loadStats]);

  return {
    stats,
    loading,
    error,
    refreshStats: loadStats
  };
}
