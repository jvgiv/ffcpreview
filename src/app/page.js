import Problem from "./components/home/Problem";
import Plan from "./components/home/Plan";
import Pricing from "./components/home/Pricing";
import Guide from "./components/home/Guide";
import NewScorecard from "./components/home/NewScorecard";
import "./homepage.css";
import Quote from "./components/home/Quote";
import PunchTheClock from "./components/home/PunchTheClock";
import Image from "next/image";
import Link from "next/link";
import HomePageDefs from "./components/home/HomePageDefs";
import BelowLogo from "./components/home/BelowLogo";
import { Button } from "@mui/material";
import ButtonSection from "./components/home/ButtonSection";
import Stat from "./components/home/Stat";
import NewCta from "./components/home/NewCta";
import SeeBegin from "./components/home/SeeBegin";
import HolidayCarousel from "./components/ui/HolidayCarousel";

export default function Home() {
  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero-inner container">
          <p className="hero-eyebrow-top">
            A division of
            <br />
            First Financial Advisory
            <br />- Est. 1974 -{" "}
          </p>
          <h1 className="hero-sub-changes-top">
            {/* Financial stress isn&apos;t mostly a money problem. It&apos;s mostly a fog problem. Far Flung Change clears the fog.  - {" "}
            <strong style={{ color: "var(--white)" }}>Before you reach the Clubhouse.</strong> */}
            STOP {" "}
            <span style={{ color: "var(--red)" }}>
              <span style={{ fontWeight: "bold" }}>GUESSING</span> {" "}
            </span>{" "}
            ABOUT<br /> MONEY MATTERS
          </h1>
          <p className="hero-sub-title-text reveal">
            <span style={{ fontWeight: "bold", color: "var(--gray)" }}>
              Financial Orientation helps
              you find your bearings,
              <br /> so your next money move
              is{" "}
            </span>
            on purpose
          </p>
          {/* <Link
              href="/orientation"
              className="btn-primary reveal"
              style={{ fontSize: "1.3em" }}
            >
              SEE HOW IT WORKS
            </Link> */}
          {/* <ul style={{ listStyleType: "none" }} className="hero-sub-list">
            <li className="hero-sub-item">
              <div className="bullet-icon">
                <span style={{ color: "var(--white)" }}>POSITION</span>
              </div>
              <div className="hero-sub-item-text">
                <span style={{ color: "var(--gray)" }}>
                  See where you are on your financial map today
                </span>
              </div>
              <div className="hero-sub-icon">
                <Image
                  src="/svg/eye.svg"
                  alt="eyeball"
                  width={40}
                  height={40}
                  style={{ marginLeft: "0.5rem" }}
                />
              </div>
            </li>
            <li className="hero-sub-item">
              <div className="bullet-icon">
                <span style={{ color: "var(--white)" }}>QUESTIONS</span>
              </div>
              <div className="hero-sub-item-text">
                <span style={{ color: "var(--gray)" }}>
                  Clarify what matters most to you{" "}
                  right now
                </span>
              </div>
              <div className="hero-sub-icon">
                <Image
                  src="/svg/mag.svg"
                  alt="magnifying glass"
                  width={40}
                  height={40}
                  style={{ marginLeft: "0.5rem" }}
                />
              </div>
            </li>
            <li className="hero-sub-item">
              <div className="bullet-icon">
                READINESS
              </div>
              <div className="hero-sub-item-text">
                <span style={{ color: "var(--white)" }}>
                  Identify your next step with confidence
                </span>
              </div>
              <div className="hero-sub-icon">
                <Image
                  src="/svg/chair.svg"
                  alt="crosshair"
                  width={40}
                  height={40}
                  style={{ marginLeft: "0.5rem" }}
                />
              </div>
            </li>
          </ul> */}

          <div className="hero-sub-changes">
            {/* <span style={{ color: "var(--red)" }}>
              Welcome to Far Flung Change
            </span> */}
            {/* <p>practical financial orientation</p> */}
            {/* <p
              style={{
                color: "var(--homepage-gray)",
                fontSize: "clamp(1.8rem, 2vw, 1.2rem)",
                lineHeight: "1.3",
                fontFamily: "var(--font-playfair)",
                fontStyle: "italic",
                fontWeight: "bold",
                paddingBottom: "1rem",
                marginBottom: "5rem",
              }}
            >
              For people who want clarity. Not complexity.
            </p> */}

            {/* <Image
              src="/pfo.png"
              alt="practical financial orientation"
              width={599}
              height={104}
              style={{ width: "100%", height: "auto", maxWidth: "599px" }}
            /> */}
            {/* <div className="hero-logo-ring"> */}
            {/* <div className="hero-image-block hero-logo-block"> */}
            <Image
              className="hero-graphic-image"
              src="/svg/lgs.png"
              alt="FFC Logo - Practical Financial Orientation for Growin Up's Sake"
              width={412}
              height={394}
            />
            {/* </div> */}
            {/* </div> */}

            <HolidayCarousel />

              <SeeBegin />
            {/* <div>
              <Link className="cta-butt-top-page" href="/orientation" aria-label="See How It Works">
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
            </div> */}

            <Stat />

            <div className="hero-image-block hero-final-block">
              {/* <Image
                className="hero-final-image"
                src="/home/final.png"
                width={750}
                height={766}
                sizes="(max-width: 768px) 70vw, 700px"
                alt="Flight Path"
              /> */}
            </div>
            {/* <div className="mobile-hidden" style={{  }}>
              <Image
                src="/home/homebox.png"
                width={870}
                height={830}
                alt="flight path"
              />
            </div> */}
          </div>

          <ButtonSection />

          <BelowLogo />
          <div className="brand-signature"></div>
          {/* <div className="hero-actions">
            <Link
              href="#pricing-card"
              className="btn-primary"
              style={{ fontSize: "1.3em" }}
            >
              REVIEW THE OFFER
            </Link>
            <Link
              href="/logged-in/#member-access"
              className="btn-ghost"
              style={{ fontSize: "1.3em" }}
            >
              FREE Caddy Book + Scorecard
            </Link>
          </div> */}

          <div className="scroll-hint">
            {/* <span>scroll</span> */}
            <div className="scroll-line"></div>
          </div>
        </div>
      </section>
      {/* <Problem /> */}
      {/* <Guide /> */}
      {/* <Plan /> */}
      {/* <HomePageDefs /> */}
      {/* <NewScorecard /> */}
      {/* <Pricing /> */}
      <Quote />
      {/* <PunchTheClock /> */}
      <NewCta />
    </main>
  );
}
