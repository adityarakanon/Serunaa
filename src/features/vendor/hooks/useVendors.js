import { useState, useEffect, useCallback } from 'react';
import { vendorService } from '../services/vendorService';
import { usePhase, PHASES } from '../../../context/PhaseContext';

const categories = [
  'Semua',
  'Wedding Organizer',
  'Fotografer',
  'Videografer',
  'Venue',
  'Catering',
  'Dekorasi',
  'MUA',
  'MC',
  'Music/Band',
  'Souvenir'
];

export function useVendors(userId) {
  const { activePhase } = usePhase();
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const baseUserId = userId || 'default';
  const effectiveUserId = activePhase === PHASES.PERNIKAHAN ? baseUserId : `${baseUserId}_${activePhase}`;

  const loadVendors = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await vendorService.getAll(effectiveUserId);
      setVendors(data);
    } catch (err) {
      console.error('Error loading vendors:', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [effectiveUserId]);

  useEffect(() => {
    loadVendors();
  }, [loadVendors]);

  const createVendor = async (vendorData) => {
    try {
      const result = await vendorService.create(effectiveUserId, vendorData);
      await loadVendors();
      return result;
    } catch (err) {
      console.error('Error creating vendor:', err);
      throw err;
    }
  };

  const updateVendor = async (id, vendorData) => {
    try {
      const result = await vendorService.update(id, vendorData, effectiveUserId);
      await loadVendors();
      return result;
    } catch (err) {
      console.error('Error updating vendor:', err);
      throw err;
    }
  };

  const deleteVendor = async (id) => {
    try {
      await vendorService.delete(id, effectiveUserId);
      await loadVendors();
    } catch (err) {
      console.error('Error deleting vendor:', err);
      throw err;
    }
  };

  return {
    vendors,
    categories,
    loading,
    error,
    refreshVendors: loadVendors,
    createVendor,
    updateVendor,
    deleteVendor
  };
}
