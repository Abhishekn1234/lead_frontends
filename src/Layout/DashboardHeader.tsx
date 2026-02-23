import { useState } from "react";
import { useTogetherStore } from "../config/core/auth";

export default function DashboardHeader() {
  const [hasNotification] = useState(true);

  
  const user = useTogetherStore((state) => state.user);

  const initials = user?.username?.slice(0, 2).toUpperCase() || "";

  return (
    <header className="bg-gray-100 sticky top-0 z-40 shadow-sm">
      <div className="h-16 px-6 flex items-center justify-end">
        <div className="flex items-center space-x-4">
          

          <button className="relative p-2 rounded-full hover:bg-gray-200 transition duration-200">
            <svg
              className="w-6 h-6 text-gray-600 hover:text-blue-600 transition"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 
                   0118 14.158V11a6.002 6.002 0 
                   00-4-5.659V5a2 2 0 
                   10-4 0v.341C7.67 6.165 6 8.388 
                   6 11v3.159c0 .538-.214 1.055-.595 
                   1.436L4 17h5m6 0v1a3 3 0 
                   11-6 0v-1m6 0H9"
              />
            </svg>

            {hasNotification && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse" />
            )}
          </button>

          <button className="p-1 rounded-full hover:bg-gray-200 transition duration-200">
            <div className="w-9 h-9 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center text-white font-semibold shadow-sm">
              {initials || "?"}
            </div>
          </button>

          {user && <span className="text-gray-700 font-medium">{user.username}</span>}
        </div>
      </div>
    </header>
  );
}