"use client";

import { AnimatePresence } from "motion/react";
import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { OpeningEnvelope } from "@/components/invitation/OpeningEnvelope";
import { useBodyScrollLock } from "@/lib/hooks";
import { SectionNav } from "./SectionNav";

const InvitationOpenedContext = createContext(false);

/** True once the guest has opened the envelope and entered the site. */
export function useInvitationOpened() {
  return useContext(InvitationOpenedContext);
}

export function WeddingExperience({ children }: { children: ReactNode }) {
  const [opened, setOpened] = useState(false);
  useBodyScrollLock(!opened);

  const handleComplete = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setOpened(true);
  }, []);

  return (
    <InvitationOpenedContext.Provider value={opened}>
      <AnimatePresence>{!opened && <OpeningEnvelope key="envelope" onComplete={handleComplete} />}</AnimatePresence>

      {/* The content is always server-rendered underneath the envelope, so the
          invitation stays accessible even if animations or scripts fail. */}
      <div inert={!opened}>{children}</div>

      <AnimatePresence>{opened && <SectionNav key="nav" />}</AnimatePresence>
    </InvitationOpenedContext.Provider>
  );
}
