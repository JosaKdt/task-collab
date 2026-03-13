/* eslint-disable @typescript-eslint/no-explicit-any */
import type { FC } from 'react';

interface Props {
  projects: any[];
}

const RecentProjects: FC<Props> = ({ projects }) => {
  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded p-4">
      <h3 className="font-semibold text-gray-700 dark:text-gray-200 mb-4">Derniers projets</h3>
      <ul className="space-y-2">
        {projects.map(proj => (
          <li key={proj.id} className="border-b border-gray-200 dark:border-gray-700 py-2">
            <div className="font-medium">{proj.name}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Membres: {proj.members?.map((m: { fullname: any; }) => m.fullname).join(', ') || 'Aucun'}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentProjects;
