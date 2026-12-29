import { useEffect, useState } from "react";

const greetings = [
  "Welcome",
  "Glad you're here",
  "Let's get started",
  "Good to see you",
  "Hey there, ready to chat?",
  "Welcome back",
  "Nice to have you here",
  "Jump right in",
  "Your conversations are waiting",
  "Hello, friend",
];

function GreetingPage() {
  const [isReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [visibleText, setVisibleText] = useState(
    isReducedMotion ? greetings[0] : "",
  );
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (isReducedMotion) return;

    const greeting = greetings[greetingIndex];
    const delay = isDeleting ? 45 : visibleText === greeting ? 1100 : 90;
    const timeout = window.setTimeout(() => {
      if (isDeleting) {
        if (visibleText.length === 0) {
          setIsDeleting(false);
          setGreetingIndex((index) => (index + 1) % greetings.length);
        } else {
          setVisibleText((text) => text.slice(0, -1));
        }
      } else if (visibleText === greeting) {
        setIsDeleting(true);
      } else {
        setVisibleText(greeting.slice(0, visibleText.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [greetingIndex, isDeleting, isReducedMotion, visibleText]);

  return (
    <div className="h-full w-full flex justify-center items-center">
      <p className="text-3xl font-semibold" aria-label="Welcome">
        <span aria-hidden="true">{visibleText}</span>
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-[1em] w-0.5 animate-pulse bg-current align-middle motion-reduce:animate-none"
        />
      </p>
    </div>
  );
}

export default GreetingPage;
