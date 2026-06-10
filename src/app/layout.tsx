import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LASAK EDU | Mechanical Design & Analysis Training",
  description: "Premium mechanical design and analysis training for AutoCAD, SolidWorks, Creo, CATIA, NX CAD, ANSYS, HyperMesh, CFD, CAM, wiring harness, and 3D printing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full bg-white text-[#111111] flex flex-col font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
