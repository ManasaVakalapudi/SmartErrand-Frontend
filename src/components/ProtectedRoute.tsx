'use client';
import React from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

type Props = {
  children: React.ReactNode;
  allowedRole: "customer" | "helper";
};

const ProtectedRoute = ({ children, allowedRole }: Props) => {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    console.log('user',user);
    if (!user || user.role !== allowedRole) {
      router.push("/login");
    }
  }, [user, allowedRole, router]);

  if (!user || user.role !== allowedRole) {
    return null;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
