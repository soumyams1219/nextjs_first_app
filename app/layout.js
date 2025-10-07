"use client";
import Link from "next/link";
import { Provider } from "react-redux";
import { store } from "@/redux/store";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./components/Navbar";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
         <Provider store={store}>
          <Navbar/>
          <div className="container mt-4">{children}</div>
        </Provider>
      </body>
    </html>
  );
}

