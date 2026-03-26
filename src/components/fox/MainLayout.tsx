import { ReactNode } from "react";
import FloatingSidebar from "./FloatingSidebar";
import Header from "./Header";

interface MainLayoutProps {
  children: ReactNode;
  rightSidebar?: ReactNode;
}

const MainLayout = ({ children, rightSidebar }: MainLayoutProps) => (
  <div className="min-h-screen relative">
    <div className="aurora-bg" />
    <Header />
    <FloatingSidebar />
    <div className="flex pt-14">
      <div className="w-16 flex-shrink-0" /> {/* spacer for floating sidebar */}
      <main className="flex-1 max-w-2xl mx-auto px-4 py-6">
        {children}
      </main>
      {rightSidebar && (
        <aside className="hidden xl:block w-80 flex-shrink-0 pr-4 py-6">
          {rightSidebar}
        </aside>
      )}
    </div>
  </div>
);

export default MainLayout;
