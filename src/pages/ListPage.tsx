import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { Breadcrumb } from '../components/layout/Breadcrumb';
import { ProblemTable } from '../components/problems/ProblemTable';
import { AddProblemDialog } from '../components/problems/AddProblemDialog';
import { ProblemModal } from '@/components/problem-modal/ProblemModal';
import { useProblems } from '../hooks/useProblems';
import { useAuth } from '../hooks/useAuth';
import { subscribeListDetails } from '../lib/firestore';
import type { ProblemList, Problem } from '../types';
import { Button } from '../components/ui/button';
import { Plus, ArrowLeft } from 'lucide-react';

export const ListPage: React.FC = () => {
  const { listId } = useParams<{ listId: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [listDetails, setListDetails] = useState<ProblemList | null>(null);
  const [listLoading, setListLoading] = useState(true);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);

  const {
    problems,
    loading: problemsLoading,
    createProblem,
    removeProblem,
  } = useProblems(listId || '');

  useEffect(() => {
    if (!user || !listId) return;

    setListLoading(true);
    const unsubscribe = subscribeListDetails(user.uid, listId, (details) => {
      if (details === null) {
        // List not found or deleted, redirect
        navigate('/');
      } else {
        setListDetails(details);
      }
      setListLoading(false);
    });

    return () => unsubscribe();
  }, [user, listId, navigate]);

  const handleAddProblem = async (data: {
    title: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    leetcodeLink: string;
    tags?: string[];
  }) => {
    return await createProblem(data);
  };

  const handleDeleteProblem = async (problemId: string) => {
    await removeProblem(problemId);
  };

  // Dynamically update selected problem if its data shifts (e.g. solutions added/removed)
  useEffect(() => {
    if (selectedProblem) {
      const updated = problems.find((p) => p.id === selectedProblem.id);
      if (updated) {
        setSelectedProblem(updated);
      } else {
        setSelectedProblem(null); // was deleted
      }
    }
  }, [problems, selectedProblem]);

  const breadcrumbItems = [
    { label: 'DASHBOARD', path: '/' },
    { label: listDetails?.name || 'LOADING...' },
  ];

  return (
    <div className="min-h-screen bg-background text-white flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-8 space-y-6">
        
        {/* Navigation & Breadcrumbs */}
        <div className="flex items-center justify-between">
          <Breadcrumb items={breadcrumbItems} />
          
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="text-muted hover:text-white hover:bg-surface-raised font-mono text-xs flex items-center space-x-1 p-2"
          >
            <ArrowLeft size={12} />
            <span>BACK</span>
          </Button>
        </div>

        {/* List Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-border">
          <div className="space-y-2 max-w-2xl">
            {listLoading ? (
              <div className="h-7 bg-surface-raised rounded w-64 animate-pulse" />
            ) : (
              <div className="flex items-center space-x-3">
                <h1 className="text-2xl font-mono font-bold tracking-wider text-white truncate">
                  {listDetails?.name.toUpperCase()}
                </h1>
                <span className="bg-surface-raised border border-border text-accent px-2 py-0.5 rounded font-mono text-xs">
                  {problems.length} PROBLEMS
                </span>
              </div>
            )}

            {listLoading ? (
              <div className="h-4 bg-surface-raised rounded w-96 animate-pulse" />
            ) : (
              <p className="text-muted text-xs font-sans">
                {listDetails?.description || 'No description set.'}
              </p>
            )}
          </div>

          {!listLoading && (
            <Button
              onClick={() => setIsAddOpen(true)}
              className="bg-surface hover:bg-surface-raised border border-border hover:border-accent text-white hover:shadow-neon font-mono text-xs flex items-center space-x-2 self-start md:self-auto py-5"
            >
              <Plus size={14} className="text-accent" />
              <span>ADD PROBLEM</span>
            </Button>
          )}
        </div>

        {/* Problems List */}
        <ProblemTable
          problems={problems}
          loading={problemsLoading || listLoading}
          onProblemClick={(problem) => setSelectedProblem(problem)}
          onDeleteProblem={handleDeleteProblem}
          onAddClick={() => setIsAddOpen(true)}
        />

        {/* Add Problem Modal */}
        <AddProblemDialog
          isOpen={isAddOpen}
          onClose={() => setIsAddOpen(false)}
          onSubmit={handleAddProblem}
        />

        {/* Problem Detail and Solutions Modal */}
        {selectedProblem && listId && (
          <ProblemModal
            problem={selectedProblem}
            listId={listId}
            isOpen={!!selectedProblem}
            onClose={() => setSelectedProblem(null)}
          />
        )}
      </main>
    </div>
  );
};
