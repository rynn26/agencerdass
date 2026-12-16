import { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, PROMO_CONFIG } from '../config/promoConfig';
import { EASE_OUT_EXPO } from './MotionPrimitives';

export function FloatingWhatsApp() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const shouldShow = latest > 360;
    if (shouldShow !== visible) {
      setVisible(shouldShow);
    }
  });

  const waUrl = buildWhatsAppUrl(
    `Halo Admin ${PROMO_CONFIG.appName}, saya ingin tanya soal aplikasi & cara pakainya.`
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          initial={{ opacity: 0, y: 16, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.95 }}
          transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.95 }}
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat WhatsApp Admin"
          className="fixed right-4 bottom-20 z-40 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#059669] px-4 py-2.5 text-xs font-bold text-white shadow-lg transition-colors hover:bg-[#047857] md:right-5 md:bottom-5 md:text-sm"
        >
          <MessageCircle className="h-4 w-4" />
          <span className="hidden sm:inline">Chat Admin WA</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
