import { supabase, isSupabaseConfigured } from './supabaseClient';

export const phaseItemService = {
  async getItems(tableName, storageKey, userId = 'default') {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from(tableName)
          .select('*')
          .eq('user_id', userId)
          .order('created_at', { ascending: false });

        if (!error && data) {
          localStorage.setItem(storageKey, JSON.stringify(data));
          return data;
        }
      } catch (err) {
        console.warn(`Supabase fetch failed for ${tableName}:`, err);
      }
    }
    return this.getLocal(storageKey);
  },

  async createItem(tableName, storageKey, userId = 'default', itemData) {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from(tableName)
          .insert([{ user_id: userId, ...itemData }])
          .select();

        if (!error && data && data[0]) {
          const newItem = data[0];
          const current = this.getLocal(storageKey);
          localStorage.setItem(storageKey, JSON.stringify([newItem, ...current]));
          return newItem;
        }
      } catch (err) {
        console.warn(`Supabase create failed for ${tableName}:`, err);
      }
    }

    const current = this.getLocal(storageKey);
    const newItem = {
      id: `${tableName}_${Date.now()}`,
      user_id: userId,
      ...itemData,
      createdAt: new Date().toISOString()
    };
    const updated = [newItem, ...current];
    localStorage.setItem(storageKey, JSON.stringify(updated));
    return newItem;
  },

  async updateItem(tableName, storageKey, id, itemData) {
    if (isSupabaseConfigured) {
      try {
        await supabase
          .from(tableName)
          .update(itemData)
          .eq('id', id);
      } catch (err) {
        console.warn(`Supabase update failed for ${tableName}:`, err);
      }
    }

    const current = this.getLocal(storageKey);
    const updated = current.map(item => item.id === id ? { ...item, ...itemData } : item);
    localStorage.setItem(storageKey, JSON.stringify(updated));
    return { id, ...itemData };
  },

  async deleteItem(tableName, storageKey, id) {
    if (isSupabaseConfigured) {
      try {
        await supabase
          .from(tableName)
          .delete()
          .eq('id', id);
      } catch (err) {
        console.warn(`Supabase delete failed for ${tableName}:`, err);
      }
    }

    const current = this.getLocal(storageKey);
    const updated = current.filter(item => item.id !== id);
    localStorage.setItem(storageKey, JSON.stringify(updated));
    return id;
  },

  getLocal(storageKey) {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }
};
