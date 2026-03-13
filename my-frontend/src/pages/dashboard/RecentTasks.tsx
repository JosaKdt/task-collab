/* eslint-disable @typescript-eslint/no-explicit-any */
import type { FC } from 'react';

interface Props {
  tasks: any[];
}

const RecentTasks: FC<Props> = ({ tasks }) => {
  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded p-4">
      <h3 className="font-semibold text-gray-700 dark:text-gray-200 mb-4">Dernières tâches</h3>
      <ul className="space-y-2">
        {tasks.map(task => (
          <li key={task.id} className="border-b border-gray-200 dark:border-gray-700 py-2">
            <div className="font-medium">{task.title}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {task.project?.name || 'Sans projet'} - {task.status.replace('_', ' ')}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentTasks;
