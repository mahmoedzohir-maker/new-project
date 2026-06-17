import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import App from "@/App";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "فرصة العمر | منصة السحوبات والجوائز" },
      { name: "description", content: "منصة فرصة العمر للسحوبات والجوائز - شارك واربح جوائز قيمة" },
      { property: "og:title", content: "فرصة العمر | منصة السحوبات والجوائز" },
      { property: "og:description", content: "منصة فرصة العمر للسحوبات والجوائز - شارك واربح جوائز قيمة" },
    ],
  }),
  component: Index,
});

function Index() {
  // App uses localStorage (zustand) → render only on the client to avoid SSR mismatches.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return <App />;
}
