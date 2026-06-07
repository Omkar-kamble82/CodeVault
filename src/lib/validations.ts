import { z } from 'zod';

export const listSchema = z.object({
  name: z.string().min(1, 'Name is required').max(50, 'Name must be 50 characters or less'),
  description: z.string().max(200, 'Description must be 200 characters or less').optional().or(z.literal('')),
});

export type ListFormValues = z.infer<typeof listSchema>;

export const problemSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  difficulty: z.enum(['Easy', 'Medium', 'Hard']),
  leetcodeLink: z.string().url('Must be a valid URL'),
  tags: z.string().optional().or(z.literal('')),
});

export type ProblemFormValues = z.infer<typeof problemSchema>;

export const solutionSchema = z.object({
  title: z.string().min(1, 'Solution title is required').max(50, 'Title is too long'),
  language: z.enum(['python', 'javascript', 'typescript', 'cpp', 'java', 'go']),
  code: z.string().min(1, 'Code is required'),
  timeComplexity: z.string().max(30, 'Complexity string too long').optional().or(z.literal('')),
  spaceComplexity: z.string().max(30, 'Complexity string too long').optional().or(z.literal('')),
});

export type SolutionFormValues = z.infer<typeof solutionSchema>;
