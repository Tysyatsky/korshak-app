import { lazy, Suspense, useEffect, useState } from 'react';
import { isNewYearActive, newYearConfig } from './config';

// Loaded only while the greeting is active, so it costs nothing for the rest of the year
const NewYearModal = lazy(() => import('./NewYearModal'));

const SEEN_KEY = 'newYear2027Seen';

function wasSeen(): boolean {
  try {
    return newYearConfig.oncePerSession && sessionStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, '1');
  } catch {
    // Storage blocked: the greeting will simply show again on the next load
  }
}

export default function NewYear() {
  const [mounted, setMounted] = useState(false);
  const [opened, setOpened] = useState(false);

  // The date is checked in the browser, never while pre-rendering: a page built in January must
  // not keep the greeting in its HTML in February.
  useEffect(() => {
    if (!isNewYearActive() || wasSeen()) return;
    const timer = window.setTimeout(() => {
      setMounted(true);
      setOpened(true);
    }, newYearConfig.delayMs);
    return () => window.clearTimeout(timer);
  }, []);

  if (!mounted) return null;

  const close = () => {
    markSeen();
    setOpened(false);
  };

  return (
    <Suspense fallback={null}>
      <NewYearModal opened={opened} onClose={close} />
    </Suspense>
  );
}
