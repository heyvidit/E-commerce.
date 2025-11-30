// app/PageContent.tsx
"use client";

import React from "react";
import { useAuth } from "./context/AuthContext";

export default function PageContent() {
  const { user } = useAuth();

  return (
    <div>
      <h1>Welcome {user ? user.email : "Guest"}!</h1>
      {user?.role === "admin" && <p>You are an admin.</p>}
    </div>
  );
}
