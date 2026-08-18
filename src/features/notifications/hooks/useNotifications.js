import { useState, useEffect, useCallback } from 'react';
import { notificationService } from '../services/notificationService';

export function useNotifications(userId = 'default') {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadNotifications = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await notificationService.getAll(userId);
      setNotifications(data);
    } catch (err) {
      console.error('Error loading notifications:', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  const markAllAsRead = async () => {
    try {
      setNotifications(prev => prev.map(n => ({ ...n, isUnread: false })));
      await notificationService.markAllAsRead(userId);
    } catch (err) {
      console.error('Error marking notifications read:', err);
    }
  };

  const markAsRead = async (id) => {
    try {
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, isUnread: false } : n));
      await notificationService.markAsRead(id, userId);
    } catch (err) {
      console.error('Error marking notification read:', err);
    }
  };

  const unreadCount = notifications.filter(n => n.isUnread).length;

  return {
    notifications,
    unreadCount,
    loading,
    error,
    markAllAsRead,
    markAsRead,
    reload: loadNotifications
  };
}
