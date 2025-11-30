// app/page.tsx
"use client"; // <<< ADD THIS

import React from "react";
import Home from "./Home";
import { useAuth } from "./context/AuthContext";

const Page = () => {
  const { user } = useAuth();

  return (
    <div>
      {/* Optionally, show a welcome message */}
      {user && (
        <p className="text-sm text-center mt-4">
          Welcome back, <span className="font-medium">{user.email}</span>!
          {user.role === "admin" && " (Admin)"}
        </p>
      )}

      <Home />
    </div>
  );
};

export default Page;
