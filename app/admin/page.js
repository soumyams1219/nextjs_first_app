"use client";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { user,token } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!token) {
      const storedToken = localStorage.getItem("token");
      const storedUser = localStorage.getItem("user");
      if (!storedToken) {
        router.push("/login");
      }
    }
  }, [token, router]);

  if (!token) return null; 

  return (
    <div className="container mt-5">
      <h2>Admin Dashboard</h2>
      <p>Welcome Admin</p>
    </div>
  );
}
