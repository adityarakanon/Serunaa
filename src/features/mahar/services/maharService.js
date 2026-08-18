import { supabase, isSupabaseConfigured } from '../../../services/supabaseClient';
import { SAMPLE_MAHAR, getCleanTemplateMahar } from '../../../utils/sampleData';

const isFullSampleUser = (userId) => {
  if (!userId || userId === 'default' || userId === 'dummy-user-shivaraka-123' || userId.includes('shivaraka')) {
    return true;
  }
  return false;
};

const getLocalData = (userId = 'default') => {
  try {
    const isSpecialPhase = userId.includes('_lamaran') || userId.includes('_after_wedding');
    if (isSpecialPhase) {
      return [];
    }
    const raw = localStorage.getItem(`seruna_mahar_${userId}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
    if (!isFullSampleUser(userId)) {
      localStorage.setItem(`seruna_mahar_${userId}`, JSON.stringify([]));
      return [];
    }
    localStorage.setItem(`seruna_mahar_${userId}`, JSON.stringify(SAMPLE_MAHAR));
    return SAMPLE_MAHAR;
  } catch (e) {
    if (userId.includes('_lamaran') || userId.includes('_after_wedding') || !isFullSampleUser(userId)) return [];
    return SAMPLE_MAHAR;
  }
};

const setLocalData = (userId = 'default', items) => {
  try {
    localStorage.setItem(`seruna_mahar_${userId}`, JSON.stringify(items));
  } catch (e) {}
};

export const maharService = {
  async getAll(userId = 'default') {
    const isSpecialPhase = userId.includes('_lamaran') || userId.includes('_after_wedding');
    if (isSpecialPhase) {
      return getLocalData(userId);
    }
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('mahar')
          .select('*')
          .eq('user_id', userId)
          .order('created_at', { ascending: true });

        if (!error && data && data.length > 0) {
          const formatted = data.map(item => ({
            id: item.id,
            item: item.item,
            status: item.status,
            harga: parseFloat(item.harga) || 0,
            keterangan: item.keterangan || ''
          }));
          setLocalData(userId, formatted);
          return formatted;
        }

        // If Supabase mahar table is empty for full sample user, auto-seed SAMPLE_MAHAR
        if (!error && !isSpecialPhase && isFullSampleUser(userId) && data && data.length === 0) {
          const seedPayload = SAMPLE_MAHAR.map(item => ({
            user_id: userId,
            item: item.item,
            status: item.status,
            harga: item.harga,
            keterangan: item.keterangan || ''
          }));

          const { data: seededData } = await supabase
            .from('mahar')
            .insert(seedPayload)
            .select();

          if (seededData && seededData.length > 0) {
            const formattedSeeded = seededData.map(item => ({
              id: item.id,
              item: item.item,
              status: item.status,
              harga: parseFloat(item.harga) || 0,
              keterangan: item.keterangan || ''
            }));
            setLocalData(userId, formattedSeeded);
            return formattedSeeded;
          }
        }
      } catch (err) {
        console.warn('Supabase fetch failed for mahar:', err);
      }
    }
    return getLocalData(userId);
  },

  async create(userId = 'default', itemData) {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('mahar')
          .insert([{
            user_id: userId,
            item: itemData.item,
            status: itemData.status || 'BELUM',
            harga: parseFloat(itemData.harga) || 0,
            keterangan: itemData.keterangan || ''
          }])
          .select();

        if (!error && data && data[0]) {
          const newItem = {
            id: data[0].id,
            item: data[0].item,
            status: data[0].status,
            harga: parseFloat(data[0].harga) || 0,
            keterangan: data[0].keterangan || ''
          };
          const items = getLocalData(userId);
          setLocalData(userId, [...items, newItem]);
          return newItem;
        }
      } catch (err) {
        console.warn('Supabase create mahar failed:', err);
      }
    }

    const items = getLocalData(userId);
    const newItem = {
      id: 'mahar_' + Date.now(),
      userId,
      ...itemData,
      harga: parseFloat(itemData.harga) || 0,
      createdAt: new Date().toISOString()
    };
    const updated = [...items, newItem];
    setLocalData(userId, updated);
    return newItem;
  },

  async update(id, itemData, userId = 'default') {
    if (isSupabaseConfigured) {
      try {
        await supabase
          .from('mahar')
          .update({
            item: itemData.item,
            status: itemData.status || 'BELUM',
            harga: parseFloat(itemData.harga) || 0,
            keterangan: itemData.keterangan || ''
          })
          .eq('id', id);
      } catch (err) {
        console.warn('Supabase update mahar failed:', err);
      }
    }

    const items = getLocalData(userId);
    const updated = items.map(item => item.id === id ? { 
      ...item, 
      ...itemData, 
      harga: parseFloat(itemData.harga) || 0,
      updatedAt: new Date().toISOString() 
    } : item);
    setLocalData(userId, updated);
    return { id, ...itemData };
  },

  async delete(id, userId = 'default') {
    if (isSupabaseConfigured) {
      try {
        await supabase.from('mahar').delete().eq('id', id);
      } catch (err) {
        console.warn('Supabase delete mahar failed:', err);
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
    const totalHarga = safeItems.reduce((sum, item) => 
      sum + (parseFloat(item.harga) || 0), 0
    );
    const totalSudah = safeItems
      .filter(i => i.status === 'SUDAH')
      .reduce((sum, item) => sum + (parseFloat(item.harga) || 0), 0);
    const totalBelum = safeItems
      .filter(i => i.status === 'BELUM')
      .reduce((sum, item) => sum + (parseFloat(item.harga) || 0), 0);
    
    const sudahCount = safeItems.filter(i => i.status === 'SUDAH').length;
    const progress = totalItems > 0 ? Math.round((sudahCount / totalItems) * 100) : 0;
    
    return {
      totalItems,
      totalHarga,
      totalSudah,
      totalBelum,
      sudahCount,
      progress
    };
  }
};
