import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const PublicLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1 p-4">
        <div className="max-w-6xl mx-auto w-full px-4">
          <Outlet /> {/* renders nested pages here */}
        </div>
      </main>
    </div>
  );
};

export default PublicLayout;
