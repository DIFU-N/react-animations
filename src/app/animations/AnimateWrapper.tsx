"use client";
import { AnimatePresence } from "motion/react";
import { usePathname } from "next/navigation";

export default function AnimateWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <div key={pathname} className=" flex flex-col flex-1 min-h-0">{children}</div>
    </AnimatePresence>
  );
}