import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Cursor } from "@/components/Cursor";

export const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* <Cursor /> */}
      <Navbar />
      <main className="flex-1 pt-20">{children}</main>
      <Footer />
    </div>
  );
};
