import { useCallback, useEffect, useRef, useState } from "react";
import { EMAIL_REGEX } from "../util/util";

export default function useForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [timer, setTimer] = useState(0);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const handleWaiting = useCallback(
    (time: number) => {
      if (time <= 0) return;

      clearTimer();
      setTimer(time);

      intervalRef.current = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            clearTimer();
            return 0;
          }

          return prev - 1;
        });
      }, 1000);
    },
    [clearTimer]
  );

  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  const handleSendResetLink = useCallback(() => {
    if (timer > 0) return;

    const trimmed = email.trim();
    if (!trimmed) {
      setError("Please enter your email address.");
      setSent(false);
      return;
    }
    if (!EMAIL_REGEX.test(trimmed)) {
      setError("Please enter a valid email address.");
      setSent(false);
      return;
    }

    setError("");
    setSent(true);
    console.log("Send reset link to:", trimmed);
    handleWaiting(30);
  }, [email, timer, handleWaiting]);

  return {
    email,
    setEmail,
    handleSendResetLink,
    error,
    sent,
    timer,
    setSent,
    setError,
  };
}
