import { useCallback, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import {
  SAMPLE_SERVICES,
  SAMPLE_NOTIFICATIONS,
  SAMPLE_EXAMS,
  SAMPLE_ANNOUNCEMENTS,
} from '@/lib/sampleData';
import type {
  ServiceItem,
  JobNotification,
  ExamInfo,
  Announcement,
} from '@/lib/types';

export function useServices() {
  const [services, setServices] = useState<ServiceItem[]>(SAMPLE_SERVICES);
  const [loading, setLoading] = useState(true);
  const [usingSample, setUsingSample] = useState(!isSupabaseConfigured);

  const refresh = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setServices(SAMPLE_SERVICES);
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true });
    if (error || !data || data.length === 0) {
      setServices(SAMPLE_SERVICES);
      setUsingSample(true);
    } else {
      setServices(data as ServiceItem[]);
      setUsingSample(false);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { services, loading, usingSample, refresh };
}

export function useNotifications() {
  const [items, setItems] = useState<JobNotification[]>(SAMPLE_NOTIFICATIONS);
  const [loading, setLoading] = useState(true);
  const [usingSample, setUsingSample] = useState(!isSupabaseConfigured);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }
    (async () => {
      const { data, error } = await supabase
        .from('job_notifications')
        .select('*')
        .eq('is_published', true)
        .order('created_at', { ascending: false });
      if (error || !data || data.length === 0) {
        setItems(SAMPLE_NOTIFICATIONS);
        setUsingSample(true);
      } else {
        setItems(data as JobNotification[]);
        setUsingSample(false);
      }
      setLoading(false);
    })();
  }, []);

  return { items, loading, usingSample };
}

export function useExams() {
  const [items, setItems] = useState<ExamInfo[]>(SAMPLE_EXAMS);
  const [loading, setLoading] = useState(true);
  const [usingSample, setUsingSample] = useState(!isSupabaseConfigured);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }
    (async () => {
      const { data, error } = await supabase
        .from('exams')
        .select('*')
        .eq('is_published', true)
        .order('created_at', { ascending: false });
      if (error || !data || data.length === 0) {
        setItems(SAMPLE_EXAMS);
        setUsingSample(true);
      } else {
        setItems(data as ExamInfo[]);
        setUsingSample(false);
      }
      setLoading(false);
    })();
  }, []);

  return { items, loading, usingSample };
}

export function useAnnouncements() {
  const [items, setItems] = useState<Announcement[]>(SAMPLE_ANNOUNCEMENTS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }
    (async () => {
      const { data } = await supabase
        .from('announcements')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false })
        .limit(5);
      if (data && data.length > 0) {
        setItems(data as Announcement[]);
      }
      setLoading(false);
    })();
  }, []);

  return { items, loading };
}
