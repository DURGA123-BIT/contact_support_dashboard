import { useState } from "react";
import ContactForm from "./pages/ContactForm";
import AdminDashboard from "./pages/AdminDashboard";
import Loader from "./components/Loader";
import { registerLoadingSetter } from "./api/axiosClient";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  const [loading, setLoading] = useState(false);
  registerLoadingSetter(setLoading);

  return (
    <>
      <ToastContainer />
      <Loader loading={loading} />
      <ContactForm />
      <AdminDashboard />
    </>
  );
}
