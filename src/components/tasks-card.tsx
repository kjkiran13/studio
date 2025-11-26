'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Plus, Trash2 } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { addDocumentNonBlocking, deleteDocumentNonBlocking, updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Skeleton } from '@/components/ui/skeleton';

type Task = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: any;
};

export function TasksCard() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const [newTask, setNewTask] = useState('');

  const tasksCollection = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return collection(firestore, `users/${user.uid}/tasks`);
  }, [firestore, user]);

  const { data: tasks, isLoading: areTasksLoading } = useCollection<Omit<Task, 'id'>>(tasksCollection);

  const sortedTasks = useMemo(() => {
    if (!tasks) return [];
    // Sort tasks by creation date, newest first
    return tasks.sort((a, b) => b.createdAt?.seconds - a.createdAt?.seconds);
  }, [tasks]);

  const handleAddTask = () => {
    if (newTask.trim() && tasksCollection) {
      addDocumentNonBlocking(tasksCollection, {
        text: newTask.trim(),
        completed: false,
        createdAt: new Date(),
      });
      setNewTask('');
    }
  };

  const handleToggleTask = (id: string, completed: boolean) => {
    if (user && firestore) {
      const taskRef = doc(firestore, `users/${user.uid}/tasks/${id}`);
      updateDocumentNonBlocking(taskRef, { completed: !completed });
    }
  };

  const handleDeleteTask = (id: string) => {
    if (user && firestore) {
      const taskRef = doc(firestore, `users/${user.uid}/tasks/${id}`);
      deleteDocumentNonBlocking(taskRef);
    }
  };
  
  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleAddTask();
    }
  };
  
  const renderLoadingState = () => (
    <div className="space-y-3 pr-4">
      {[...Array(3)].map((_, i) => (
         <div key={i} className="flex items-center gap-3">
            <Skeleton className="h-4 w-4" />
            <Skeleton className="h-4 flex-1" />
        </div>
      ))}
    </div>
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Task Management</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2 mb-4">
          <Input
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Add a new task..."
            disabled={!user}
          />
          <Button onClick={handleAddTask} aria-label="Add task" disabled={!user}>
            <Plus />
          </Button>
        </div>
        <Separator className="mb-4" />
        <ScrollArea className="h-64">
          <div className="space-y-3 pr-4">
            {isUserLoading || areTasksLoading ? (
              renderLoadingState()
            ) : !user ? (
               <p className="text-center text-muted-foreground py-8">Please sign in to manage tasks.</p>
            ) : sortedTasks.length > 0 ? (
              sortedTasks.map((task) => (
                <div key={task.id} className="flex items-center gap-3 group">
                  <Checkbox
                    id={`task-${task.id}`}
                    checked={task.completed}
                    onCheckedChange={() => handleToggleTask(task.id, task.completed)}
                    aria-label={`Mark task ${task.text} as ${task.completed ? 'incomplete' : 'complete'}`}
                  />
                  <label
                    htmlFor={`task-${task.id}`}
                    className={`flex-1 text-sm cursor-pointer ${
                      task.completed ? 'line-through text-muted-foreground' : ''
                    }`}
                  >
                    {task.text}
                  </label>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-7 opacity-0 group-hover:opacity-100"
                    onClick={() => handleDeleteTask(task.id)}
                    aria-label={`Delete task ${task.text}`}
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              ))
            ) : (
              <p className="text-center text-muted-foreground py-8">No tasks yet. Add one above!</p>
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
