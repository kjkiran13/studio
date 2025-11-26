import { TasksCard } from '@/components/tasks-card';

export default function TasksPage() {
  return (
    <div>
       <p className="mb-6 text-muted-foreground">
        Schedule and track farming tasks, such as planting, watering, and harvesting.
      </p>
      <div className="max-w-4xl mx-auto">
        <TasksCard />
      </div>
    </div>
  );
}
