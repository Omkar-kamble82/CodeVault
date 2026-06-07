import React from 'react';
import { ListCard } from './ListCard';
import { Button } from '../ui/button';
import { Plus } from 'lucide-react';
import type { ProblemList } from '../../types';

interface ListGridProps {
  lists: ProblemList[];
  loading: boolean;
  onDeleteList: (id: string) => Promise<void>;
  onCreateClick: () => void;
}

export const ListGrid: React.FC<ListGridProps> = ({
  lists,
  loading,
  onDeleteList,
  onCreateClick,
}) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="bg-surface border border-border rounded-lg p-6 space-y-4 animate-pulse"
          >
            <div className="h-4 bg-surface-raised rounded w-2/3" />
            <div className="h-3 bg-surface-raised rounded w-1/3" />
            <div className="space-y-2">
              <div className="h-3 bg-surface-raised rounded w-full" />
              <div className="h-3 bg-surface-raised rounded w-5/6" />
            </div>
            <div className="h-6 bg-surface-raised rounded w-1/4 pt-2" />
          </div>
        ))}
      </div>
    );
  }

  if (lists.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 md:p-20 bg-surface border border-border rounded-lg text-center space-y-6 max-w-2xl mx-auto my-8">
        <div className="w-16 h-16 rounded-full bg-surface-raised flex items-center justify-center border border-border">
          {/* Glowing vault brackets */}
          <span className="text-accent font-mono text-2xl font-bold">&lt;/&gt;</span>
        </div>
        <div className="space-y-2">
          <h3 className="text-white font-mono text-lg font-bold tracking-wider">
            NO PROBLEM VAULTS DETECTED
          </h3>
          <p className="text-muted text-sm max-w-sm mx-auto">
            Your vault is currently offline. Create your first list to initialize storing problems.
          </p>
        </div>
        <Button
          onClick={onCreateClick}
          className="bg-surface hover:bg-surface-raised border border-accent/40 hover:border-accent text-white hover:shadow-neon font-mono text-xs flex items-center space-x-2 px-6 py-5"
        >
          <Plus size={14} className="text-accent" />
          <span>INITIALIZE FIRST VAULT</span>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {lists.map((list) => (
        <ListCard key={list.id} list={list} onDelete={onDeleteList} />
      ))}
    </div>
  );
};
