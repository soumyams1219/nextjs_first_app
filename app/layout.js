"use client";
import "bootstrap/dist/css/bootstrap.min.css"; 
import { Provider, useDispatch } from "react-redux";
import { useEffect } from "react";
import { store } from "@/redux/store";
import { setUserFromStorage } from "@/redux/authSlice";
import Navbar from "./components/Navbar";

function AppContent({ children }) {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setUserFromStorage());
  }, [dispatch]);

  return (
    <>
      <Navbar />
      <main className="container mt-4">{children}</main>
    </>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Provider store={store}>
          <AppContent>{children}</AppContent>
        </Provider>
      </body>
    </html>
  );
}
