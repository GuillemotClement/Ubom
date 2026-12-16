import { Outlet } from "react-router";

export default function MainContainer() {
  return (
    <main className="flex-1 bg-slate-100 flex flex-col">
      <div className="container mx-auto border py-20 bg-white my-10">
        <Outlet />
      </div>
    </main>
  );
}
