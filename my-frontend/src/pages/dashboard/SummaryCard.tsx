interface Props {
  label: string;
  value: number;
}

export default function SummaryCard({ label, value }: Props) {
  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded p-4 flex flex-col items-center">
      <div className="text-gray-500 dark:text-gray-300">{label}</div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  );
}
