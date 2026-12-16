"use client";

import { useEffect, useState } from "react";
import CommandPalette from "@/components/command/CommandPalette";
import Header from "./Header";

export default function HomeNavigation() {
  const [isCommandOpen, setIsCommandOpen] = useState(false);

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsCommandOpen((open) => !open);
      }
    }

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  return (
    <>
      <Header onSearchClick={() => setIsCommandOpen(true)} />
      <CommandPalette isOpen={isCommandOpen} setIsOpen={setIsCommandOpen} />
    </>
  );
}
