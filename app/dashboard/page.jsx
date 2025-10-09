"use client";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { logout } from "@/redux/authSlice";

export default function DashboardPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { user, token } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!token) {
      const storedToken = localStorage.getItem("token");
      const storedUser = localStorage.getItem("user");
      if (storedToken && storedUser) {

      } else {
        router.push("/login");
      }
    }
  }, [token, router]);

  if (!token) return null; 

  const handleLogout = () => {
    dispatch(logout());
    router.push("/login");
  };

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow-sm">
        <h3 className="text-center mb-3">Welcome to Dashboard</h3>
        <p className="text-center">
          Logged in as <strong>{user.email}</strong>
        </p>
        <div className="text-center">
          <button className="btn btn-danger" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
