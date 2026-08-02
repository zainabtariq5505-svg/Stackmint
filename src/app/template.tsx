"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <motion.div key={pathname} className="min-h-screen flex flex-col">
        {/* Page Transition Overlay */}
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 0, transitionEnd: { display: "none" } }}
          exit={{ opacity: 1, display: "flex" }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] bg-black flex items-center justify-center pointer-events-none"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex flex-col items-center justify-center"
          >
            <div className="relative w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden mb-4 border border-white/10 shadow-[0_0_30px_rgba(212,175,55,0.15)]">
               <Image 
                 src="/logo.jpg" 
                 alt="Stackmint Logo" 
                 fill 
                 className="object-cover"
                 priority
               />
            </div>
            <span className="font-display font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-b from-[#FFF7D6] via-[#D4AF37] to-[#8A5A19] text-2xl drop-shadow-[0_0_15px_rgba(212,175,55,0.2)]">
              STACKMINT
            </span>
          </motion.div>
        </motion.div>

        {/* Page Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-1 flex flex-col"
        >
          {children}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
