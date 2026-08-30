"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import gsap from "gsap";

export interface CardItem {
  imgUrl: string;
  alt?: string;
  linkUrl?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  features?: string[];
  badge?: string;
}

interface SocialCardsProps {
  cards: CardItem[];
  activeIndex?: number;
  onActiveCardChange?: (index: number) => void;
}

const MAX_VISIBLE = 7;
const HALF = 3;

const FAN_POSITIONS = [
  { rot: -18, scale: 0.8,   x: -24, y: 5.0, zIndex: 1 },
  { rot: -12, scale: 0.86,  x: -17, y: 2.8, zIndex: 2 },
  { rot: -6,  scale: 0.93,  x: -8.5, y: 0.9, zIndex: 3 },
  { rot: 0,   scale: 1.0,   x: 0,    y: 0.0, zIndex: 10 },
  { rot: 6,   scale: 0.93,  x: 8.5,  y: 0.9, zIndex: 3 },
  { rot: 12,  scale: 0.86,  x: 17,   y: 2.8, zIndex: 2 },
  { rot: 18,  scale: 0.8,   x: 24,   y: 5.0, zIndex: 1 },
];

function getResponsiveMultiplier(width: number) {
  if (width < 480) return 0.25;
  if (width < 640) return 0.35;
  if (width < 768) return 0.48;
  if (width < 1024) return 0.7;
  return 0.9;
}

function getHeightMultiplier(width: number) {
  let idealPx: number;
  if (width < 480) idealPx = 18 * 16;
  else if (width < 640) idealPx = 22 * 16;
  else if (width < 768) idealPx = 24 * 16;
  else if (width < 1024) idealPx = 28 * 16;
  else idealPx = 30 * 16;

  const available = window.innerHeight * 0.6;
  if (available >= idealPx) return 1;
  return available / idealPx;
}

function getSlotConfig(totalCards: number, slot: number) {
  if (totalCards >= MAX_VISIBLE) return FAN_POSITIONS[slot];
  const center = totalCards >> 1;
  const distance = totalCards > 1 ? (slot - center) / center : 0;
  const absDistance = Math.abs(distance);
  return {
    rot: distance * 18,
    scale: 1.0 - 0.2 * absDistance * absDistance,
    x: distance * 24,
    y: absDistance * absDistance * 5.0,
    zIndex: 10 - Math.abs(slot - center),
  };
}

const ARROW_CLASSES =
  "relative flex items-center justify-center rounded-full border border-primary/20 dark:border-primary/30 bg-background/90 dark:bg-card/90 backdrop-blur-md text-foreground/80 cursor-pointer shrink-0 z-30 outline-none shadow-md hover:border-primary hover:text-primary active:scale-95 transition-all duration-200";

