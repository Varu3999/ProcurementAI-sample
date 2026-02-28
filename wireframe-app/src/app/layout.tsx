import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { RoleProvider } from "@/components/RoleContext";
import { StoreHydration } from "@/components/StoreHydration";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Valued AI — Procurement Dashboard",
  description: "AI-powered procurement for manufacturing",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} font-sans antialiased`}>
        <RoleProvider>
          <StoreHydration>
            <div className="flex h-screen overflow-hidden bg-[#F8F9FB]">
              <Sidebar />
              <main className="flex-1 overflow-auto scrollbar-thin">{children}</main>
            </div>
          </StoreHydration>
        </RoleProvider>
      </body>
    </html>
  );
}
