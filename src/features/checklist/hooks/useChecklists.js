import { useState, useEffect, useCallback } from 'react';
import { checklistService } from '../services/checklistService';
import { usePhase, PHASES } from '../../../context/PhaseContext';

const periods = ['H-6 Bulan', 'H-5 Bulan', 'H-4 Bulan', 'H-3 Bulan', 'H-2 Bulan', 'H-1 Bulan'];

export function useChecklists(userId = 'default') {
  const { activePhase } = usePhase();
  const [checklists, setChecklists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [progress, setProgress] = useState(0);

  const effectiveUserId = activePhase === PHASES.PERNIKAHAN ? userId : `${userId}_${activePhase}`;

  const loadChecklists = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await checklistService.getAll(effectiveUserId);
      setChecklists(data);
      setProgress(checklistService.calculateProgress(data));
    } catch (err) {
      console.error('Error loading checklists:', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [effectiveUserId]);

  useEffect(() => {
    loadChecklists();
  }, [loadChecklists]);

  const toggleComplete = async (id, isCompleted) => {
    const updated = checklists.map(item => 
      item.id === id ? { ...item, isCompleted: !isCompleted } : item
    );
    setChecklists(updated);
    setProgress(checklistService.calculateProgress(updated));

    try {
      await checklistService.toggleStatus(id, isCompleted, effectiveUserId);
    } catch (err) {
      console.error('Error toggling checklist status:', err);
    }
  };

  const createChecklist = async (checklistData) => {
    try {
      const result = await checklistService.create(effectiveUserId, checklistData);
      await loadChecklists();
      return result;
    } catch (err) {
      console.error('Error creating checklist item:', err);
      throw err;
    }
  };

  const updateChecklist = async (id, checklistData) => {
    try {
      const result = await checklistService.update(id, checklistData, effectiveUserId);
      await loadChecklists();
      return result;
    } catch (err) {
      console.error('Error updating checklist item:', err);
      throw err;
    }
  };

  const deleteChecklist = async (id) => {
    try {
      await checklistService.delete(id, effectiveUserId);
      await loadChecklists();
    } catch (err) {
      console.error('Error deleting checklist item:', err);
      throw err;
    }
  };

  return {
    checklists,
    progress,
    periods,
    loading,
    error,
    refreshChecklists: loadChecklists,
    toggleComplete,
    createChecklist,
    updateChecklist,
    deleteChecklist
  };
}
