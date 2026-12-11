import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';

export const SMOOTH_EASE = [0.16, 1, 0.3, 1] as const;

interface BlurFadeProps {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
  immediate?: boolean;
}

/**
 * 21st.dev-inspired BlurFade editorial reveal.
 * Uses only compositor-safe properties (opacity, transform, filter) and respects reduced motion.
 */
export function BlurFade({
  children,
  delay = 0,
  yOffset = 14,
  className = '',
  immediate = false,
}: BlurFadeProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const initial = { opacity: 0, y: yOffset, filter: 'blur(4px)' };
  const visible = { opacity: 1, y: 0, filter: 'blur(0px)' };

  if (immediate) {
    return (
      <motion.div
        initial={initial}
        animate={visible}
        transition={{ duration: 0.55, delay, ease: SMOOTH_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initial}
      whileInView={visible}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: SMOOTH_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MagneticButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  strength?: number;
}

/**
 * 21st.dev-inspired magnetic cursor-tracking button with spring physics and sheen sweep.
 */
export function MagneticButton({
  children,
  variant = 'primary',
  strength = 0.16,
  className = '',
  onClick,
  type = 'button',
  disabled,
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 24, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 320, damping: 24, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (prefersReduced || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const variantClasses =
    variant === 'primary'
      ? 'bg-[#8C1D2C] text-[#FBFBF9] hover:bg-[#6E1420] shadow-[0_1px_2px_rgba(20,20,19,0.12)]'
      : variant === 'secondary'
        ? 'bg-[#141413] text-[#FBFBF9] hover:bg-[#2A2A27]'
        : 'bg-transparent text-[#141413] border border-[#141413]/15 hover:border-[#141413]/40 hover:bg-[#F2F1EC]';

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      whileTap={prefersReduced || disabled ? undefined : { scale: 0.98 }}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg px-6 py-3 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C1D2C] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${variantClasses} ${className}`}
      {...(rest as Record<string, unknown>)}
    >
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

/**
 * 21st.dev-inspired radial spotlight card with subtle warm brass cursor sheen and micro-lift.
 */
export function SpotlightCard({
  children,
  className = '',
  onClick,
}: SpotlightCardProps) {
  const prefersReduced = useReducedMotion();
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-200);
    mouseY.set(-200);
  };

  const spotlightBg = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(154, 116, 50, 0.08), transparent 72%)`;

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`group relative overflow-hidden rounded-xl border border-[#141413]/[0.08] bg-white transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:border-[#141413]/[0.16] ${className}`}
    >
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: spotlightBg }}
        />
      )}
      <div className="relative z-20 flex h-full flex-col">{children}</div>
    </div>
  );
}

interface AnimatedTabOption<T extends string> {
  value: T;
  label: string;
  count?: number;
}

interface AnimatedFilterTabsProps<T extends string> {
  options: AnimatedTabOption<T>[];
  active: T;
  onChange: (value: T) => void;
  layoutId?: string;
}

/**
 * 21st.dev-inspired spring-animated segmented control tabs.
 */
export function AnimatedFilterTabs<T extends string>({
  options,
  active,
  onChange,
  layoutId = 'velan-filter-tab',
}: AnimatedFilterTabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label="Filter handmade dolls by craft"
      className="no-scrollbar flex w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-lg bg-[#F2F1EC] p-1 sm:inline-flex sm:w-auto sm:flex-wrap sm:overflow-visible"
    >
      {options.map((opt) => {
        const isActive = opt.value === active;
        return (
          <button
            key={opt.value}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(opt.value)}
            className={`relative min-h-[38px] sm:min-h-0 rounded-md px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#8C1D2C] cursor-pointer ${
              isActive
                ? 'text-[#141413]'
                : 'text-[#575652] hover:text-[#141413]'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-md bg-white shadow-[0_1px_2px_rgba(20,20,19,0.08)]"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              <span>{opt.label}</span>
              {typeof opt.count === 'number' && (
                <span className="tabular-nums text-[11px] text-[#575652]">
                  {opt.count}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Zero-Broken-Image resilient photography wrapper with smooth fade-in and studio fallback.
 */
export function SafeImage({
  src,
  alt,
  title,
  className = '',
  style,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F2F1EC] via-[#EAE7DF] to-[#E2DDD2] p-6 text-center ${className}`}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#8C1D2C]/70"
        >
          <circle cx="20" cy="11" r="5" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M11 33C12.5 23.5 15.5 19 20 19C24.5 19 27.5 23.5 29 33H11Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M16 26H24" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <span className="font-serif text-base font-medium text-[#141413]">
          {title || alt}
        </span>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#F2F1EC]">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        style={style}
        className={`h-full w-full object-cover transition-[opacity,transform] duration-500 ease-out ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
}
