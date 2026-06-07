import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { listSchema } from '../../lib/validations';
import type { ListFormValues } from '../../lib/validations';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';

interface CreateListDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (name: string, description?: string) => Promise<void>;
}

export const CreateListDialog: React.FC<CreateListDialogProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ListFormValues>({
    resolver: zodResolver(listSchema),
    defaultValues: {
      name: '',
      description: '',
    },
  });

  const handleFormSubmit = async (data: ListFormValues) => {
    setLoading(true);
    setError(null);
    try {
      await onSubmit(data.name, data.description || undefined);
      reset();
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to create list');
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
      <DialogContent className="bg-surface border border-accent/40 text-white sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-mono text-lg tracking-wider text-accent">
            CREATE NEW VAULT LIST
          </DialogTitle>
          <DialogDescription className="text-muted text-xs font-sans">
            Group your problems by topic or study schedule (e.g. "NeetCode 150").
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-5 py-4">
          <div className="space-y-1">
            <label htmlFor="name" className="text-xs font-mono tracking-wider text-muted">
              LIST NAME <span className="text-hard">*</span>
            </label>
            <Input
              id="name"
              placeholder="e.g. Dynamic Programming"
              {...register('name')}
              className="bg-surface-raised border-accent/30 text-white focus-visible:ring-1 focus-visible:ring-accent focus-visible:ring-offset-0 focus:border-accent placeholder-disabled font-mono text-sm"
              disabled={loading}
              autoFocus
            />
            {errors.name && (
              <p className="text-hard text-[11px] font-mono mt-0.5">
                {errors.name.message}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <label htmlFor="description" className="text-xs font-mono tracking-wider text-muted">
              DESCRIPTION
            </label>
            <Textarea
              id="description"
              placeholder="Optional summary of this list's focus..."
              {...register('description')}
              className="bg-surface-raised border-accent/30 text-white focus-visible:ring-1 focus-visible:ring-accent focus-visible:ring-offset-0 focus:border-accent placeholder-disabled font-sans text-sm min-h-[80px]"
              disabled={loading}
            />
            {errors.description && (
              <p className="text-hard text-[11px] font-mono mt-0.5">
                {errors.description.message}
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
              {loading ? 'CREATING...' : 'CREATE LIST'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
