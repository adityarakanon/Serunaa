import { useState, useEffect, useCallback } from 'react';
import { guestService } from '../services/guestService';
import { usePhase, PHASES } from '../../../context/PhaseContext';

export function useGuests(userId) {
  const { activePhase } = usePhase();
  const [guests, setGuests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    totalGuests: 0,
    totalChildren: 0,
    cpwCount: 0,
    cppCount: 0,
    keduanyaCount: 0,
    attendingCount: 0,
    notAttendingCount: 0,
    unknownCount: 0,
    statusRelasiCount: {}
  });

  const baseUserId = userId || 'default';
  const effectiveUserId = activePhase === PHASES.PERNIKAHAN ? baseUserId : `${baseUserId}_${activePhase}`;

  const loadGuests = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await guestService.getAll(effectiveUserId);
      setGuests(data);
      setStats(guestService.calculateStats(data));
    } catch (err) {
      console.error('Error loading guests:', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [effectiveUserId]);

  useEffect(() => {
    loadGuests();
  }, [loadGuests]);

  const createGuest = async (guestData) => {
    try {
      const result = await guestService.create(effectiveUserId, guestData);
      await loadGuests();
      return result;
    } catch (err) {
      console.error('Error creating guest:', err);
      throw err;
    }
  };

  const updateGuest = async (id, guestData) => {
    try {
      const result = await guestService.update(id, guestData, effectiveUserId);
      await loadGuests();
      return result;
    } catch (err) {
      console.error('Error updating guest:', err);
      throw err;
    }
  };

  const deleteGuest = async (id) => {
    try {
      await guestService.delete(id, effectiveUserId);
      await loadGuests();
    } catch (err) {
      console.error('Error deleting guest:', err);
      throw err;
    }
  };

  return {
    guests,
    stats,
    loading,
    error,
    refreshGuests: loadGuests,
    createGuest,
    updateGuest,
    deleteGuest
  };
}
