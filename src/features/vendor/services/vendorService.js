import { supabase, isSupabaseConfigured } from '../../../services/supabaseClient';
import { SAMPLE_VENDORS } from '../../../utils/sampleData';

const isFullSampleUser = (userId) => {
  if (!userId || userId === 'default' || userId === 'dummy-user-shivaraka-123' || userId.includes('shivaraka')) {
    return true;
  }
  return false;
};

const getLocalData = (userId = 'default') => {
  try {
    const isSpecialPhase = userId.includes('_lamaran') || userId.includes('_after_wedding');
    const raw = localStorage.getItem(`seruna_vendors_${userId}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
    if (isSpecialPhase || !isFullSampleUser(userId)) {
      localStorage.setItem(`seruna_vendors_${userId}`, JSON.stringify([]));
      return [];
    }
    localStorage.setItem(`seruna_vendors_${userId}`, JSON.stringify(SAMPLE_VENDORS));
    return SAMPLE_VENDORS;
  } catch (e) {
    if (userId.includes('_lamaran') || userId.includes('_after_wedding') || !isFullSampleUser(userId)) return [];
    return SAMPLE_VENDORS;
  }
};

const setLocalData = (userId = 'default', items) => {
  try {
    localStorage.setItem(`seruna_vendors_${userId}`, JSON.stringify(items));
  } catch (e) {}
};

export const vendorService = {
  async getAll(userId = 'default') {
    const isSpecialPhase = userId.includes('_lamaran') || userId.includes('_after_wedding');

    if (!isSpecialPhase && isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('vendors')
          .select('*')
          .eq('user_id', userId)
          .order('created_at', { ascending: false });

        if (!error && data && data.length > 0) {
          const formatted = data.map(item => ({
            id: item.id,
            namaVendor: item.nama_vendor,
            kategori: item.kategori,
            alamat: item.alamat,
            noHP: item.no_hp,
            hargaPaket1: item.harga_paket1,
            hargaPaket2: item.harga_paket2,
            isSelected: item.is_selected,
            keterangan: item.keterangan
          }));
          setLocalData(userId, formatted);
          return formatted;
        }
      } catch (err) {
        console.warn('Supabase fetch failed for vendors:', err);
      }
    }
    return getLocalData(userId);
  },

  async create(userId = 'default', vendorData) {
    const isSpecialPhase = userId.includes('_lamaran') || userId.includes('_after_wedding');

    if (!isSpecialPhase && isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('vendors')
          .insert([{
            user_id: userId,
            nama_vendor: vendorData.namaVendor,
            kategori: vendorData.kategori,
            alamat: vendorData.alamat || '',
            no_hp: vendorData.noHP || '',
            harga_paket1: parseFloat(vendorData.hargaPaket1) || 0,
            harga_paket2: parseFloat(vendorData.hargaPaket2) || 0,
            is_selected: Boolean(vendorData.isSelected),
            keterangan: vendorData.keterangan || ''
          }])
          .select();

        if (!error && data && data[0]) {
          const newItem = { id: data[0].id, ...vendorData };
          const items = getLocalData(userId);
          setLocalData(userId, [...items, newItem]);
          return newItem;
        }
      } catch (err) {
        console.warn('Supabase create vendor failed:', err);
      }
    }

    const items = getLocalData(userId);
    const newItem = {
      id: 'vendor_' + Date.now(),
      userId,
      ...vendorData,
      createdAt: new Date().toISOString()
    };
    const updated = [...items, newItem];
    setLocalData(userId, updated);
    return newItem;
  },

  async update(id, vendorData, userId = 'default') {
    const isSpecialPhase = userId.includes('_lamaran') || userId.includes('_after_wedding');

    if (!isSpecialPhase && isSupabaseConfigured) {
      try {
        await supabase
          .from('vendors')
          .update({
            nama_vendor: vendorData.namaVendor,
            kategori: vendorData.kategori || 'Wedding Organizer',
            alamat: vendorData.alamat || '',
            no_hp: vendorData.noHP || '',
            harga_paket1: parseFloat(vendorData.hargaPaket1) || 0,
            harga_paket2: parseFloat(vendorData.hargaPaket2) || 0,
            is_selected: Boolean(vendorData.isSelected),
            keterangan: vendorData.keterangan || ''
          })
          .eq('id', id);
      } catch (err) {
        console.warn('Supabase update vendor failed:', err);
      }
    }

    const items = getLocalData(userId);
    const updated = items.map(item => item.id === id ? { ...item, ...vendorData, updatedAt: new Date().toISOString() } : item);
    setLocalData(userId, updated);
    return { id, ...vendorData };
  },

  async delete(id, userId = 'default') {
    const isSpecialPhase = userId.includes('_lamaran') || userId.includes('_after_wedding');

    if (!isSpecialPhase && isSupabaseConfigured) {
      try {
        await supabase.from('vendors').delete().eq('id', id);
      } catch (err) {
        console.warn('Supabase delete vendor failed:', err);
      }
    }

    const items = getLocalData(userId);
    const updated = items.filter(item => item.id !== id);
    setLocalData(userId, updated);
    return id;
  },

  groupByCategory(vendors) {
    const categories = [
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
    
    const safeVendors = vendors || [];
    const grouped = {};
    categories.forEach(category => {
      grouped[category] = safeVendors.filter(v => v.kategori === category);
    });
    
    return grouped;
  }
};
