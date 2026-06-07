import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { solutionSchema } from '../../lib/validations';
import type { SolutionFormValues } from '../../lib/validations';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import type { LanguageType } from '../../types';

interface SolutionEditorProps {
  initialValues?: {
    title: string;
    language: LanguageType;
    code: string;
    timeComplexity: string;
    spaceComplexity: string;
  };
  onSubmit: (data: {
    title: string;
    language: LanguageType;
    code: string;
    timeComplexity: string;
    spaceComplexity: string;
  }) => Promise<void>;
  onCancel: () => void;
  submitLabel?: string;
}

export const SolutionEditor: React.FC<SolutionEditorProps> = ({
  initialValues,
  onSubmit,
  onCancel,
  submitLabel = 'SAVE SOLUTION',
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<SolutionFormValues>({
    resolver: zodResolver(solutionSchema),
    defaultValues: initialValues || {
      title: '',
      language: 'python',
      code: '',
      timeComplexity: '',
      spaceComplexity: '',
    },
  });

  const handleFormSubmit = async (data: SolutionFormValues) => {
    setLoading(true);
    setError(null);
    try {
      await onSubmit({
        title: data.title,
        language: data.language as LanguageType,
        code: data.code,
        timeComplexity: data.timeComplexity || '',
        spaceComplexity: data.spaceComplexity || '',
      });
    } catch (err: any) {
      setError(err.message || 'Failed to save solution');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4 bg-surface p-5 border border-accent/40 rounded-lg">
      <h3 className="font-mono text-sm tracking-wider text-accent border-b border-accent/20 pb-2">
        {initialValues ? 'EDIT SOLUTION BLOCK' : 'CREATE NEW SOLUTION'}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Solution Title */}
        <div className="space-y-1">
          <label className="text-xs font-mono tracking-wider text-muted">
            SOLUTION TITLE <span className="text-hard">*</span>
          </label>
          <Input
            placeholder="e.g. Optimized Two-Pass Hash Map"
            {...register('title')}
            className="bg-surface-raised border-accent/30 text-white focus-visible:ring-1 focus-visible:ring-accent focus-visible:ring-offset-0 focus:border-accent placeholder-disabled font-mono text-base md:text-sm"
            disabled={loading}
          />
          {errors.title && (
            <p className="text-hard text-[11px] font-mono mt-0.5">{errors.title.message}</p>
          )}
        </div>

        {/* Language Selection */}
        <div className="space-y-1">
          <label className="text-xs font-mono tracking-wider text-muted">
            LANGUAGE <span className="text-hard">*</span>
          </label>
          <Controller
            name="language"
            control={control}
            render={({ field }) => (
              <Select
                onValueChange={field.onChange}
                defaultValue={field.value}
                disabled={loading}
              >
                <SelectTrigger className="bg-surface-raised border-accent/30 text-white focus:ring-accent focus:border-accent font-mono text-base md:text-sm">
                  <SelectValue placeholder="Select Language" />
                </SelectTrigger>
                <SelectContent className="bg-surface border border-border text-white">
                  <SelectItem value="python" className="font-mono text-base md:text-sm">PYTHON</SelectItem>
                  <SelectItem value="javascript" className="font-mono text-base md:text-sm">JAVASCRIPT</SelectItem>
                  <SelectItem value="typescript" className="font-mono text-base md:text-sm">TYPESCRIPT</SelectItem>
                  <SelectItem value="cpp" className="font-mono text-base md:text-sm">C++</SelectItem>
                  <SelectItem value="java" className="font-mono text-base md:text-sm">JAVA</SelectItem>
                  <SelectItem value="go" className="font-mono text-base md:text-sm">GO</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
          {errors.language && (
            <p className="text-[#FF4444] text-[11px] font-mono mt-0.5">{errors.language.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Time Complexity */}
        <div className="space-y-1">
          <label className="text-xs font-mono tracking-wider text-muted">
            TIME COMPLEXITY
          </label>
          <Input
            placeholder="e.g. O(n)"
            {...register('timeComplexity')}
            className="bg-surface-raised border-accent/30 text-white focus-visible:ring-1 focus-visible:ring-accent focus-visible:ring-offset-0 focus:border-accent placeholder-disabled font-mono text-base md:text-sm"
            disabled={loading}
          />
          {errors.timeComplexity && (
            <p className="text-[#FF4444] text-[11px] font-mono mt-0.5">{errors.timeComplexity.message}</p>
          )}
        </div>

        {/* Space Complexity */}
        <div className="space-y-1">
          <label className="text-xs font-mono tracking-wider text-muted">
            SPACE COMPLEXITY
          </label>
          <Input
            placeholder="e.g. O(n)"
            {...register('spaceComplexity')}
            className="bg-surface-raised border-accent/30 text-white focus-visible:ring-1 focus-visible:ring-accent focus-visible:ring-offset-0 focus:border-accent placeholder-disabled font-mono text-base md:text-sm"
            disabled={loading}
          />
          {errors.spaceComplexity && (
            <p className="text-[#FF4444] text-[11px] font-mono mt-0.5">{errors.spaceComplexity.message}</p>
          )}
        </div>
      </div>

      {/* Code Textarea */}
      <div className="space-y-1">
        <label className="text-xs font-mono tracking-wider text-muted">
          CODE BLOCK <span className="text-hard">*</span>
        </label>
        <Textarea
          placeholder="Paste or write solution code here..."
          {...register('code')}
          className="bg-surface-raised border-accent/30 text-white focus-visible:ring-1 focus-visible:ring-accent focus-visible:ring-offset-0 focus:border-accent placeholder-disabled font-mono text-base md:text-sm min-h-[200px] leading-relaxed scrollbar-thin"
          disabled={loading}
        />
        {errors.code && (
          <p className="text-[#FF4444] text-[11px] font-mono mt-0.5">{errors.code.message}</p>
        )}
      </div>

      {error && (
        <div className="p-2 border border-hard/20 bg-hard/5 text-hard font-mono text-xs text-center rounded">
          ERROR: {error}
        </div>
      )}

      {/* Actions */}
      <div className="flex justify-end space-x-2 pt-2">
        <Button
          type="button"
          variant="ghost"
          onClick={onCancel}
          className="border border-accent/30 hover:bg-surface-raised text-muted hover:text-white font-mono text-xs"
          disabled={loading}
        >
          CANCEL
        </Button>
        <Button
          type="submit"
          className="bg-surface hover:bg-surface-raised border border-accent/30 hover:border-accent text-white hover:shadow-neon font-mono text-xs"
          disabled={loading}
        >
          {loading ? 'SAVING...' : submitLabel}
        </Button>
      </div>
    </form>
  );
};
