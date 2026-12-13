import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useUI } from "@/context/UIContext";
import { Corners, PlayDisc, Placeholder, Rec } from "@/components/ui-cb/Bits";

export const ProjectLightbox = () => {
  const { project, setProject } = useUI();
  return (
    <Dialog.Root open={Boolean(project)} onOpenChange={(v) => !v && setProject(null)}>
      <AnimatePresence>
        {project && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div className="fixed inset-0 z-[80] bg-black/90 backdrop-blur-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            </Dialog.Overlay>
            <Dialog.Content forceMount aria-describedby={undefined} onClick={(e) => e.target === e.currentTarget && setProject(null)}
              className="fixed inset-0 z-[81] flex items-center justify-center p-3">
              <motion.div data-testid="global-project-lightbox" data-lenis-prevent
                className="w-[min(1100px,94vw)]"
                initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                <div className="mb-4 flex items-center justify-between">
                  <Dialog.Title className="label-mono text-[#A3A3A3]">{project.label}</Dialog.Title>
                  <Dialog.Close data-testid="lightbox-close-btn" aria-label="Close" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white hover:border-[#FFB800]"><X size={18} /></Dialog.Close>
                </div>
                <div className="relative grid aspect-video place-items-center overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0A]">
                  <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_40%,rgba(255,184,0,0.12),transparent)]" />
                  <Corners inset="18px" />
                  <div className="absolute left-6 top-6"><Rec label="Showreel" /></div>
                  <div className="relative flex flex-col items-center gap-6 px-6 text-center">
                    <PlayDisc size={84} />
                    <Placeholder text={project.placeholder} testId="lightbox-placeholder" />
                  </div>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
};
