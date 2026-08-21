import React, { useEffect, useRef } from 'react';
import { CursorDot } from './cursor.css';

const Cursor = () => {
  const cursorRef = useRef(null);
  const targetPos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });
  const hasMoved = useRef(false);

  useEffect(() => {
    let animationFrameId;

    const onMouseMove = e => {
      targetPos.current = { x: e.clientX, y: e.clientY };
      if (!hasMoved.current) {
        hasMoved.current = true;
        currentPos.current = { x: e.clientX, y: e.clientY };
        if (cursorRef.current) {
          cursorRef.current.style.opacity = '1';
        }
      }
    };

    const onMouseLeave = () => {
      if (cursorRef.current) {
        cursorRef.current.style.opacity = '0';
      }
    };

    const onMouseEnter = () => {
      if (cursorRef.current && hasMoved.current) {
        cursorRef.current.style.opacity = '1';
      }
    };

    const render = () => {
      const ease = 0.18;
      currentPos.current.x +=
        (targetPos.current.x - currentPos.current.x) * ease;
      currentPos.current.y +=
        (targetPos.current.y - currentPos.current.y) * ease;

      if (cursorRef.current) {
        const x = currentPos.current.x - 7;
        const y = currentPos.current.y - 7;
        cursorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <CursorDot ref={cursorRef} aria-hidden="true" />;
};

export default Cursor;
