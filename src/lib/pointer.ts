import type { PointerEvent } from 'react';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function handleSpotlightMove(e: PointerEvent<HTMLElement>) {
  if (e.pointerType === 'touch' || prefersReducedMotion()) return;
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--px', `${(e.clientX - rect.left).toFixed(1)}px`);
  el.style.setProperty('--py', `${(e.clientY - rect.top).toFixed(1)}px`);
}

export function handleShowcaseTilt(e: PointerEvent<HTMLElement>) {
  if (e.pointerType === 'touch' || prefersReducedMotion()) return;
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const nx = (e.clientX - rect.left) / rect.width - 0.5;
  const ny = (e.clientY - rect.top) / rect.height - 0.5;
  el.style.setProperty('--tilt-x', `${(-ny * 9).toFixed(2)}deg`);
  el.style.setProperty('--tilt-y', `${(nx * 11).toFixed(2)}deg`);
  el.style.setProperty('--px', `${((nx + 0.5) * 100).toFixed(1)}%`);
  el.style.setProperty('--py', `${((ny + 0.5) * 100).toFixed(1)}%`);
}

export function resetShowcaseTilt(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  el.style.setProperty('--tilt-x', '0deg');
  el.style.setProperty('--tilt-y', '0deg');
  el.style.setProperty('--px', '50%');
  el.style.setProperty('--py', '42%');
}

export function handleMagneticMove(e: PointerEvent<HTMLElement>) {
  if (e.pointerType === 'touch' || prefersReducedMotion()) return;
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
  const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 7;
  el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
}

export function resetMagnetic(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.transform = '';
}
