import React, { useState } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { ListGrid } from '../components/lists/ListGrid';
import { CreateListDialog } from '../components/lists/CreateListDialog';
import { useLists } from '../hooks/useLists';
import { Button } from '../components/ui/button';
import { Plus } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { lists, loading, addList, removeList } = useLists();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleCreateList = async (name: string, description?: string) => {
    await addList(name, description);
  };

  return (
    <div className="min-h-screen bg-background text-white flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-10 space-y-8 relative">
        {/* Background ambient light */}
        <div className="absolute top-10 right-20 w-80 h-80 bg-accent/[0.015] blur-[100px] rounded-full pointer-events-none" />

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-border">
          <div className="space-y-1">
            <h1 className="text-2xl font-mono font-bold tracking-wider text-white">
              VAULT DIRECTORIES
            </h1>
            <p className="text-muted text-xs font-sans tracking-wide">
              Manage and access your grouped problem sets.
            </p>
          </div>

          <Button
            onClick={() => setIsDialogOpen(true)}
            className="bg-surface hover:bg-surface-raised border border-border hover:border-accent text-white hover:shadow-neon font-mono text-xs flex items-center space-x-2 self-start md:self-auto py-5"
          >
            <Plus size={14} className="text-accent" />
            <span>NEW VAULT LIST</span>
          </Button>
        </div>

        {/* List Grid / Loading / Empty State */}
        <ListGrid
          lists={lists}
          loading={loading}
          onDeleteList={removeList}
          onCreateClick={() => setIsDialogOpen(true)}
        />

        {/* Create Dialog Modal */}
        <CreateListDialog
          isOpen={isDialogOpen}
          onClose={() => setIsDialogOpen(false)}
          onSubmit={handleCreateList}
        />
      </main>
    </div>
  );
};
