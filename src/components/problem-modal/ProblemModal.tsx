import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '../ui/dialog';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tabs, TabsList, TabsTrigger } from '../ui/tabs';
import { ExternalLink, Plus, Trash2, Edit2, Clock, Shield } from 'lucide-react';
import { CodeBlock } from './CodeBlock';
import { SolutionEditor } from './SolutionEditor';
import { useProblems } from '../../hooks/useProblems';
import type { Problem, LanguageType } from '../../types';
import { DeleteConfirmDialog } from '../ui/DeleteConfirmDialog';

interface ProblemModalProps {
  problem: Problem;
  listId: string;
  isOpen: boolean;
  onClose: () => void;
}

export const ProblemModal: React.FC<ProblemModalProps> = ({
  problem,
  listId,
  isOpen,
  onClose,
}) => {
  const { createSolution, editSolution, removeSolution } = useProblems(listId);
  const [activeTab, setActiveTab] = useState<string>('');
  const [isEditing, setIsEditing] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [solutionToDelete, setSolutionToDelete] = useState<string | null>(null);

  // Automatically select the first solution if available when the modal opens
  useEffect(() => {
    if (problem.solutions && problem.solutions.length > 0) {
      // Select the first solution's id
      setActiveTab(problem.solutions[0].id);
      setIsAdding(false);
      setIsEditing(false);
    } else {
      setActiveTab('add-new');
      setIsAdding(true);
      setIsEditing(false);
    }
  }, [problem.id]); // trigger only when switching problems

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

  const handleAddSolution = async (data: {
    title: string;
    language: LanguageType;
    code: string;
    timeComplexity: string;
    spaceComplexity: string;
  }) => {
    await createSolution(problem.id, data);
    setIsAdding(false);
  };

  // When solutions update, if we were adding, auto-select the latest solution
  useEffect(() => {
    if (problem.solutions && problem.solutions.length > 0 && isAdding === false && activeTab === 'add-new') {
      const latest = problem.solutions[problem.solutions.length - 1];
      if (latest) {
        setActiveTab(latest.id);
      }
    }
  }, [problem.solutions, isAdding]);

  const handleEditSolution = async (data: {
    title: string;
    language: LanguageType;
    code: string;
    timeComplexity: string;
    spaceComplexity: string;
  }) => {
    await editSolution(problem.id, activeTab, data);
    setIsEditing(false);
  };

  const handleDeleteSolution = (solutionId: string) => {
    setSolutionToDelete(solutionId);
  };

  const handleConfirmDeleteSolution = async () => {
    if (solutionToDelete) {
      const solutionId = solutionToDelete;
      setSolutionToDelete(null);
      await removeSolution(problem.id, solutionId);
      // Selected first tab after deletion
      if (problem.solutions && problem.solutions.length > 1) {
        const remaining = problem.solutions.filter((s) => s.id !== solutionId);
        setActiveTab(remaining[0]?.id || 'add-new');
      } else {
        setActiveTab('add-new');
        setIsAdding(true);
      }
    }
  };

  const currentSolution = problem.solutions?.find((s) => s.id === activeTab);

  return (
    <Dialog open={isOpen} onOpenChange={(open: boolean) => !open && onClose()}>
      <DialogContent className="bg-background border-0 sm:border border-accent/40 text-white w-full h-full sm:h-auto sm:max-w-4xl sm:w-[95vw] md:w-full max-h-screen sm:max-h-[90vh] rounded-none sm:rounded-lg overflow-y-auto scrollbar-thin p-4 sm:p-6">
        
        {/* Header Details */}
        <DialogHeader className="border-b border-accent/20 pb-4 space-y-2 pr-8 md:pr-0">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <DialogTitle className="font-mono text-xl font-bold tracking-wider text-white">
                {problem.title.toUpperCase()}
              </DialogTitle>
              <Badge className={`font-mono text-[10px] tracking-wider rounded-sm px-2.5 py-0.5 border ${getDifficultyColor(problem.difficulty)}`}>
                {problem.difficulty.toUpperCase()}
              </Badge>
            </div>
            
            <a
              href={problem.leetcodeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 text-xs font-mono text-accent hover:underline self-start md:self-auto mt-2 md:mt-0"
            >
              <span>PROBLEM LINK</span>
              <ExternalLink size={12} />
            </a>
          </div>
          
          <DialogDescription className="text-muted text-xs font-sans">
            Store up to 5 optimized code versions for this problem.
          </DialogDescription>
        </DialogHeader>

        {/* Solutions Interface */}
        <div className="py-4">
          <Tabs
            value={activeTab}
            onValueChange={(value: string) => {
              setActiveTab(value);
              if (value === 'add-new') {
                setIsAdding(true);
                setIsEditing(false);
              } else {
                setIsAdding(false);
                setIsEditing(false);
              }
            }}
            className="space-y-6"
          >
            {/* Tabs List Headers */}
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-accent/20 pb-2 gap-2">
              <TabsList className="bg-surface border border-accent/20 p-1 flex-wrap h-auto gap-1">
                {problem.solutions?.map((sol) => (
                  <TabsTrigger
                    key={sol.id}
                    value={sol.id}
                    className="font-mono text-xs text-muted data-[state=active]:bg-surface-raised data-[state=active]:text-accent px-4 py-2"
                  >
                    {sol.title.toUpperCase()}
                  </TabsTrigger>
                ))}
                
                {(!problem.solutions || problem.solutions.length < 5) && (
                  <TabsTrigger
                    value="add-new"
                    className="font-mono text-xs text-muted data-[state=active]:bg-surface-raised data-[state=active]:text-accent px-4 py-2 flex items-center gap-1"
                  >
                    <Plus size={12} />
                    <span>ADD SOLUTION</span>
                  </TabsTrigger>
                )}
              </TabsList>

              {/* Solution actions in view mode */}
              {currentSolution && !isEditing && !isAdding && (
                <div className="flex items-center space-x-2 self-end md:self-auto">
                  <Button
                    onClick={() => setIsEditing(true)}
                    variant="ghost"
                    className="h-8 border border-accent/30 hover:border-accent/60 hover:bg-surface-raised text-xs font-mono text-muted hover:text-white"
                  >
                    <Edit2 size={12} className="mr-1.5 text-accent" />
                    <span>EDIT</span>
                  </Button>
                  <Button
                    onClick={() => handleDeleteSolution(currentSolution.id)}
                    variant="ghost"
                    className="h-8 border border-accent/30 hover:border-hard/50 hover:bg-hard/5 text-xs font-mono text-muted hover:text-hard"
                  >
                    <Trash2 size={12} className="mr-1.5 text-hard" />
                    <span>DELETE</span>
                  </Button>
                </div>
              )}
            </div>

            {/* Render Add Solution */}
            {isAdding && (
              <SolutionEditor
                onSubmit={handleAddSolution}
                onCancel={() => {
                  if (problem.solutions && problem.solutions.length > 0) {
                    setIsAdding(false);
                    setActiveTab(problem.solutions[0].id);
                  } else {
                    onClose();
                  }
                }}
                submitLabel="CREATE SOLUTION"
              />
            )}

            {/* Render Edit Solution */}
            {isEditing && currentSolution && (
              <SolutionEditor
                initialValues={{
                  title: currentSolution.title,
                  language: currentSolution.language,
                  code: currentSolution.code,
                  timeComplexity: currentSolution.timeComplexity,
                  spaceComplexity: currentSolution.spaceComplexity,
                }}
                onSubmit={handleEditSolution}
                onCancel={() => setIsEditing(false)}
                submitLabel="SAVE CHANGES"
              />
            )}

            {/* Render View Solution details */}
            {!isAdding && !isEditing && currentSolution && (
              <div className="space-y-4">
                {/* Complexity Metadata tags */}
                <div className="flex flex-wrap gap-4 bg-surface p-4 border border-accent/20 rounded-md">
                  <div className="flex items-center space-x-2">
                    <Clock size={14} className="text-muted" />
                    <span className="font-mono text-xs text-muted">TIME COMPLEXITY:</span>
                    <Badge className="bg-surface-raised border border-accent/20 text-accent font-mono text-xs rounded-sm">
                      {currentSolution.timeComplexity || 'NOT STATED'}
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Shield size={14} className="text-muted" />
                    <span className="font-mono text-xs text-muted">SPACE COMPLEXITY:</span>
                    <Badge className="bg-surface-raised border border-accent/20 text-accent font-mono text-xs rounded-sm">
                      {currentSolution.spaceComplexity || 'NOT STATED'}
                    </Badge>
                  </div>
                </div>

                {/* Main Code Block */}
                <CodeBlock
                  code={currentSolution.code}
                  language={currentSolution.language}
                />
              </div>
            )}
          </Tabs>
        </div>
      </DialogContent>

      <DeleteConfirmDialog
        isOpen={!!solutionToDelete}
        onClose={() => setSolutionToDelete(null)}
        onConfirm={handleConfirmDeleteSolution}
        title="Delete Solution"
        description="Are you sure you want to delete this solution block permanently?"
      />
    </Dialog>
  );
};
