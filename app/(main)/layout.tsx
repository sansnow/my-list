import Navbar from "@/Components/ui/Navbar";
import Sidebar from "@/Components/ui/Sidebar";
import SidebarEmailWrapper from "@/Components/ui/SidebarEmailWrapper";
import { Suspense } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">

      <Suspense>
        <SidebarEmailWrapper />
      </Suspense>
      <div className="flex flex-col items-center overflow-y-auto flex-1 min-w-0">
        <Navbar />
        <div className="w-full p-2">{children}</div>
      </div>
    </div>
  );
}
