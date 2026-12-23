import { Outlet } from "react-router";

export default function MainContainer() {
  return (
    <main className="flex-1 bg-slate-100 flex flex-col">
      <div className="container mx-auto min-h-s py-5">
        <Outlet />
      </div>
    </main>
  );
}
