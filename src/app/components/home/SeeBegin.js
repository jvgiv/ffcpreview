"use client"
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/app/components/auth/AuthProvider"

export default function SeeBegin() {
    const { isAuthenticated, isLoading, authUser } = useAuth();

  return !isAuthenticated ? (
    <div>
      <Link
        className="cta-butt-top-page"
        href="/orientation"
        aria-label="See How It Works"
      >
        <Image
          src="/buttons/seehow1.png"
          alt="See How It Works"
          width={200}
          height={150}
        />
      </Link>
      <Link className="cta-butt-top-page" href="/register">
        <Image
          src="/buttons/beginow.png"
          alt="Begin Now"
          width={200}
          height={150}
        />
      </Link>
    </div>
  ) : (
    <Link href="/logged-in" className="btn-primary dashboard-cta">
        Go to Dashboard
    </Link>
  );
}
