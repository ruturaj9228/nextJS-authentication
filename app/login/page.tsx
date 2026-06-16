"use client";

import { useState } from "react";

export default function Login() {

    const [user, setUser] = useState({
        email: "",
        password: "",
    });

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold">Login Page</h1>

      <div className="mt-4 bg-white p-2 rounded shadow-md">
        <input
          type="email"
          placeholder="Email"
          value={user.email}
          onChange={(e) => setUser({...user, email: e.target.value})}
        />
      </div>
      <div className="mt-4 bg-white p-2 rounded shadow-md">
        <input
          type="password"
          placeholder="Password"
          value={user.password}
          onChange={(e) => setUser({...user, password: e.target.value})}
        />
      </div>
    </div>
  );
}