export default function SocialCards({ cards, activeIndex: externalActiveIndex, onActiveCardChange }: SocialCardsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isAnimating = useRef(false);
  const hasEntered = useRef(false);
  const directionRef = useRef<"left" | "right" | null>(null);
  const prevVisible = useRef<Set<number>>(new Set());
  const lastScrollTime = useRef(0);

  const totalCards = cards.length;
  const needsPagination = totalCards > MAX_VISIBLE;
  const [centerIndex, setCenterIndex] = useState(
    externalActiveIndex !== undefined ? externalActiveIndex : HALF
  );

  useEffect(() => {
    if (externalActiveIndex !== undefined && externalActiveIndex !== centerIndex) {
      setCenterIndex(externalActiveIndex);
    }
  }, [externalActiveIndex, centerIndex]);

  const getVisibleMap = useCallback((center: number) => {
    const map = new Map<number, number>();
    for (let slot = 0; slot < MAX_VISIBLE; slot++) {
      const cardIdx = ((center + slot - HALF) % totalCards + totalCards) % totalCards;
      map.set(cardIdx, slot);
    }
    return map;
  }, [totalCards]);

  const cycle = useCallback((direction: "left" | "right") => {
    if (totalCards <= 1) return;
    isAnimating.current = true;
    directionRef.current = direction;
    setCenterIndex(prev => {
      const nextIndex = direction === "right" ? (prev + 1) % totalCards : (prev - 1 + totalCards) % totalCards;
      if (onActiveCardChange) onActiveCardChange(nextIndex);
      return nextIndex;
    });
  }, [totalCards, onActiveCardChange]);

  const handleCardClick = (cardIndex: number) => {
    if (cardIndex === centerIndex) return;
    isAnimating.current = true;
    const diff = (cardIndex - centerIndex + totalCards) % totalCards;
    directionRef.current = diff <= totalCards / 2 ? "right" : "left";
    setCenterIndex(cardIndex);
    if (onActiveCardChange) onActiveCardChange(cardIndex);
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !totalCards) return;

    const cardElements = Array.from(container.querySelectorAll<HTMLElement>(".fan-card"));
    if (!cardElements.length) return;

    const visibleMap = getVisibleMap(centerIndex);
    const previouslyVisible = prevVisible.current;
    const direction = directionRef.current;
    const isFirstMount = !hasEntered.current;
    const multiplier = getResponsiveMultiplier(window.innerWidth);
    const hMult = getHeightMultiplier(window.innerWidth);
    const slotCount = needsPagination ? MAX_VISIBLE : totalCards;
    const config = (slot: number) => getSlotConfig(slotCount, slot);

    if (isFirstMount) isAnimating.current = true;

    let completedCount = 0;
    const visibleCount = visibleMap.size;
    const onCardDone = () => {
      if (++completedCount >= visibleCount) {
        isAnimating.current = false;
        if (isFirstMount) hasEntered.current = true;
      }
    };

    cardElements.forEach((card, cardIndex) => {
      const slot = visibleMap.get(cardIndex);
      const wasVisible = previouslyVisible.has(cardIndex);

      if (slot !== undefined) {
        const { x, y, rot, scale, zIndex } = config(slot);
        const target = {
          x: `${x * multiplier}rem`,
          y: `${y * hMult}rem`,
          rotation: rot,
          scale,
          opacity: 1,
          zIndex: cardIndex === centerIndex ? 50 : zIndex,
        };

        if (isFirstMount) {
          gsap.set(card, { x: 0, y: `${8 * hMult}rem`, rotation: 0, scale: 0.5, opacity: 0 });
          gsap.to(card, { ...target, duration: 1.0, ease: "elastic.out(1.05,.78)", delay: 0.15 + slot * 0.05, onComplete: onCardDone });
        } else if (!wasVisible) {
          const enterX = direction === "right" ? 30 : -30;
          gsap.set(card, { x: `${enterX}rem`, y: `${y * hMult}rem`, rotation: direction === "right" ? 25 : -25, scale: 0.5, opacity: 0 });
          gsap.to(card, { ...target, duration: 0.5, ease: "power2.out", onComplete: onCardDone });
        } else {
          gsap.to(card, { ...target, duration: 0.45, ease: "power2.out", onComplete: onCardDone });
        }
      } else if (wasVisible) {
        const exitX = direction === "right" ? -30 : 40;
        gsap.to(card, { x: `${exitX}rem`, opacity: 0, scale: 0.5, rotation: direction === "right" ? -25 : 25, duration: 0.35, ease: "power2.in", zIndex: 0 });
      } else if (isFirstMount) {
        gsap.set(card, { opacity: 0, scale: 0.3, x: 0, y: 0, zIndex: 0 });
      }
    });

    prevVisible.current = new Set(visibleMap.keys());

    // Mouse Wheel Scroll Navigation
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > 5 || Math.abs(e.deltaX) > 5) {
        const now = Date.now();
        if (now - lastScrollTime.current > 180) {
          lastScrollTime.current = now;
          if (e.deltaY > 0 || e.deltaX > 0) {
            cycle("right");
          } else {
            cycle("left");
          }
        }
      }
    };

    // Touch Swipe Navigation
    let touchStartX = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchStartX = e.touches[0].clientX;
    };
    const onTouchEnd = (e: TouchEvent) => {
      const touchEndX = e.changedTouches[0].clientX;
      const diff = touchEndX - touchStartX;
      if (Math.abs(diff) > 25) {
        if (diff < 0) cycle("right");
        else cycle("left");
      }
    };

    container.addEventListener("wheel", onWheel, { passive: true });
    container.addEventListener("touchstart", onTouchStart, { passive: true });
    container.addEventListener("touchend", onTouchEnd, { passive: true });

    // Hover interactions
    const visibleEntries: { el: HTMLElement; slot: number; cardIndex: number }[] = [];
    cardElements.forEach((el, i) => {
      const slot = visibleMap.get(i);
      if (slot !== undefined) visibleEntries.push({ el, slot, cardIndex: i });
    });
    visibleEntries.sort((a, b) => a.slot - b.slot);

    let activeSlot: number | null = null;
    let leaveTimer: NodeJS.Timeout | null = null;
    const centerSlot = visibleEntries.length >> 1;

    const updateHoverLayout = (hoveredSlot: number | null) => {
      const mult = getResponsiveMultiplier(window.innerWidth);
      const hM = getHeightMultiplier(window.innerWidth);

      visibleEntries.forEach(({ el, slot, cardIndex }) => {
        const base = config(slot);
        let targetX = base.x * mult;
        let targetY = base.y * hM;
        let targetRot = base.rot;
        let targetScale = base.scale;
        let delay = 0;

        if (hoveredSlot !== null) {
          const distance = Math.abs(slot - hoveredSlot);
          delay = distance * 0.02;

          if (slot === hoveredSlot) {
            targetY -= 1.8 * hM;
            targetScale *= 1.06;
          } else {
            const normalized = centerSlot > 0 ? (slot - centerSlot) / centerSlot : 0;
            const pushStrength = 6 * (1 - Math.abs(normalized)) * (1 + 0.2 * Math.max(0, 3 - distance));

            if (slot < hoveredSlot) {
              targetX -= pushStrength * mult;
              targetRot -= 2.5 / (distance + 1);
            } else {
              targetX += pushStrength * mult;
              targetRot += 2.5 / (distance + 1);
            }

            if (slot === visibleEntries.length - 1 && hoveredSlot < centerSlot) targetY -= 0.8 * hM;
            if (slot === 0 && hoveredSlot > centerSlot) targetY -= 0.8 * hM;
          }
        } else {
          delay = Math.abs(slot - centerSlot) * 0.02;
        }

        gsap.to(el, {
          x: `${targetX}rem`, y: `${targetY}rem`, rotation: targetRot, scale: targetScale,
          duration: 0.4, delay, ease: "power2.out", overwrite: "auto",
        });
        gsap.set(el, { zIndex: cardIndex === centerIndex ? 50 : base.zIndex });
      });
    };

    const enterHandlers = visibleEntries.map(({ el, slot }) => {
      const handler = () => {
        if (leaveTimer) { clearTimeout(leaveTimer); leaveTimer = null; }
        if (activeSlot !== slot) {
          activeSlot = slot;
          updateHoverLayout(slot);
        }
      };
      el.addEventListener("mouseenter", handler);
      return { el, handler };
    });

    const onMouseLeave = () => {
      if (leaveTimer) clearTimeout(leaveTimer);
      leaveTimer = setTimeout(() => { activeSlot = null; updateHoverLayout(null); }, 40);
    };
    container.addEventListener("mouseleave", onMouseLeave);

    const onResize = () => { updateHoverLayout(activeSlot); };
    window.addEventListener("resize", onResize);

    return () => {
      enterHandlers.forEach(({ el, handler }) => el.removeEventListener("mouseenter", handler));
      container.removeEventListener("wheel", onWheel);
      container.removeEventListener("touchstart", onTouchStart);
      container.removeEventListener("touchend", onTouchEnd);
      container.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("resize", onResize);
      if (leaveTimer) clearTimeout(leaveTimer);
    };
  }, [centerIndex, totalCards, getVisibleMap, needsPagination, cycle]);

  if (!totalCards) return null;

  const chevron = (direction: "left" | "right") => (
    <svg className="relative z-[2] w-3.5 h-3.5 sm:w-4 sm:h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points={direction === "left" ? "15 18 9 12 15 6" : "9 18 15 12 9 6"} />
    </svg>
  );

  return (
    <div className="flex flex-col items-center w-full relative z-20">
      <div className="relative flex items-center justify-center w-full max-w-[85rem] px-2 sm:px-6">
        
        {/* Floating Side Chevron Arrow Buttons */}
        {totalCards > 1 && (
          <>
            <button
              onClick={() => cycle("left")}
              className="absolute left-2 sm:left-4 lg:left-8 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-primary/30 bg-background/80 dark:bg-card/80 backdrop-blur-xl text-primary shadow-xl hover:bg-primary hover:text-primary-foreground hover:scale-110 active:scale-95 transition-all duration-300 z-50 group cursor-pointer"
              aria-label="Previous card"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:-translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <button
              onClick={() => cycle("right")}
              className="absolute right-2 sm:right-4 lg:right-8 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-primary/30 bg-background/80 dark:bg-card/80 backdrop-blur-xl text-primary shadow-xl hover:bg-primary hover:text-primary-foreground hover:scale-110 active:scale-95 transition-all duration-300 z-50 group cursor-pointer"
              aria-label="Next card"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </>
        )}

        <div ref={containerRef} className="fan-layout flex relative justify-center items-center w-full max-w-[75rem] h-[240px] sm:h-[280px] md:h-[310px]">
          {cards.map((card, index) => {
            const isCenter = index === centerIndex;
            return (
              <div
                key={index}
                onClick={() => handleCardClick(index)}
                className="fan-card absolute cursor-pointer transition-all duration-300"
              >
                <div 
                  className={`relative w-36 sm:w-44 md:w-50 h-48 sm:h-56 md:h-62 rounded-2xl overflow-hidden shadow-xl border transition-all duration-300 ${
                    isCenter 
                      ? "border-primary ring-4 ring-primary/40 shadow-primary/40 scale-105" 
                      : "border-border/60 opacity-80 hover:opacity-100 hover:border-primary/60"
                  }`}
                >
                  <img
                    src={card.imgUrl}
                    loading="lazy"
                    alt={card.alt || card.title || `Card ${index}`}
                    className="absolute inset-0 w-full h-full object-cover z-10"
                  />
                  
                  {/* Dark Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent z-20" />
                  
                  {/* Card Title & Badge */}
                  <div className="absolute bottom-0 inset-x-0 p-3 z-30 text-white flex flex-col justify-end">
                    {card.badge && (
                      <span className="inline-block w-fit text-[9px] font-extrabold uppercase tracking-wider bg-primary text-primary-foreground px-2 py-0.5 rounded-full mb-1 shadow-sm">
                        {card.badge}
                      </span>
                    )}
                    <h4 className="text-xs sm:text-sm font-bold tracking-tight text-white line-clamp-1">
                      {card.title}
                    </h4>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Pagination Controls (< • • • • • • • >) */}
      {totalCards > 1 && (
        <div className="flex items-center justify-center gap-3 mt-3 sm:mt-4 z-30">
          <button className={`${ARROW_CLASSES} w-8 h-8 sm:w-9 sm:h-9`} onClick={() => cycle("left")} aria-label="Previous">
            {chevron("left")}
          </button>
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card/70 border border-primary/20 backdrop-blur-md shadow-md">
            {cards.map((card, i) => (
              <button
                key={i}
                onClick={() => handleCardClick(i)}
                className={`transition-all duration-300 flex items-center justify-center ${
                  i === centerIndex 
                    ? "w-6 h-2 rounded-full bg-primary ring-2 ring-primary/40 shadow-sm" 
                    : "w-2 h-2 rounded-full bg-muted-foreground/30 hover:bg-muted-foreground/70"
                }`}
                aria-label={`Go to slide ${i + 1}`}
                title={card.title}
              />
            ))}
          </div>
          <button className={`${ARROW_CLASSES} w-8 h-8 sm:w-9 sm:h-9`} onClick={() => cycle("right")} aria-label="Next">
            {chevron("right")}
          </button>
        </div>
      )}
    </div>
  );
}
