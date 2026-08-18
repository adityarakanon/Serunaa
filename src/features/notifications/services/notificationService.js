import { supabase, isSupabaseConfigured } from '../../../services/supabaseClient';
import { SAMPLE_NOTIFICATIONS } from '../../../utils/sampleData';
import { budgetService } from '../../budget/services/budgetService';
import { formatCurrency } from '../../../utils/formatters';

const getLocalData = (userId = 'default') => {
  try {
    const raw = localStorage.getItem(`seruna_notifications_${userId}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.length > 0) return parsed;
    }
    localStorage.setItem(`seruna_notifications_${userId}`, JSON.stringify(SAMPLE_NOTIFICATIONS));
    return SAMPLE_NOTIFICATIONS;
  } catch (e) {
    return SAMPLE_NOTIFICATIONS;
  }
};

const setLocalData = (userId = 'default', items) => {
  try {
    localStorage.setItem(`seruna_notifications_${userId}`, JSON.stringify(items));
  } catch (e) {}
};

export const notificationService = {
  async getAll(userId = 'default') {
    let list = [];

    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('notifications')
          .select('*')
          .order('created_at', { ascending: false });

        if (!error && data && data.length > 0) {
          list = data.map(item => ({
            id: item.id,
            type: item.type || 'aktivitas',
            category: item.category || 'Aktivitas',
            title: item.title,
            desc: item.desc,
            time: item.time || new Date(item.created_at).toLocaleDateString('id-ID'),
            isUnread: !!item.is_unread,
            link: item.link || '/'
          }));
        } else if (!error && data && data.length === 0) {
          // Initial seed
          const seedPayload = SAMPLE_NOTIFICATIONS.map(item => ({
            user_id: userId,
            type: item.type,
            category: item.category,
            title: item.title,
            desc: item.desc,
            time: item.time,
            is_unread: item.isUnread,
            link: item.link
          }));

          const { data: seededData } = await supabase
            .from('notifications')
            .insert(seedPayload)
            .select();

          if (seededData && seededData.length > 0) {
            list = seededData.map(item => ({
              id: item.id,
              type: item.type,
              category: item.category,
              title: item.title,
              desc: item.desc,
              time: item.time,
              isUnread: !!item.is_unread,
              link: item.link
            }));
          }
        }
      } catch (err) {
        console.warn('Supabase fetch failed for notifications:', err);
      }
    }

    if (list.length === 0) {
      list = getLocalData(userId);
    }

    // Auto-check budget deadlines and generate payment due date alerts
    try {
      const budgetItems = await budgetService.getAll(userId);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      for (const item of budgetItems) {
        if (item.status === 'BELUM' && item.jatuhTempo) {
          const dueDate = new Date(item.jatuhTempo);
          if (!isNaN(dueDate.getTime())) {
            const diffTime = dueDate.getTime() - today.getTime();
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            // Alert if due within 7 days or overdue
            if (diffDays <= 7) {
              const notifTitle = diffDays < 0 
                ? `Jatuh Tempo Pembayaran Terlewat: ${item.itemName}`
                : diffDays === 0
                ? `Jatuh Tempo Hari Ini: ${item.itemName}`
                : `Jatuh Tempo Pembayaran (H-${diffDays}): ${item.itemName}`;

              const alreadyExists = list.some(n => n.title === notifTitle);
              if (!alreadyExists) {
                const sisa = parseFloat(item.sisaPembayaran) || parseFloat(item.estimasiBudget) || 0;
                const desc = `Sisa pembayaran ${formatCurrency(sisa)} ${diffDays < 0 ? 'telah melewati tanggal jatuh tempo' : 'jatuh tempo pada ' + item.jatuhTempo}.`;

                await this.create(userId, {
                  type: 'deadline',
                  category: 'Deadline',
                  title: notifTitle,
                  desc,
                  time: 'Baru saja',
                  isUnread: true,
                  link: '/budget'
                });

                // Add to memory list
                list.unshift({
                  id: 'notif_auto_' + Date.now(),
                  type: 'deadline',
                  category: 'Deadline',
                  title: notifTitle,
                  desc,
                  time: 'Baru saja',
                  isUnread: true,
                  link: '/budget'
                });
              }
            }
          }
        }
      }
    } catch (e) {
      console.warn('Auto deadline check failed:', e);
    }

    setLocalData(userId, list);
    return list;
  },

  async create(userId = 'default', notifData) {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('notifications')
          .insert([{
            user_id: userId,
            type: notifData.type || 'aktivitas',
            category: notifData.category || 'Aktivitas',
            title: notifData.title,
            desc: notifData.desc || '',
            time: notifData.time || 'Baru saja',
            is_unread: notifData.isUnread !== undefined ? notifData.isUnread : true,
            link: notifData.link || '/'
          }])
          .select();

        if (!error && data && data[0]) {
          const newItem = {
            id: data[0].id,
            type: data[0].type,
            category: data[0].category,
            title: data[0].title,
            desc: data[0].desc,
            time: data[0].time,
            isUnread: !!data[0].is_unread,
            link: data[0].link
          };
          const items = getLocalData(userId);
          setLocalData(userId, [newItem, ...items]);
          return newItem;
        }
      } catch (err) {
        console.warn('Supabase create notification failed:', err);
      }
    }

    const items = getLocalData(userId);
    const newItem = {
      id: 'notif_' + Date.now(),
      userId,
      ...notifData,
      time: notifData.time || 'Baru saja',
      isUnread: true,
      createdAt: new Date().toISOString()
    };
    const updated = [newItem, ...items];
    setLocalData(userId, updated);
    return newItem;
  },

  async notifyActivity(userId = 'default', { category = 'Aktivitas', title, desc, link = '/' }) {
    return this.create(userId, {
      type: 'pasangan',
      category,
      title,
      desc,
      time: 'Baru saja',
      isUnread: true,
      link
    });
  },

  async markAllAsRead(userId = 'default') {
    if (isSupabaseConfigured) {
      try {
        await supabase
          .from('notifications')
          .update({ is_unread: false })
          .eq('user_id', userId);
      } catch (err) {
        console.warn('Supabase markAllAsRead failed:', err);
      }
    }

    const items = getLocalData(userId);
    const updated = items.map(item => ({ ...item, isUnread: false }));
    setLocalData(userId, updated);
    return updated;
  },

  async markAsRead(id, userId = 'default') {
    if (isSupabaseConfigured) {
      try {
        await supabase
          .from('notifications')
          .update({ is_unread: false })
          .eq('id', id);
      } catch (err) {
        console.warn('Supabase markAsRead failed:', err);
      }
    }

    const items = getLocalData(userId);
    const updated = items.map(item => item.id === id ? { ...item, isUnread: false } : item);
    setLocalData(userId, updated);
    return updated;
  }
};
