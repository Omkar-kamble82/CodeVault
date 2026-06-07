import { useState, useEffect } from 'react';
import { useAuth } from './useAuth';
import { subscribeLists, createList, deleteList } from '../lib/firestore';
import type { ProblemList } from '../types';

export const useLists = () => {
  const { user } = useAuth();
  const [lists, setLists] = useState<ProblemList[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      setLists([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsubscribe = subscribeLists(user.uid, (data) => {
      setLists(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const addList = async (name: string, description?: string) => {
    if (!user) throw new Error('Unauthenticated');
    setError(null);
    try {
      await createList(user.uid, name, description);
    } catch (err: any) {
      setError(err.message || 'Failed to create list');
      throw err;
    }
  };

  const removeList = async (listId: string) => {
    if (!user) throw new Error('Unauthenticated');
    setError(null);
    try {
      await deleteList(user.uid, listId);
    } catch (err: any) {
      setError(err.message || 'Failed to delete list');
      throw err;
    }
  };

  return {
    lists,
    loading,
    error,
    addList,
    removeList,
  };
};
