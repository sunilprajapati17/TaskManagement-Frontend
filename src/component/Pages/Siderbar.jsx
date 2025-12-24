import React from "react";
import { Link } from "react-router-dom";

export default function Siderbar() {
  return (
    <>
      <div className="bg-gray-800 text-white w-60 min-h-screen p-4 space-y-4">
        <h2 className="text-xl font-bold mb-6">Task Manager</h2>
        <nav className="flex flex-col space-y-2">
          <Link to="/dashboard" className="hover:bg-gray-700 p-2 rounded">
            Dashboard
          </Link>
          <Link to="/pending" className="hover:bg-gray-700 p-2 rounded">
            Pending
          </Link>
          <Link to="/progress" className="hover:bg-gray-700 p-2 rounded">
            Progress
          </Link>
          <Link to="/completed" className="hover:bg-gray-700 p-2 rounded">
            Completed
          </Link>
          <Link to="/add-developer" className="hover:bg-gray-700 p-2 rounded">
            Add Developer
          </Link>
        </nav>
      </div>
    </>
  );
}
