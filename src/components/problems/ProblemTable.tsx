import React from 'react';
import { ProblemRow } from './ProblemRow';
import { Button } from '../ui/button';
import { Plus, Table } from 'lucide-react';
import type { Problem } from '../../types';

interface ProblemTableProps {
  problems: Problem[];
  loading: boolean;
  onProblemClick: (problem: Problem) => void;
  onDeleteProblem: (id: string) => Promise<void>;
  onAddClick: () => void;
}

export const ProblemTable: React.FC<ProblemTableProps> = ({
  problems,
  loading,
  onProblemClick,
  onDeleteProblem,
  onAddClick,
}) => {
  if (loading) {
    return (
      <div className="border border-accent/40 rounded-lg overflow-hidden bg-surface animate-pulse">
        <div className="h-12 bg-surface-raised border-b border-accent/20" />
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-16 bg-surface border-b border-border flex items-center px-6 space-x-4">
            <div className="h-4 bg-surface-raised rounded w-1/4" />
            <div className="h-4 bg-surface-raised rounded w-12" />
            <div className="h-4 bg-surface-raised rounded w-16" />
            <div className="h-4 bg-surface-raised rounded w-24" />
          </div>
        ))}
      </div>
    );
  }

  if (problems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 md:p-20 bg-surface border border-accent/40 rounded-lg text-center space-y-6 max-w-2xl mx-auto my-4">
        <div className="w-16 h-16 rounded-full bg-surface-raised flex items-center justify-center border border-border">
          <Table size={24} className="text-muted" />
        </div>
        <div className="space-y-2">
          <h3 className="text-white font-mono text-lg font-bold tracking-wider">
            NO PROBLEMS RECORDED
          </h3>
          <p className="text-muted text-sm max-w-xs mx-auto">
            This vault list is empty. Add your first problem to start optimizing solutions.
          </p>
        </div>
        <Button
          onClick={onAddClick}
          className="bg-surface hover:bg-surface-raised border border-accent/40 hover:border-accent text-white hover:shadow-neon font-mono text-xs flex items-center space-x-2 px-6 py-5"
        >
          <Plus size={14} className="text-accent" />
          <span>ADD FIRST PROBLEM</span>
        </Button>
      </div>
    );
  }

  return (
    <div className="border border-accent/40 rounded-lg overflow-hidden bg-surface">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-accent/30 bg-background text-muted font-mono text-[10px] tracking-wider uppercase select-none">
              <th className="px-6 py-4 font-semibold">Problem Title</th>
              <th className="px-6 py-4 font-semibold">Difficulty</th>
              <th className="px-6 py-4 font-semibold">Solutions</th>
              <th className="px-6 py-4 font-semibold">Link</th>
              <th className="px-6 py-4 font-semibold hidden md:table-cell">Added On</th>
              <th className="px-6 py-4 text-right font-semibold">Delete</th>
            </tr>
          </thead>
          <tbody>
            {problems.map((problem) => (
              <ProblemRow
                key={problem.id}
                problem={problem}
                onClick={() => onProblemClick(problem)}
                onDelete={onDeleteProblem}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
