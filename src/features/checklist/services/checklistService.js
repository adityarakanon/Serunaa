import { supabase, isSupabaseConfigured } from '../../../services/supabaseClient';
import { SAMPLE_CHECKLISTS, getCleanTemplateChecklists } from '../../../utils/sampleData';

const isFullSampleUser = (userId) => {
  if (!userId || userId === 'default' || userId === 'dummy-user-shivaraka-123' || userId.includes('shivaraka')) {
    return true;
  }
  return false;
};

const getLocalData = (userId = 'default') => {
  try {
    const isSpecialPhase = userId.includes('_lamaran') || userId.includes('_after_wedding');
    const raw = localStorage.getItem(`seruna_checklists_${userId}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
    if (isSpecialPhase) {
      localStorage.setItem(`seruna_checklists_${userId}`, JSON.stringify([]));
      return [];
    }
    if (!isFullSampleUser(userId)) {
      const cleanTemplates = getCleanTemplateChecklists();
      localStorage.setItem(`seruna_checklists_${userId}`, JSON.stringify(cleanTemplates));
      return cleanTemplates;
    }
    localStorage.setItem(`seruna_checklists_${userId}`, JSON.stringify(SAMPLE_CHECKLISTS));
    return SAMPLE_CHECKLISTS;
  } catch (e) {
    if (userId.includes('_lamaran') || userId.includes('_after_wedding')) return [];
    if (!isFullSampleUser(userId)) return getCleanTemplateChecklists();
    return SAMPLE_CHECKLISTS;
  }
};

const setLocalData = (userId = 'default', items) => {
  try {
    localStorage.setItem(`seruna_checklists_${userId}`, JSON.stringify(items));
  } catch (e) {}
};

export const checklistService = {
  async getAll(userId = 'default') {
    const isSpecialPhase = userId.includes('_lamaran') || userId.includes('_after_wedding');

    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('checklists')
          .select('*')
          .eq('user_id', userId)
          .order('created_at', { ascending: true });

        if (!error && data) {
          const formatted = data.map(item => ({
            id: item.id,
            period: item.period,
            task: item.task,
            isCompleted: Boolean(item.is_completed)
          }));

          // Seed default Pernikahan sample if database is empty for Pernikahan
          if (!isSpecialPhase && isFullSampleUser(userId) && formatted.length === 0) {
            const seedPayload = SAMPLE_CHECKLISTS.map(item => ({
              user_id: userId,
              period: item.period,
              task: item.task,
              is_completed: false
            }));
            const { data: seededData } = await supabase
              .from('checklists')
              .insert(seedPayload)
              .select();

            if (seededData && seededData.length > 0) {
              const formattedSeeded = seededData.map(item => ({
                id: item.id,
                period: item.period,
                task: item.task,
                isCompleted: false
              }));
              setLocalData(userId, formattedSeeded);
              return formattedSeeded;
            }
          }

          setLocalData(userId, formatted);
          return formatted;
        }
      } catch (err) {
        console.warn('Supabase fetch failed for checklists:', err);
      }
    }
    return getLocalData(userId);
  },

  async toggleStatus(id, currentStatus, userId = 'default') {
    const newStatus = !currentStatus;

    if (isSupabaseConfigured) {
      try {
        await supabase
          .from('checklists')
          .update({ is_completed: newStatus })
          .eq('id', id);
      } catch (err) {
        console.warn('Supabase toggle checklist exception:', err);
      }
    }

    const items = getLocalData(userId);
    const updated = items.map(item => item.id === id ? { ...item, isCompleted: newStatus } : item);
    setLocalData(userId, updated);
    return { id, isCompleted: newStatus };
  },

  async toggleComplete(id, currentStatus, userId = 'default') {
    return this.toggleStatus(id, currentStatus, userId);
  },

  async create(userId = 'default', checklistData) {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('checklists')
          .insert([{
            user_id: userId,
            period: checklistData.period || 'H-6 Bulan',
            task: checklistData.task,
            is_completed: false
          }])
          .select();

        if (!error && data && data[0]) {
          const newItem = { id: data[0].id, ...checklistData, isCompleted: false };
          const items = getLocalData(userId);
          setLocalData(userId, [...items, newItem]);
          return newItem;
        }
      } catch (err) {
        console.warn('Supabase create checklist failed:', err);
      }
    }

    const items = getLocalData(userId);
    const newItem = {
      id: 'checklist_' + Date.now(),
      userId,
      ...checklistData,
      isCompleted: false,
      createdAt: new Date().toISOString()
    };
    const updated = [...items, newItem];
    setLocalData(userId, updated);
    return newItem;
  },

  async update(id, checklistData, userId = 'default') {
    if (isSupabaseConfigured) {
      try {
        await supabase
          .from('checklists')
          .update({
            period: checklistData.period,
            task: checklistData.task,
            is_completed: Boolean(checklistData.isCompleted)
          })
          .eq('id', id);
      } catch (err) {
        console.warn('Supabase update checklist failed:', err);
      }
    }

    const items = getLocalData(userId);
    const updated = items.map(item => item.id === id ? { 
      ...item, 
      period: checklistData.period, 
      task: checklistData.task,
      updatedAt: new Date().toISOString() 
    } : item);
    setLocalData(userId, updated);
    return { id, ...checklistData };
  },

  async delete(id, userId = 'default') {
    if (isSupabaseConfigured) {
      try {
        await supabase.from('checklists').delete().eq('id', id);
      } catch (err) {
        console.warn('Supabase delete checklist failed:', err);
      }
    }

    const items = getLocalData(userId);
    const updated = items.filter(item => item.id !== id);
    setLocalData(userId, updated);
    return id;
  },

  calculateProgress(checklists) {
    const safeChecklists = checklists || [];
    const totalTasks = safeChecklists.length;
    if (totalTasks === 0) return 0;
    
    const completedTasks = safeChecklists.filter(c => c.isCompleted).length;
    return Math.round((completedTasks / totalTasks) * 100);
  }
};
