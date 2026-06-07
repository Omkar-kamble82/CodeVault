import React, { useState } from 'react';
import { ExternalLink, Trash2, Code } from 'lucide-react';
import { Badge } from '../ui/badge';
import type { Problem } from '../../types';
import { DeleteConfirmDialog } from '../ui/DeleteConfirmDialog';

interface ProblemRowProps {
  problem: Problem;
  onClick: () => void;
  onDelete: (id: string) => Promise<void>;
}

export const ProblemRow: React.FC<ProblemRowProps> = ({
  problem,
  onClick,
  onDelete,
}) => {
  const [deleting, setDeleting] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent opening modal
    setIsConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    setIsConfirmOpen(false);
    setDeleting(true);
    try {
      await onDelete(problem.id);
    } catch (err) {
      console.error(err);
    } finally {
      setDeleting(false);
    }
  };

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'Easy':
        return 'text-easy border-easy/20 bg-easy/5';
      case 'Medium':
        return 'text-medium border-medium/20 bg-medium/5';
      case 'Hard':
        return 'text-hard border-hard/20 bg-hard/5';
      default:
        return 'text-white border-border';
    }
  };

  const formatDate = () => {
    if (!problem.createdAt) return 'RECENT';
    const date = problem.createdAt.toDate ? problem.createdAt.toDate() : new Date(problem.createdAt);
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).toUpperCase();
  };

  return (
    <>
      <tr
        onClick={onClick}
        className={`border-b border-accent/20 hover:bg-surface-raised/50 cursor-pointer transition-colors group ${
          deleting ? 'opacity-40 pointer-events-none' : ''
        }`}
      >
        {/* Title */}
        <td className="px-6 py-4">
          <div className="flex flex-col space-y-1 max-w-[280px] md:max-w-sm">
            <span className="font-mono text-sm font-bold text-white group-hover:text-accent transition-colors truncate">
              {problem.title}
            </span>
            {problem.tags && problem.tags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {problem.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-[9px] font-mono text-muted bg-surface-raised border border-accent/20 px-1.5 rounded-sm"
                  >
                    {tag.toLowerCase()}
                  </span>
                ))}
              </div>
            )}
          </div>
        </td>

        {/* Difficulty */}
        <td className="px-6 py-4">
          <Badge
            className={`font-mono text-[10px] tracking-wider rounded-sm px-2.5 py-0.5 border ${getDifficultyColor(
              problem.difficulty
            )}`}
          >
            {problem.difficulty.toUpperCase()}
          </Badge>
        </td>

        {/* Solutions Count */}
        <td className="px-6 py-4 font-mono text-xs text-muted">
          <div className="flex items-center space-x-1.5">
            <Code size={13} className="text-disabled" />
            <span>{problem.solutions?.length || 0} / 5</span>
          </div>
        </td>

        {/* Link */}
        <td className="px-6 py-4">
          <a
            href={problem.leetcodeLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()} // Prevent opening modal
            className="text-disabled hover:text-accent transition-colors inline-flex items-center space-x-1 font-mono text-xs"
            title="Open Problem Link"
          >
            <span className="hidden md:inline">LINK</span>
            <ExternalLink size={12} />
          </a>
        </td>

        {/* Created Date */}
        <td className="px-6 py-4 font-mono text-[10px] text-disabled hidden md:table-cell">
          {formatDate()}
        </td>

        {/* Actions */}
        <td className="px-6 py-4 text-right">
          <button
            onClick={handleDelete}
            className="text-disabled hover:text-hard transition-colors p-1 bg-transparent border-0 cursor-pointer"
            title="Delete problem"
            disabled={deleting}
          >
            <Trash2 size={14} />
          </button>
        </td>
      </tr>

      <DeleteConfirmDialog
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Remove Problem"
        description={`Are you sure you want to remove "${problem.title}" from this vault list?`}
      />
    </>
  );
};
