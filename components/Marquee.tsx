import { Asterisk } from "lucide-react";
import { marquee } from "@/src/data/content";

/**
 * Marquee strip — marigold background, leaf text. The list is
 * duplicated so the CSS animation (translateX -50%) loops seamlessly.
 */
export default function Marquee() {
  return (
    <div className="overflow-hidden border-y-2 border-ink bg-marigold py-3.5" aria-hidden="true">
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((copy) => (
          <span key={copy} className="flex items-center">
            {marquee.items.map((item) => (
              <span
                key={`${copy}-${item}`}
                className="flex items-center gap-6 pr-6 font-display text-xl font-black tracking-tight whitespace-nowrap text-leaf uppercase sm:text-2xl"
              >
                {item}
                <Asterisk className="text-leaf" size={26} strokeWidth={3} />
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
