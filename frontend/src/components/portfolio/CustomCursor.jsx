import { useEffect, useRef } from 'react';

/**
 * Decorative cursor ring that follows the mouse. Updates the DOM directly,
 * so the page itself never re-renders on mouse move. Hidden on touch screens.
 */
const CustomCursor = ({ className = '', size = 32 }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return undefined;
    const move = (e) => {
      if (ref.current) ref.current.style.transform = `translate(${e.clientX - size / 2}px, ${e.clientY - size / 2}px)`;
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [size]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`fixed top-0 left-0 rounded-full pointer-events-none z-[110] hidden md:block ${className}`}
      style={{ width: size, height: size, transform: 'translate(-100px, -100px)' }}
    />
  );
};

export default CustomCursor;
