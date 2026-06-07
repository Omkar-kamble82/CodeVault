import {
  collection,
  doc,
  addDoc,
  getDocs,
  deleteDoc,
  query,
  orderBy,
  onSnapshot,
  runTransaction,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import type { ProblemList, Problem, Solution, DifficultyType } from '../types';

// ==========================================
// LISTS CRUD
// ==========================================

// Get real-time lists list
export const subscribeLists = (
  userId: string,
  callback: (lists: ProblemList[]) => void
) => {
  const listsRef = collection(db, 'users', userId, 'lists');
  const q = query(listsRef, orderBy('createdAt', 'desc'));

  return onSnapshot(q, (snapshot) => {
    const lists: ProblemList[] = [];
    snapshot.forEach((doc) => {
      const data = doc.data();
      lists.push({
        id: doc.id,
        name: data.name,
        description: data.description || '',
        createdAt: data.createdAt,
        problemCount: data.problemCount || 0,
      });
    });
    callback(lists);
  });
};

// Subscribe to details of a single list
export const subscribeListDetails = (
  userId: string,
  listId: string,
  callback: (list: ProblemList | null) => void
) => {
  const listRef = doc(db, 'users', userId, 'lists', listId);
  return onSnapshot(listRef, (docSnap) => {
    if (docSnap.exists()) {
      const data = docSnap.data();
      callback({
        id: docSnap.id,
        name: data.name,
        description: data.description || '',
        createdAt: data.createdAt,
        problemCount: data.problemCount || 0,
      });
    } else {
      callback(null);
    }
  });
};

// Create a new list
export const createList = async (
  userId: string,
  name: string,
  description?: string
) => {
  const listsRef = collection(db, 'users', userId, 'lists');
  return await addDoc(listsRef, {
    name,
    description: description || '',
    createdAt: serverTimestamp(),
    problemCount: 0,
  });
};

// Delete a list and all its problems
export const deleteList = async (userId: string, listId: string) => {
  const listRef = doc(db, 'users', userId, 'lists', listId);
  // Note: Firestore subcollections are not automatically deleted when parent is deleted.
  // For safety and clean-up, we first delete all problems under this list.
  const problemsRef = collection(db, 'users', userId, 'lists', listId, 'problems');
  const problemsSnap = await getDocs(problemsRef);
  
  // Delete all problem docs in the subcollection
  const deletePromises = problemsSnap.docs.map((doc) => deleteDoc(doc.ref));
  await Promise.all(deletePromises);

  // Delete the list itself
  return await deleteDoc(listRef);
};

// ==========================================
// PROBLEMS CRUD
// ==========================================

// Subscribe to real-time problems in a list
export const subscribeProblems = (
  userId: string,
  listId: string,
  callback: (problems: Problem[]) => void
) => {
  const problemsRef = collection(db, 'users', userId, 'lists', listId, 'problems');
  const q = query(problemsRef, orderBy('createdAt', 'desc'));

  return onSnapshot(q, (snapshot) => {
    const problems: Problem[] = [];
    snapshot.forEach((doc) => {
      const data = doc.data();
      problems.push({
        id: doc.id,
        title: data.title,
        difficulty: data.difficulty,
        leetcodeLink: data.leetcodeLink,
        tags: data.tags || [],
        createdAt: data.createdAt,
        solutions: data.solutions || [],
      });
    });
    callback(problems);
  });
};

// Add problem to a list (Transaction to update count)
export const addProblem = async (
  userId: string,
  listId: string,
  problemData: {
    title: string;
    difficulty: DifficultyType;
    leetcodeLink: string;
    tags?: string[];
  }
) => {
  const listRef = doc(db, 'users', userId, 'lists', listId);
  const problemsRef = collection(db, 'users', userId, 'lists', listId, 'problems');
  const newProblemRef = doc(problemsRef); // Pre-generate id

  await runTransaction(db, async (transaction) => {
    const listSnap = await transaction.get(listRef);
    if (!listSnap.exists()) {
      throw new Error('List does not exist');
    }

    const currentCount = listSnap.data().problemCount || 0;
    
    // Set problem doc
    transaction.set(newProblemRef, {
      title: problemData.title,
      difficulty: problemData.difficulty,
      leetcodeLink: problemData.leetcodeLink,
      tags: problemData.tags || [],
      createdAt: serverTimestamp(),
      solutions: [],
    });

    // Update parent list count
    transaction.update(listRef, {
      problemCount: currentCount + 1,
    });
  });

  return newProblemRef.id;
};

// Delete problem from a list (Transaction to update count)
export const deleteProblem = async (
  userId: string,
  listId: string,
  problemId: string
) => {
  const listRef = doc(db, 'users', userId, 'lists', listId);
  const problemRef = doc(db, 'users', userId, 'lists', listId, 'problems', problemId);

  await runTransaction(db, async (transaction) => {
    const listSnap = await transaction.get(listRef);
    if (!listSnap.exists()) {
      throw new Error('List does not exist');
    }

    const currentCount = listSnap.data().problemCount || 0;

    // Delete problem doc
    transaction.delete(problemRef);

    // Update parent list count
    transaction.update(listRef, {
      problemCount: Math.max(0, currentCount - 1),
    });
  });
};

// ==========================================
// SOLUTIONS CRUD (Array Operations inside Problem)
// ==========================================

// Add a solution to a problem (Max 5)
export const addSolution = async (
  userId: string,
  listId: string,
  problemId: string,
  newSolution: Omit<Solution, 'id'>
) => {
  const problemRef = doc(db, 'users', userId, 'lists', listId, 'problems', problemId);

  await runTransaction(db, async (transaction) => {
    const problemSnap = await transaction.get(problemRef);
    if (!problemSnap.exists()) {
      throw new Error('Problem does not exist');
    }

    const problemData = problemSnap.data() as Problem;
    const currentSolutions = problemData.solutions || [];

    if (currentSolutions.length >= 5) {
      throw new Error('Maximum of 5 solutions reached');
    }

    // Generate dynamic simple ID
    const solutionId = Math.random().toString(36).substring(2, 11);
    const solutionWithId: Solution = {
      ...newSolution,
      id: solutionId,
    };

    const updatedSolutions = [...currentSolutions, solutionWithId];
    transaction.update(problemRef, {
      solutions: updatedSolutions,
    });
  });
};

// Update an existing solution in a problem
export const updateSolution = async (
  userId: string,
  listId: string,
  problemId: string,
  solutionId: string,
  updatedFields: Partial<Omit<Solution, 'id'>>
) => {
  const problemRef = doc(db, 'users', userId, 'lists', listId, 'problems', problemId);

  await runTransaction(db, async (transaction) => {
    const problemSnap = await transaction.get(problemRef);
    if (!problemSnap.exists()) {
      throw new Error('Problem does not exist');
    }

    const problemData = problemSnap.data() as Problem;
    const currentSolutions = problemData.solutions || [];

    const updatedSolutions = currentSolutions.map((sol) => {
      if (sol.id === solutionId) {
        return { ...sol, ...updatedFields };
      }
      return sol;
    });

    transaction.update(problemRef, {
      solutions: updatedSolutions,
    });
  });
};

// Delete a solution from a problem
export const deleteSolution = async (
  userId: string,
  listId: string,
  problemId: string,
  solutionId: string
) => {
  const problemRef = doc(db, 'users', userId, 'lists', listId, 'problems', problemId);

  await runTransaction(db, async (transaction) => {
    const problemSnap = await transaction.get(problemRef);
    if (!problemSnap.exists()) {
      throw new Error('Problem does not exist');
    }

    const problemData = problemSnap.data() as Problem;
    const currentSolutions = problemData.solutions || [];

    const updatedSolutions = currentSolutions.filter((sol) => sol.id !== solutionId);

    transaction.update(problemRef, {
      solutions: updatedSolutions,
    });
  });
};
