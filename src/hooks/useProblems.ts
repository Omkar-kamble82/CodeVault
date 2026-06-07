import { useState, useEffect } from 'react';
import { useAuth } from './useAuth';
import {
  subscribeProblems,
  addProblem,
  deleteProblem,
  addSolution,
  updateSolution,
  deleteSolution,
} from '../lib/firestore';
import type { Problem, DifficultyType, Solution } from '../types';

export const useProblems = (listId: string) => {
  const { user } = useAuth();
  const [problems, setProblems] = useState<Problem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user || !listId) {
      setProblems([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsubscribe = subscribeProblems(user.uid, listId, (data) => {
      setProblems(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user, listId]);

  const createProblem = async (problemData: {
    title: string;
    difficulty: DifficultyType;
    leetcodeLink: string;
    tags?: string[];
  }) => {
    if (!user) throw new Error('Unauthenticated');
    setError(null);
    try {
      return await addProblem(user.uid, listId, problemData);
    } catch (err: any) {
      setError(err.message || 'Failed to add problem');
      throw err;
    }
  };

  const removeProblem = async (problemId: string) => {
    if (!user) throw new Error('Unauthenticated');
    setError(null);
    try {
      await deleteProblem(user.uid, listId, problemId);
    } catch (err: any) {
      setError(err.message || 'Failed to delete problem');
      throw err;
    }
  };

  const createSolution = async (problemId: string, solution: Omit<Solution, 'id'>) => {
    if (!user) throw new Error('Unauthenticated');
    setError(null);
    try {
      await addSolution(user.uid, listId, problemId, solution);
    } catch (err: any) {
      setError(err.message || 'Failed to add solution');
      throw err;
    }
  };

  const editSolution = async (
    problemId: string,
    solutionId: string,
    updatedFields: Partial<Omit<Solution, 'id'>>
  ) => {
    if (!user) throw new Error('Unauthenticated');
    setError(null);
    try {
      await updateSolution(user.uid, listId, problemId, solutionId, updatedFields);
    } catch (err: any) {
      setError(err.message || 'Failed to update solution');
      throw err;
    }
  };

  const removeSolution = async (problemId: string, solutionId: string) => {
    if (!user) throw new Error('Unauthenticated');
    setError(null);
    try {
      await deleteSolution(user.uid, listId, problemId, solutionId);
    } catch (err: any) {
      setError(err.message || 'Failed to delete solution');
      throw err;
    }
  };

  return {
    problems,
    loading,
    error,
    createProblem,
    removeProblem,
    createSolution,
    editSolution,
    removeSolution,
  };
};
