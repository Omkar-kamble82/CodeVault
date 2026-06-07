import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Trash2 } from 'lucide-react';
import type { ProblemList } from '../../types';
import { DeleteConfirmDialog } from '../ui/DeleteConfirmDialog';

interface ListCardProps {
  list: ProblemList;
  onDelete: (id: string) => Promise<void>;
}

export const ListCard: React.FC<ListCardProps> = ({ list, onDelete }) => {
  const navigate = useNavigate();
  const [deleting, setDeleting] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const handleCardClick = () => {
    if (deleting) return;
    navigate(`/list/${list.id}`);
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid navigating to the list detail
    setIsConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    setIsConfirmOpen(false);
    setDeleting(true);
    try {
      await onDelete(list.id);
    } catch (err) {
      console.error(err);
    } finally {
      setDeleting(false);
    }
  };

  const formatDate = () => {
    if (!list.createdAt) return 'RECENTLY';
    const date = list.createdAt.toDate ? list.createdAt.toDate() : new Date(list.createdAt);
    return date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).toUpperCase();
  };

  return (
    <Card
      onClick={handleCardClick}
      className={`bg-surface border-accent/40 text-white hover:border-accent hover:shadow-neon cursor-pointer transition-all duration-200 relative group overflow-hidden ${
        deleting ? 'opacity-40 pointer-events-none' : ''
      }`}
    >
      {/* Dynamic neon cybernetic top strip */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div className="space-y-1 pr-6">
          <CardTitle className="font-mono text-base font-bold text-white group-hover:text-accent transition-colors truncate max-w-[220px]">
            {list.name}
          </CardTitle>
          <span className="text-[10px] font-mono text-disabled tracking-wider block">
            CREATED: {formatDate()}
          </span>
        </div>

        {/* Delete Trigger */}
        <button
          onClick={handleDeleteClick}
          className="text-disabled hover:text-hard transition-colors p-1 bg-transparent border-0 cursor-pointer self-start"
          title="Delete list"
          disabled={deleting}
        >
          <Trash2 size={15} />
        </button>
      </CardHeader>

      <CardContent className="pt-2">
        <CardDescription className="text-muted text-xs font-sans h-8 line-clamp-2 mb-4 overflow-hidden">
          {list.description || 'No description provided.'}
        </CardDescription>

        <div className="flex items-center justify-between mt-2 pt-2 border-t border-accent/20">
          <span className="text-[10px] font-mono text-muted tracking-widest">
            PROBLEMS
          </span>
          <Badge className="bg-surface-raised border border-border text-accent group-hover:border-accent/40 font-mono text-xs px-2.5 py-0.5 rounded-sm">
            {list.problemCount}
          </Badge>
        </div>
      </CardContent>

      <DeleteConfirmDialog
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Vault List"
        description={`Are you sure you want to delete "${list.name}"? This will delete all its problems and solutions permanently.`}
      />
    </Card>
  );
};
