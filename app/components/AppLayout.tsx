import { ReactNode } from "react";
import Sidebar from "./Navbar/Sidebar";
import NavBar from "./Navbar/NavBar";
type AppLayoutProps = {
    children: ReactNode;
  };
export default function AppLayout( {children}:AppLayoutProps) {
  return (
    <div className="flex min-h-screen containers  m-auto">
      
       <Sidebar/>
      {/* Main Content */}
      <div className="flex-1"> 

        {/* Navbar */}
        
        <NavBar />

      
        {/* Page content */}
        <main className="">
          {children}
        </main>
      </div>
    </div>
  );
}
