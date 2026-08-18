import { supabase, isSupabaseConfigured } from '../../../services/supabaseClient';
import { SAMPLE_ADMINISTRASI, getCleanTemplateAdministrasi } from '../../../utils/sampleData';

const isFullSampleUser = (userId) => {
  if (!userId || userId === 'default' || userId === 'dummy-user-shivaraka-123' || userId.includes('shivaraka')) {
    return true;
  }
  return false;
};

const getLocalData = (userId = 'default') => {
  try {
    const raw = localStorage.getItem(`seruna_administrasi_${userId}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        if (!isFullSampleUser(userId)) {
          const uncompleted = parsed.map(item => ({ ...item, isCompleted: false }));
          return uncompleted;
        }
        return parsed;
      }
    }
    if (!isFullSampleUser(userId)) {
      const cleanTemplates = getCleanTemplateAdministrasi();
      localStorage.setItem(`seruna_administrasi_${userId}`, JSON.stringify(cleanTemplates));
      return cleanTemplates;
    }
    localStorage.setItem(`seruna_administrasi_${userId}`, JSON.stringify(SAMPLE_ADMINISTRASI));
    return SAMPLE_ADMINISTRASI;
  } catch (e) {
    if (!isFullSampleUser(userId)) return getCleanTemplateAdministrasi();
    return SAMPLE_ADMINISTRASI;
  }
};

const setLocalData = (userId = 'default', items) => {
  try {
    localStorage.setItem(`seruna_administrasi_${userId}`, JSON.stringify(items));
  } catch (e) {}
};

export const administrasiService = {
  async getAll(userId = 'default') {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('administrasi')
          .select('*')
          .eq('user_id', userId)
          .order('no', { ascending: true });

        if (!error && data && data.length > 0) {
          const formatted = data.map(item => ({
            id: item.id,
            category: item.category,
            no: item.no,
            syarat: item.syarat,
            isCompleted: !isFullSampleUser(userId) ? false : !!item.is_completed
          }));
          setLocalData(userId, formatted);
          return formatted;
        }

        // If table is empty, seed initial data
        if (!error && data && data.length === 0) {
          const sourceTemplates = isFullSampleUser(userId) ? SAMPLE_ADMINISTRASI : getCleanTemplateAdministrasi();
          const seedPayload = sourceTemplates.map(item => ({
            user_id: userId,
            category: item.category,
            no: item.no,
            syarat: item.syarat,
            is_completed: isFullSampleUser(userId) ? Boolean(item.isCompleted) : false
          }));

          const { data: seededData } = await supabase
            .from('administrasi')
            .insert(seedPayload)
            .select();

          if (seededData && seededData.length > 0) {
            const formattedSeeded = seededData.map(item => ({
              id: item.id,
              category: item.category,
              no: item.no,
              syarat: item.syarat,
              isCompleted: !isFullSampleUser(userId) ? false : !!item.is_completed
            }));
            setLocalData(userId, formattedSeeded);
            return formattedSeeded;
          }
        }
      } catch (err) {
        console.warn('Supabase fetch failed for administrasi:', err);
      }
    }
    return getLocalData(userId);
  },

  async create(userId = 'default', itemData) {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('administrasi')
          .insert([{
            user_id: userId,
            category: itemData.category || 'Wanita',
            no: itemData.no || 1,
            syarat: itemData.syarat,
            is_completed: itemData.isCompleted || false
          }])
          .select();

        if (!error && data && data[0]) {
          const newItem = {
            id: data[0].id,
            category: data[0].category,
            no: data[0].no,
            syarat: data[0].syarat,
            isCompleted: !!data[0].is_completed
          };
          const items = getLocalData(userId);
          setLocalData(userId, [...items, newItem]);
          return newItem;
        }
      } catch (err) {
        console.warn('Supabase create administrasi failed:', err);
      }
    }

    const items = getLocalData(userId);
    const newItem = {
      id: 'admin_' + Date.now(),
      userId,
      ...itemData,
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
          .from('administrasi')
          .update({
            category: itemData.category,
            syarat: itemData.syarat,
            is_completed: itemData.isCompleted
          })
          .eq('id', id);
      } catch (err) {
        console.warn('Supabase update administrasi failed:', err);
      }
    }

    const items = getLocalData(userId);
    const updated = items.map(item => item.id === id ? { 
      ...item, 
      ...itemData 
    } : item);
    setLocalData(userId, updated);
    return { id, ...itemData };
  },

  async toggleComplete(id, isCompleted, userId = 'default') {
    if (isSupabaseConfigured) {
      try {
        await supabase
          .from('administrasi')
          .update({ is_completed: isCompleted })
          .eq('id', id);
      } catch (err) {
        console.warn('Supabase toggle administrasi failed:', err);
      }
    }

    const items = getLocalData(userId);
    const updated = items.map(item => item.id === id ? { 
      ...item, 
      isCompleted 
    } : item);
    setLocalData(userId, updated);
    return { id, isCompleted };
  },

  async delete(id, userId = 'default') {
    if (isSupabaseConfigured) {
      try {
        await supabase.from('administrasi').delete().eq('id', id);
      } catch (err) {
        console.warn('Supabase delete administrasi failed:', err);
      }
    }

    const items = getLocalData(userId);
    const updated = items.filter(item => item.id !== id);
    setLocalData(userId, updated);
    return id;
  }
};
