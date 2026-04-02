import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface TeleprompterProps {
  messages: string[];
  speed?: number;
  className?: string;
}

export function Teleprompter({
  messages,
  speed = 4000,
  className,
}: TeleprompterProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (messages.length === 0) return;
    
    const interval = setInterval(() => {
      setIsVisible(false);

      setTimeout(() => {
        setCurrentIndex((prev) => {
          const next = prev + 1;
          return next >= messages.length ? 0 : next;
        });
        setIsVisible(true);
      }, 500);
    }, speed);

    return () => clearInterval(interval);
  }, [messages.length, speed]);

  // Reset index if it becomes out of bounds due to messages array shrinking
  useEffect(() => {
    if (currentIndex >= messages.length && messages.length > 0) {
      setCurrentIndex(0);
    }
  }, [messages.length, currentIndex]);

  if (messages.length === 0) return null;

  return (
    <div className={cn("relative h-full overflow-hidden flex items-center", className)}>
      <div
        className={cn(
          "transition-all duration-500 ease-in-out w-full truncate",
          isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-2",
        )}
      >
        {messages[currentIndex]}
      </div>
    </div>
  );
}