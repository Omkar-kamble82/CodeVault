import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { problemSchema } from '../../lib/validations';
import type { ProblemFormValues } from '../../lib/validations';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import type { DifficultyType } from '../../types';

interface AddProblemDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: {
    title: string;
    difficulty: DifficultyType;
    leetcodeLink: string;
    tags?: string[];
  }) => Promise<any>;
}

export const AddProblemDialog: React.FC<AddProblemDialogProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<ProblemFormValues>({
    resolver: zodResolver(problemSchema),
    defaultValues: {
      title: '',
      difficulty: 'Easy',
      leetcodeLink: '',
      tags: '',
    },
  });

  const handleFormSubmit = async (data: ProblemFormValues) => {
    setLoading(true);
    setError(null);
    try {
      const tagsArray = data.tags
        ? data.tags.split(',').map((tag) => tag.trim()).filter((tag) => tag.length > 0)
        : [];
      
      await onSubmit({
        title: data.title,
        difficulty: data.difficulty as DifficultyType,
        leetcodeLink: data.leetcodeLink,
        tags: tagsArray,
      });
      reset();
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to add problem');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    reset();
    setError(null);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open: boolean) => !open && handleCancel()}>
      <DialogContent className="bg-surface border border-accent/40 text-white sm:max-w-[450px]">
        <DialogHeader>
          <DialogTitle className="font-mono text-lg tracking-wider text-accent">
            ADD PROBLEM TO VAULT
          </DialogTitle>
          <DialogDescription className="text-muted text-xs font-sans">
            Store a new problem. Solutions can be added after creation.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4 py-3">
          {/* Title */}
          <div className="space-y-1">
            <label htmlFor="title" className="text-xs font-mono tracking-wider text-muted">
              PROBLEM TITLE <span className="text-hard">*</span>
            </label>
            <Input
              id="title"
              placeholder="e.g. Two Sum"
              {...register('title')}
              className="bg-surface-raised border-accent/30 text-white focus-visible:ring-1 focus-visible:ring-accent focus-visible:ring-offset-0 focus:border-accent placeholder-disabled font-mono text-sm"
              disabled={loading}
              autoFocus
            />
            {errors.title && (
              <p className="text-hard text-[11px] font-mono mt-0.5">
                {errors.title.message}
              </p>
            )}
          </div>

          {/* Difficulty & Link */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label htmlFor="difficulty" className="text-xs font-mono tracking-wider text-muted">
                DIFFICULTY <span className="text-hard">*</span>
              </label>
              <Controller
                name="difficulty"
                control={control}
                render={({ field }) => (
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    disabled={loading}
                  >
                    <SelectTrigger className="bg-surface-raised border-accent/30 text-white focus:ring-accent focus:border-accent font-mono text-sm">
                      <SelectValue placeholder="Difficulty" />
                    </SelectTrigger>
                    <SelectContent className="bg-surface border border-border text-white">
                      <SelectItem value="Easy" className="text-[#00FF88] focus:bg-surface-raised focus:text-[#00FF88] font-mono text-sm">
                        EASY
                      </SelectItem>
                      <SelectItem value="Medium" className="text-[#FFD700] focus:bg-surface-raised focus:text-[#FFD700] font-mono text-sm">
                        MEDIUM
                      </SelectItem>
                      <SelectItem value="Hard" className="text-[#FF4444] focus:bg-surface-raised focus:text-[#FF4444] font-mono text-sm">
                        HARD
                      </SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.difficulty && (
                <p className="text-hard text-[11px] font-mono mt-0.5">
                  {errors.difficulty.message}
                </p>
              )}
            </div>

            <div className="space-y-1">
              <label htmlFor="tags" className="text-xs font-mono tracking-wider text-muted">
                TAGS (COMMA SEPARATED)
              </label>
              <Input
                id="tags"
                placeholder="arrays, hashmap"
                {...register('tags')}
                className="bg-surface-raised border-accent/30 text-white focus-visible:ring-1 focus-visible:ring-accent focus-visible:ring-offset-0 focus:border-accent placeholder-disabled font-mono text-sm"
                disabled={loading}
              />
            </div>
          </div>

          {/* Problem URL */}
          <div className="space-y-1">
            <label htmlFor="leetcodeLink" className="text-xs font-mono tracking-wider text-muted">
              PROBLEM LINK <span className="text-hard">*</span>
            </label>
            <Input
              id="leetcodeLink"
              placeholder="e.g. https://leetcode.com/problems/two-sum/ or hacker-rank etc."
              {...register('leetcodeLink')}
              className="bg-surface-raised border-accent/30 text-white focus-visible:ring-1 focus-visible:ring-accent focus-visible:ring-offset-0 focus:border-accent placeholder-disabled font-mono text-sm"
              disabled={loading}
            />
            {errors.leetcodeLink && (
              <p className="text-hard text-[11px] font-mono mt-0.5">
                {errors.leetcodeLink.message}
              </p>
            )}
          </div>

          {error && (
            <div className="p-2 border border-hard/20 bg-hard/5 text-hard font-mono text-xs text-center rounded">
              ERROR: {error}
            </div>
          )}

          <DialogFooter className="gap-2 sm:gap-0 mt-6">
            <Button
              type="button"
              variant="ghost"
              onClick={handleCancel}
              className="border border-transparent hover:border-border hover:bg-surface-raised text-muted hover:text-white font-mono text-xs"
              disabled={loading}
            >
              CANCEL
            </Button>
            <Button
              type="submit"
              className="bg-surface hover:bg-surface-raised border border-border hover:border-accent text-white hover:shadow-neon font-mono text-xs"
              disabled={loading}
            >
              {loading ? 'ADDING...' : 'ADD PROBLEM'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
