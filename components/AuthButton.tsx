"use client";

import { useAuthModal } from "@/components/AuthModal";

type Props = {
  mode: "login" | "register";
  className?: string;
  children: React.ReactNode;
};

export default function AuthButton({ mode, className, children }: Props) {
  const { open } = useAuthModal();
  return (
    <button type="button" onClick={() => open(mode)} className={className}>
      {children}
    </button>
  );
}
