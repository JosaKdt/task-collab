import React from "react";
import {
  HomeIcon,
  FolderIcon,
  UsersIcon,
  ClipboardIcon,
} from "@heroicons/react/24/outline";

type MenuItem = {
  name: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
};

const menu: MenuItem[] = [
  { name: "Dashboard", icon: HomeIcon },
  { name: "Projects", icon: FolderIcon },
  { name: "Teams", icon: UsersIcon },
  { name: "Tasks", icon: ClipboardIcon },
];

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-white shadow-lg flex flex-col">
      <div className="p-6 text-2xl font-bold text-indigo-600 border-b">
        TaskCollab
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {menu.map((item) => (
          <a
            key={item.name}
            href="#"
            className="flex items-center space-x-3 px-4 py-2 text-gray-700 rounded-lg hover:bg-indigo-100 hover:text-indigo-700 transition"
          >
            <item.icon className="h-5 w-5" />
            <span>{item.name}</span>
          </a>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
