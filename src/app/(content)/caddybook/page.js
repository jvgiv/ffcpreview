"use client";
import React from "react";
import { useState, useEffect, useRef } from "react";
import "./caddybook.css";
import NavBar from "@/app/components/caddybook/CaddyNavBar";
import CurrentPage from "@/app/components/caddybook/CurrentPage";
import elements from "../../../data/caddybook.js";
import { useAuth } from "@/app/components/auth/AuthProvider";
import emailjs from "@emailjs/browser";

const serviceId = process.env.NEXT_PUBLIC_SERVICE_ID;
const templateId = process.env.NEXT_PUBLIC_TEMPLATE_ID;
const publicKeyEnv = process.env.NEXT_PUBLIC_PUBLIC_KEY;

const PAGES = [
  { id: "cover", title: "Cover", sub: "far flung change" },
  { id: "toc", title: "The Course", sub: "seven elements" },
  { id: "el-1", title: "Position", sub: "where you are" },
  { id: "el-2", title: "Terrain", sub: "what surrounds you" },
  { id: "el-3", title: "Forces", sub: "what's acting on you" },
  { id: "el-4", title: "Questions", sub: "what matters now" },
  { id: "el-5", title: "Pace", sub: "where tempo ties in" },
  { id: "el-6", title: "Options", sub: "how to scan for lines" },
  { id: "el-7", title: "Readiness", sub: "when clarity compounds" },
  { id: "notes", title: "Your Notes", sub: "summary of all elements" },
  { id: "scorecard", title: "Scorecard", sub: "orientation scorecard" },
  { id: "closing", title: "Next Steps", sub: "momentum begins here" },
];

export default function CaddyBook() {
  const { authUser, profile } = useAuth();
  const [loading, setLoading] = useState(0);
  const [current, setCurrent] = useState(0);
  const [notes, setNotes] = useState({
    position: "",
    terrain: "",
    forces: "",
    questions: "",
    pace: "",
    options: "",
    readiness: "",
    email: profile?.email || "",
    displayName: profile?.displayName || "",
    phoneNumber: profile?.phoneNumber || "",
    zipCode: profile?.zipCode || "",
    ageRange: profile?.ageRange || "",
  });

  const originalNotesRef = useRef(false);
  const pageRegionRef = useRef(null);
  const hasMountedRef = useRef(false);

  // When the page changes, move focus to the new page so screen readers
  // announce it. Skipped on first load so we don't steal focus.
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    pageRegionRef.current?.focus({ preventScroll: true });
  }, [current]);

  useEffect(() => {
    const savedData = localStorage.getItem("tempNotes");

    if (!savedData) {
      return;
    }

    try {
      const parsed = JSON.parse(savedData);
      setNotes(parsed);
      originalNotesRef.current = false;
    } catch (e) {
      console.error("Failed to load saved data!");
    }
  }, []);

  const handleChange = (slug, value) => {
    setNotes((prev) => ({
      ...prev,
      [slug]: value,
    }));
    originalNotesRef.current = true;
  };

  function goTo(n) {
    setCurrent(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (originalNotesRef.current) {
      localStorage.setItem("tempNotes", JSON.stringify(notes));
      originalNotesRef.current = false;
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    emailjs
      .send(serviceId, templateId, notes, { publicKey: publicKeyEnv })
      .then(() => {
        setCurrent(13);
        localStorage.removeItem("tempNotes");
        originalNotesRef.current = false;
      })
      .catch((error) => {
        // console.error('EmailJS error:', error);
        setCurrent(12);
      });
  };

  const page = PAGES[current];
  const pageLabel = page
    ? `Page ${current + 1} of ${PAGES.length}: ${page.title}, ${page.sub}`
    : current === 13
      ? "Notes sent"
      : "Sending notes failed";
  const memberProfile = {
    displayName: profile?.displayName || authUser?.displayName || "",
    zipCode: profile?.zipCode || "",
    ageRange: profile?.ageRange || "",
  };

  return (
    <div className="page">
      <section
        ref={pageRegionRef}
        tabIndex={-1}
        aria-label={pageLabel}
        className="caddy-page-region"
      >
        <CurrentPage
          index={current}
          data={elements}
          notes={notes}
          handleChange={handleChange}
          memberProfile={memberProfile}
          handleSubmit={handleSubmit}
          onRetrySubmit={() => goTo(current - 1)}
          goTo={goTo}
        />
      </section>
      <NavBar
        notes={notes}
        pages={PAGES}
        current={current}
        onPrev={() => goTo(current - 1)}
        onNext={() => goTo(current + 1)}
      />
    </div>
  );
}
