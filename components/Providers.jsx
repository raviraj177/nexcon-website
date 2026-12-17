'use client';
import { MotionConfig } from 'framer-motion';

// Visitors who ask for reduced motion get content without movement.
export default function Providers({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
