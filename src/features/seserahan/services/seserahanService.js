import { supabase, isSupabaseConfigured } from '../../../services/supabaseClient';
import { SAMPLE_SESERAHAN, getCleanTemplateSeserahan } from '../../../utils/sampleData';

const isFullSampleUser = (userId) => {
  if (!userId || userId === 'default' || userId === 'dummy-user-shivaraka-123' || userId.includes('shivaraka')) {
    return true;
  }
  return false;
};

export const normalizeSeserahanCategory = (cat) => {
  if (!cat) return 'ALAT SHOLAT';
  const clean = String(cat).trim();
  if (clean.toUpperCase() === 'TOILETERS') return 'TOILETRIES';
  return clean;
};

export const normalizeSeserahanPihak = (pihak) => {
  if (!pihak) return 'WANITA';
  const clean = String(pihak).trim().toUpperCase();
  if (clean === 'PRIA' || clean === 'COWOK' || clean === 'COWO' || clean === 'CPP') return 'PRIA';
  return 'WANITA';
};

const normalizeItem = (item) => {
  if (!item) return item;
  return {
    ...item,
    kategori: normalizeSeserahanCategory(item.kategori),
    pihak: normalizeSeserahanPihak(item.pihak)
  };
};

const getLocalData = (userId = 'default') => {
  try {
    const isSpecialPhase = userId.includes('_lamaran') || userId.includes('_after_wedding');
    const raw = localStorage.getItem(`seruna_seserahan_${userId}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const normalized = parsed.map(normalizeItem);
        return normalized;
      }
    }
    if (isSpecialPhase) {
      localStorage.setItem(`seruna_seserahan_${userId}`, JSON.stringify([]));
      return [];
    }
    if (!isFullSampleUser(userId)) {
      localStorage.setItem(`seruna_seserahan_${userId}`, JSON.stringify([]));
      return [];
    }
    const normalizedSamples = SAMPLE_SESERAHAN.map(normalizeItem);
    localStorage.setItem(`seruna_seserahan_${userId}`, JSON.stringify(normalizedSamples));
    return normalizedSamples;
  } catch (e) {
    if (userId.includes('_lamaran') || userId.includes('_after_wedding')) return [];
    if (!isFullSampleUser(userId)) return [];
    return SAMPLE_SESERAHAN.map(normalizeItem);
  }
};

const setLocalData = (userId = 'default', items) => {
  try {
    const normalized = (items || []).map(normalizeItem);
    localStorage.setItem(`seruna_seserahan_${userId}`, JSON.stringify(normalized));
  } catch (e) {}
};

export const seserahanService = {
  async getAll(userId = 'default') {
    const isSpecialPhase = userId.includes('_lamaran') || userId.includes('_after_wedding');

    if (!isSpecialPhase && isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('seserahan')
          .select('*')
          .eq('user_id', userId)
          .order('created_at', { ascending: true });

        if (!error && data && data.length > 0) {
          const formatted = data.map(item => normalizeItem({
            id: item.id,
            pihak: normalizeSeserahanPihak(item.pihak),
            kategori: normalizeSeserahanCategory(item.kategori),
            item: item.item,
            brand: item.brand || '',
            budget: item.budget,
            aktual: item.aktual,
            status: item.status,
            link: item.link || ''
          }));
          setLocalData(userId, formatted);
          return formatted;
        }

        if (!error && isFullSampleUser(userId) && (!data || data.length === 0)) {
          const seedPayload = SAMPLE_SESERAHAN.map(item => ({
            user_id: userId,
            pihak: normalizeSeserahanPihak(item.pihak),
            kategori: item.kategori,
            item: item.item,
            brand: item.brand || '',
            budget: item.budget,
            aktual: item.aktual,
            status: item.status,
            link: item.link || ''
          }));

          const { data: seededData } = await supabase
            .from('seserahan')
            .insert(seedPayload)
            .select();

          if (seededData && seededData.length > 0) {
            const formattedSeeded = seededData.map(item => normalizeItem({
              id: item.id,
              pihak: item.pihak,
              kategori: item.kategori,
              item: item.item,
              brand: item.brand || '',
              budget: item.budget,
              aktual: item.aktual,
              status: item.status,
              link: item.link || ''
            }));
            setLocalData(userId, formattedSeeded);
            return formattedSeeded;
          }
        }
      } catch (err) {
        console.warn('Supabase fetch failed for seserahan:', err);
      }
    }
    return getLocalData(userId);
  },

  async create(userId = 'default', itemData) {
    const isSpecialPhase = userId.includes('_lamaran') || userId.includes('_after_wedding');
    const normalizedData = {
      ...itemData,
      pihak: normalizeSeserahanPihak(itemData.pihak),
      kategori: normalizeSeserahanCategory(itemData.kategori)
    };

    if (!isSpecialPhase && isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('seserahan')
          .insert([{
            user_id: userId,
            pihak: normalizedData.pihak,
            kategori: normalizedData.kategori,
            item: normalizedData.item,
            brand: normalizedData.brand || '',
            budget: parseFloat(normalizedData.budget) || 0,
            aktual: parseFloat(normalizedData.aktual) || 0,
            status: normalizedData.status || 'BELUM',
            link: normalizedData.link || ''
          }])
          .select();

        if (!error && data && data[0]) {
          const newItem = { id: data[0].id, ...normalizedData };
          const items = getLocalData(userId);
          setLocalData(userId, [...items, newItem]);
          return newItem;
        }
      } catch (err) {
        console.warn('Supabase create seserahan failed:', err);
      }
    }

    const items = getLocalData(userId);
    const newItem = {
      id: 'seserahan_' + Date.now(),
      userId,
      ...normalizedData,
      createdAt: new Date().toISOString()
    };
    const updated = [...items, newItem];
    setLocalData(userId, updated);
    return newItem;
  },

  async update(id, itemData, userId = 'default') {
    const isSpecialPhase = userId.includes('_lamaran') || userId.includes('_after_wedding');
    const normalizedData = {
      ...itemData,
      pihak: normalizeSeserahanPihak(itemData.pihak),
      kategori: normalizeSeserahanCategory(itemData.kategori)
    };

    if (!isSpecialPhase && isSupabaseConfigured) {
      try {
        await supabase
          .from('seserahan')
          .update({
            pihak: normalizedData.pihak,
            item: normalizedData.item,
            kategori: normalizedData.kategori,
            brand: normalizedData.brand || '',
            budget: parseFloat(normalizedData.budget) || 0,
            aktual: parseFloat(normalizedData.aktual) || 0,
            status: normalizedData.status || 'BELUM',
            link: normalizedData.link || ''
          })
          .eq('id', id);
      } catch (err) {
        console.warn('Supabase update seserahan failed:', err);
      }
    }

    const items = getLocalData(userId);
    const updated = items.map(item => item.id === id ? { ...item, ...normalizedData, updatedAt: new Date().toISOString() } : item);
    setLocalData(userId, updated);
    return { id, ...normalizedData };
  },

  async delete(id, userId = 'default') {
    const isSpecialPhase = userId.includes('_lamaran') || userId.includes('_after_wedding');

    if (!isSpecialPhase && isSupabaseConfigured) {
      try {
        await supabase.from('seserahan').delete().eq('id', id);
      } catch (err) {
        console.warn('Supabase delete seserahan failed:', err);
      }
    }

    const items = getLocalData(userId);
    const updated = items.filter(item => item.id !== id);
    setLocalData(userId, updated);
    return id;
  },

  calculateTotals(items) {
    const safeItems = items || [];
    const totalItems = safeItems.length;
    const totalBudget = safeItems.reduce((sum, item) => 
      sum + (parseFloat(item.budget) || 0), 0
    );
    const totalAktual = safeItems.reduce((sum, item) => 
      sum + (parseFloat(item.aktual) || 0), 0
    );
    
    const completedCount = safeItems.filter(i => i.status === 'SUDAH').length;
    const selisih = totalBudget - totalAktual;

    // Hitung per pihak (WANITA vs PRIA)
    const calcSubTotal = (pihakKey) => {
      const subset = safeItems.filter(i => (i.pihak || 'WANITA') === pihakKey);
      const subTotalItems = subset.length;
      const subTotalBudget = subset.reduce((sum, item) => sum + (parseFloat(item.budget) || 0), 0);
      const subTotalAktual = subset.reduce((sum, item) => sum + (parseFloat(item.aktual) || 0), 0);
      const subCompletedCount = subset.filter(i => i.status === 'SUDAH').length;
      const subSelisih = subTotalBudget - subTotalAktual;
      return {
        totalItems: subTotalItems,
        totalBudget: subTotalBudget,
        totalAktual: subTotalAktual,
        selisih: subSelisih,
        completedCount: subCompletedCount,
        progress: subTotalItems > 0 ? Math.round((subCompletedCount / subTotalItems) * 100) : 0
      };
    };

    const byPihak = {
      WANITA: calcSubTotal('WANITA'),
      PRIA: calcSubTotal('PRIA')
    };
    
    return {
      totalItems,
      totalBudget,
      totalAktual,
      selisih,
      completedCount,
      progress: totalItems > 0 ? Math.round((completedCount / totalItems) * 100) : 0,
      byPihak
    };
  }
};
