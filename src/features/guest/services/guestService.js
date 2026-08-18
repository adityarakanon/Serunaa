import { supabase, isSupabaseConfigured } from '../../../services/supabaseClient';
import { SAMPLE_GUESTS } from '../../../utils/sampleData';

const isFullSampleUser = (userId) => {
  if (!userId || userId === 'default' || userId === 'dummy-user-shivaraka-123' || userId.includes('shivaraka')) {
    return true;
  }
  return false;
};

const getLocalData = (userId = 'default') => {
  try {
    const isSpecialPhase = userId.includes('_lamaran') || userId.includes('_after_wedding');
    const raw = localStorage.getItem(`seruna_guests_${userId}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
    if (isSpecialPhase || !isFullSampleUser(userId)) {
      localStorage.setItem(`seruna_guests_${userId}`, JSON.stringify([]));
      return [];
    }
    localStorage.setItem(`seruna_guests_${userId}`, JSON.stringify(SAMPLE_GUESTS));
    return SAMPLE_GUESTS;
  } catch (e) {
    if (userId.includes('_lamaran') || userId.includes('_after_wedding') || !isFullSampleUser(userId)) return [];
    return SAMPLE_GUESTS;
  }
};

const setLocalData = (userId = 'default', items) => {
  try {
    localStorage.setItem(`seruna_guests_${userId}`, JSON.stringify(items));
  } catch (e) {}
};

export const guestService = {
  async getAll(userId = 'default') {
    const isSpecialPhase = userId.includes('_lamaran') || userId.includes('_after_wedding');

    if (!isSpecialPhase && isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('guests')
          .select('*')
          .eq('user_id', userId)
          .order('created_at', { ascending: false });

        if (!error && data && data.length > 0) {
          const formatted = data.map(item => ({
            id: item.id,
            namaLengkap: item.nama_lengkap,
            relasi: item.relasi,
            statusRelasi: item.status_relasi,
            attendance: item.attendance,
            jumlahAnak: item.jumlah_anak,
            catatan: item.catatan
          }));
          setLocalData(userId, formatted);
          return formatted;
        }
      } catch (err) {
        console.warn('Supabase fetch failed for guests:', err);
      }
    }
    return getLocalData(userId);
  },

  async create(userId = 'default', guestData) {
    const isSpecialPhase = userId.includes('_lamaran') || userId.includes('_after_wedding');

    if (!isSpecialPhase && isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('guests')
          .insert([{
            user_id: userId,
            nama_lengkap: guestData.namaLengkap,
            relasi: guestData.relasi || 'CPW',
            status_relasi: guestData.statusRelasi || 'Teman',
            attendance: guestData.attendance || 'Belum Tahu',
            jumlah_anak: parseInt(guestData.jumlahAnak) || 0,
            catatan: guestData.catatan || ''
          }])
          .select();

        if (!error && data && data[0]) {
          const newItem = { id: data[0].id, ...guestData };
          const items = getLocalData(userId);
          setLocalData(userId, [...items, newItem]);
          return newItem;
        }
      } catch (err) {
        console.warn('Supabase create guest failed:', err);
      }
    }

    const items = getLocalData(userId);
    const newItem = {
      id: 'guest_' + Date.now(),
      userId,
      ...guestData,
      createdAt: new Date().toISOString()
    };
    const updated = [...items, newItem];
    setLocalData(userId, updated);
    return newItem;
  },

  async update(id, guestData, userId = 'default') {
    const isSpecialPhase = userId.includes('_lamaran') || userId.includes('_after_wedding');

    if (!isSpecialPhase && isSupabaseConfigured) {
      try {
        await supabase
          .from('guests')
          .update({
            nama_lengkap: guestData.namaLengkap,
            relasi: guestData.relasi || 'CPW',
            status_relasi: guestData.statusRelasi || 'Teman',
            attendance: guestData.attendance || 'Belum Tahu',
            jumlah_anak: parseInt(guestData.jumlahAnak) || 0,
            catatan: guestData.catatan || ''
          })
          .eq('id', id);
      } catch (err) {
        console.warn('Supabase update guest failed:', err);
      }
    }

    const items = getLocalData(userId);
    const updated = items.map(item => item.id === id ? { ...item, ...guestData, updatedAt: new Date().toISOString() } : item);
    setLocalData(userId, updated);
    return { id, ...guestData };
  },

  async delete(id, userId = 'default') {
    const isSpecialPhase = userId.includes('_lamaran') || userId.includes('_after_wedding');

    if (!isSpecialPhase && isSupabaseConfigured) {
      try {
        await supabase.from('guests').delete().eq('id', id);
      } catch (err) {
        console.warn('Supabase delete guest failed:', err);
      }
    }

    const items = getLocalData(userId);
    const updated = items.filter(item => item.id !== id);
    setLocalData(userId, updated);
    return id;
  },

  calculateStats(guests) {
    const safeGuests = guests || [];
    const totalGuests = safeGuests.length;
    const totalChildren = safeGuests.reduce((sum, guest) => 
      sum + (parseInt(guest.jumlahAnak) || 0), 0
    );
    
    const cpwCount = safeGuests.filter(g => g.relasi === 'CPW').length;
    const cppCount = safeGuests.filter(g => g.relasi === 'CPP').length;
    const keduanyaCount = safeGuests.filter(g => g.relasi === 'Keduanya').length;
    
    const attendingCount = safeGuests.filter(g => g.attendance === 'Ya').length;
    const notAttendingCount = safeGuests.filter(g => g.attendance === 'Tidak').length;
    const unknownCount = safeGuests.filter(g => g.attendance === 'Belum Tahu').length;
    
    const statusRelasiCount = {};
    safeGuests.forEach(guest => {
      const status = guest.statusRelasi || 'Lainnya';
      statusRelasiCount[status] = (statusRelasiCount[status] || 0) + 1;
    });
    
    return {
      totalGuests,
      totalChildren,
      cpwCount,
      cppCount,
      keduanyaCount,
      attendingCount,
      notAttendingCount,
      unknownCount,
      statusRelasiCount
    };
  }
};
