import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './dialog';
import { Button } from './button';

interface DeleteConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
}

export const DeleteConfirmDialog: React.FC<DeleteConfirmDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = 'DELETE',
  cancelLabel = 'CANCEL',
  loading = false,
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={(open: boolean) => !open && onClose()}>
      <DialogContent className="bg-surface border border-accent/40 text-white sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-mono text-lg tracking-wider text-hard">
            {title.toUpperCase()}
          </DialogTitle>
          <DialogDescription className="text-muted text-xs font-sans mt-2">
            {description}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="gap-2 sm:gap-0 mt-6">
          <Button
            type="button"
            variant="ghost"
            onClick={onClose}
            className="border border-transparent hover:border-accent/20 hover:bg-surface-raised text-muted hover:text-white font-mono text-xs"
            disabled={loading}
          >
            {cancelLabel}
          </Button>
          <Button
            type="button"
            onClick={onConfirm}
            className="bg-hard/10 hover:bg-hard/25 border border-hard/30 hover:border-hard text-hard hover:shadow-[0_0_10px_rgba(255,68,68,0.25)] font-mono text-xs"
            disabled={loading}
          >
            {loading ? 'DELETING...' : confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
