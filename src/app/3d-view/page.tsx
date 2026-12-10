import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "3D View",
  description: "Prime Pro Builder 3D architectural view route.",
  alternates: {
    canonical: "/3d-view",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function ThreeDViewPage() {
  return (
    <main
      id="main-content"
      aria-label="3D View"
      className="min-h-screen bg-white pt-20"
    />
  );
}
