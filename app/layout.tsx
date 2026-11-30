import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./style.css";
import Header from "./header";

export const metadata: Metadata = {
  title: "Portfolio | Quazi Mahabubul Hasan",
  description:
    "Quazi Mahabubul Hasan - QA Automation Engineer. Skills, experience, projects and blogs.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#0a192f] text-white overflow-x-hidden">
        <Header />
        <main>{children}</main>
        <footer className="p-6 text-center text-sm sm:text-base">
          <p>
            © {new Date().getFullYear()} Quazi Mahabubul Hasan. All rights
            reserved.
          </p>
        </footer>
      </body>
    </html>
  );
}
