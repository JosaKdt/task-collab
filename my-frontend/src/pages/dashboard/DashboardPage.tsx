/* eslint-disable @typescript-eslint/no-explicit-any */

import { useEffect, useState } from 'react';
import { getSummary, getTasksByStatus, getRecentTasks, getRecentProjects } from '../../api/dashboard';
import SummaryCard from './SummaryCard';
import TasksByStatus from './TasksByStatus';
import RecentTasks from './RecentTasks';
import RecentProjects from './RecentProjects';

export default function DashboardPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [summary, setSummary] = useState<any>(null);
  const [tasksByStatus, setTasksByStatus] = useState<Record<string, number>>({});
  const [recentTasks, setRecentTasks] = useState<any[]>([]);
  const [recentProjects, setRecentProjects] = useState<any[]>([]);

  useEffect(() => {
    getSummary().then(res => setSummary(res.data));
    getTasksByStatus().then(res => setTasksByStatus(res.data));
    getRecentTasks().then(res => setRecentTasks(res.data));
    getRecentProjects().then(res => setRecentProjects(res.data));
  }, []);

  return (
    <div className="p-6 flex flex-col gap-6">
      {summary && (
        <div className="grid grid-cols-4 gap-4">
          <SummaryCard label="Projets" value={summary.totalProjects} />
          <SummaryCard label="Tâches" value={summary.totalTasks} />
          <SummaryCard label="Utilisateurs" value={summary.totalUsers} />
          <SummaryCard label="Tâches complétées" value={summary.completedTasks} />
        </div>
      )}

      {tasksByStatus && <TasksByStatus data={tasksByStatus} />}

      <RecentTasks tasks={recentTasks} />

      <RecentProjects projects={recentProjects} />
    </div>
  );
}
