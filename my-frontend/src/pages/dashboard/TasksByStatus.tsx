import type { FC } from 'react';

interface Props {
  data: Record<string, number>;
}

const TasksByStatus: FC<Props> = ({ data }) => {
  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded p-4">
      <h3 className="font-semibold text-gray-700 dark:text-gray-200 mb-4">Tâches par statut</h3>
      <ul className="space-y-2">
        {Object.entries(data).map(([status, count]) => (
          <li key={status} className="flex justify-between">
            <span className="capitalize">{status.replace('_', ' ')}</span>
            <span>{count}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TasksByStatus;
