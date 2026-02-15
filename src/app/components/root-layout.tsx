import { Outlet } from "react-router";
import { Header } from "@/app/components/header";
import { Footer } from "@/app/components/footer";

export function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
