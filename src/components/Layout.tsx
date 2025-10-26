import { Outlet } from "react-router-dom";

export const Layout = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        <main className="flex-1  h-screen overflow-y-auto relative">
          <div className="p-4">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};
