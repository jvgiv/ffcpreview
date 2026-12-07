"use client";
import { useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Link from "next/link";
import { useAuth } from "../auth/AuthProvider";

const previewButtons = [
  {
    buttonSrc: "/buttons/tmapbutton.png",
    buttonAlt: "Treasure Map",
    href: "https://app.asset-map.com/i/wNnE11jm",
    preview: {
      src: "/buttonpreviews/map.png",
      alt: "Treasure Map Preview",
      text: "Your Far Flung Treasure Map, shown for an example client named Steady Ed. A one-page diagram with Ed in the center and boxes around him for each part of his finances. Income on the left: his job at $75,000 a year, other income, and Social Security. Retirement accounts below that: a 401k, a Roth IRA, a $45,000 Vanguard 401(k), and an old 401k. Insurance across the top: $200,000 term life, $50,000 group term life, other life insurance, and disability insurance. Savings and accounts on the right: checking, a $3,000 brokerage account, an emergency fund, a $12,000 savings account for a future down payment, a vacation fund, a taxable brokerage account, a possible inheritance, and $4,000 in checking. Debts and costs along the bottom and right: $24,000 in federal student loans, a school loan, a home and mortgage, rent, and long-term care for parents. A color-coded legend marks cash flow, property, retirement assets, non-retirement assets, liabilities, insurance, and other categories. Powered by Asset-Map.",
      width: 1500,
      height: 1500,
    },
  },
  {
    buttonSrc: "/buttons/caddybookbutton.png",
    buttonAlt: "CaddyBook",
    href: "/caddybook",
    preview: {
      src: "/buttonpreviews/cb.png",
      alt: "CaddyBook Preview",
      text: "The CaddyBook of Orientation, a practical field guide: identify where you are now. Seven elements, plain language, your notes. Before you proceed, scout the course. 7 essential elements. 15 minutes to complete. 0 wrong answers. 0 dollars cost, keep and share. Far Flung Change: forging fog into focus. Fueled by First Financial Advisory Services, Inc., 85 Beach Street, Westerly, RI 02891 USA. Get ready.",
      width: 1500,
      height: 1500,
    },
  },
  {
    buttonSrc: "/buttons/scorecardbutton.png",
    buttonAlt: "Scorecard",
    href: "/scorecard.pdf",
    preview: {
      src: "/buttonpreviews/sc.png",
      alt: "Scorecard Preview",
      text: "Far Flung Change Orientation Scorecard, an 18-hole card. Each hole has columns for Begun, Work in Progress, and Done. Front nine: 1 Accounts, 2 Reserves, 3 Debts, 4 Protection, 5 Benefits, 6 Savings, 7 Cash Flow, 8 Taxes, 9 Net Worth. Back nine: 10 Spending, 11 Timing, 12 Choices, 13 Investing, 14 Purchases, 15 Lifestyle, 16 Family, 17 Volatility, 18 Clarity. Spaces for name, start date, and finish date.",
      width: 1500,
      height: 1500,
    },
  },
  {
    buttonSrc: "/buttons/dstardefsbutton.png",
    buttonAlt: "DogStar Definitions",
    href: "/orientation/definitions",
    preview: {
      src: "/buttonpreviews/dsd.png",
      alt: "DogStar Definitions Preview",
      text: "DogStar Definitions: your financial field guide. Stop guessing at terms designed to confuse you. This is your personal field guide: 360 proprietary definitions mapping the 18 essential areas of financial orientation, from cash flow to investing. Need a deeper dive? You also get 6 specialized supplements uncovering 293 more advanced terms. More than just a glossary: it's the legend for your Far Flung Treasure Map. Example definition, number 14, The Gap, a concept. The difference between what comes in and what goes out. Simple arithmetic. Profound consequence. When the gap is positive, you have something to work with. When it is negative, everything else is noise. When it is zero, you are running, not building. But the gap is more than a number. It is the hinge, the moment of now between Then 1 and Then 2: between the financial life already lived and the financial life still possible. Then 1 is fixed. Then 2 is not yet written. The gap is where you stand between them, and the only place any act of financial liberty is ever actually available. Find your gap. Widen it. Then decide what it is for. Field note: The gap is not what is left over. It is what you were working toward. See: Surplus; Deficit; Savings Rate; Investing.",
      width: 1500,
      height: 1500,
    },
  },
  {
    buttonSrc: "/buttons/IRLoopbutton.png",
    buttonAlt: "IR-Loop",
    preview: {
      src: "/buttonpreviews/irl.png",
      alt: "IR-Loop Preview",
      text: "The I-R Loop, the Inquiry-Response Loop. An example email exchange. From an Orienteer to Far Flung Change, subject: What's the actual difference between APR and APY? Hi Flight Crew, an OQ for you. I see APR on our mortgage statement and APY on our savings account, and honestly I've always just treated them as the same thing. Is there an actual difference, or is it just different words for the same idea? Thanks, an Orienteer. The reply: Good OQ, and a genuinely useful one, because the two numbers aren't measuring the same thing. APR, Annual Percentage Rate, is the simple rate: what you're charged or earn on the original amount, with no compounding factored in. APY, Annual Percentage Yield, does factor in compounding, so it reflects what you actually pay or earn once interest starts earning interest on itself. That's part of why savings accounts tend to advertise APY, because it looks bigger, and loans tend to advertise APR, because it looks smaller: same underlying math, different frame. This one's in the Compendium of DogStar Definitions too, along with about 650 others. Continue the conversation. BE Oriented, Matty the Financial Caddy. Far Flung Change provides financial orientation only, not financial advice, whether here or in conversation. The I-R Loop: every OQ gets real attention from the Far Flung Flight Crew, and an open door to keep talking.",
      width: 1500,
      height: 1500,
    },
  },
  {
    buttonSrc: "/buttons/flightcrewbutton.png",
    buttonAlt: "Flight Crew",
    preview: {
      src: "/buttonpreviews/fc.png",
      alt: "Flight Crew Preview",
      text: "Flight Crew. At Far Flung Change, you get a Flight Crew shaped by decades of keen practice and action on and off the fairways, led by Matty the Financial Caddy and Pete the Greenskeeper. Captaining our roster: attentive course pros. Illustrated portraits of Matty the Financial Caddy, smiling in a flat cap and round glasses, and Pete the Greenskeeper, smiling with a gray beard and a dark cap. Our crew brings the balance every strong roster needs: eyes wide open on the holes ahead, customized service, and solid support that keeps you steady as each round twists and turns. Many strengths. Many roles. One shared purpose. Talk to your crew.",
      width: 1500,
      height: 1500,
    },
  },
];

export default function ButtonSection() {
  const { isAuthenticated, hasPaid } = useAuth();
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  // The enlarged preview's alt text carries everything written on it, so
  // screen reader users get the same content sighted visitors see.
  const slides = previewButtons.map(({ preview }) => ({
    src: preview.src,
    width: preview.width,
    height: preview.height,
    alt: [preview.alt, preview.text].filter(Boolean).join(". "),
  }));

  return (
    <section className="button-section" aria-label="Orientation options">
      {isAuthenticated ? (
        <div className="button-section-panel">
          <p className="button-section-eyebrow">
            <span style={{ color: "var(--red)" }}>THANK</span> YOU FOR{" "}
            <span style={{ color: "var(--red)" }}>REGISTERING</span>
          </p>
          <h2 className="button-section-title">
            UTILIZE{" "}
            <span style={{ color: "var(--red)" }}>YOUR FREE ORIENTATION</span>{" "}
            TOOLS
          </h2>
          <div className="button-section-actions-left">
            {previewButtons.slice(0, 3).map((button, index) => (
              <a
                key={button.buttonSrc}
                type="button"
                href={button.href}
                target="_blank"
                className="button-section-image-button"
                aria-label={`Open ${button.buttonAlt} preview`}
                // onClick={() => {
                //   setLightboxIndex(index);
                // }}
              >
                <Image src={button.buttonSrc} alt="" width={175} height={142} />
              </a>
            ))}
          </div>

          <div className="button-section-footer">
            <Link href="/logged-in" className="btn-primary dashboard-cta">
              Go to Dashboard
            </Link>
          </div>
        </div>
      ) : (
        <div className="button-section-panel">
          <p className="button-section-eyebrow">
            <span style={{ color: "var(--red)" }}>REGISTER</span> +{" "}
            <span style={{ color: "var(--red)" }}>UNLOCK</span>
          </p>
          <h2 className="button-section-title">
            FREE <span style={{ color: "var(--red)" }}>ORIENTATION</span> TOOLS
          </h2>
          <div className="button-section-actions-left">
            {previewButtons.slice(0, 3).map((button, index) => (
              <button
                key={button.buttonSrc}
                type="button"
                className="button-section-image-button"
                aria-label={`Open ${button.buttonAlt} preview`}
                onClick={() => {
                  setLightboxIndex(index);
                }}
              >
                <Image src={button.buttonSrc} alt="" width={175} height={142} />
              </button>
            ))}
          </div>

          <div className="button-section-footer">
            <Link
              href="/register"
              aria-label="Register and unlock free orientation tools"
            >
              <Image
                src="/buttons/register+momorrow.png"
                alt="See How"
                width={175}
                height={142}
              />
            </Link>
          </div>
        </div>
      )}

      {hasPaid ? (
        <div className="button-section-panel">
        <p className="button-section-eyebrow">
          <span style={{ color: "var(--red)" }}>THANK</span> YOU FOR{" "}
          <span style={{ color: "var(--red)" }}>ENROLLING</span>
        </p>
        <h2 className="button-section-title">
          DIVE INTO{" "}
          <span style={{ color: "var(--red)" }}>
            <br />
            GUIDED ORIENTATION
          </span>
        </h2>
        {/* <div className="button-section-actions">
          <button
            type="button"
            className="button-section-image-button"
            aria-label={`Open ${previewButtons[2].buttonAlt} preview`}
            onClick={() => {
              setLightboxIndex(2);
            }}
          >
            <Image
              src={previewButtons[2].buttonSrc}
              alt=""
              width={175}
              height={142}
            />
          </button>
        </div> */}
        <div className="button-section-actions">
          {/* {previewButtons.slice(3, 5).map((button, index) => ( */}
            <Link
              key={previewButtons[3].buttonSrc}
              type="button"
              href={previewButtons[3].href}
              className="button-section-image-button"
              aria-label={`Open ${previewButtons[3].buttonAlt} preview`}
              // onClick={() => {
              //   setLightboxIndex(index + 3);
              // }}
            >
              <Image src={previewButtons[3].buttonSrc} alt="" width={175} height={142} />
            </Link>
      

          <div className="button-section-actions">
            <button
              type="button"
              className="button-section-image-button"
              aria-label={`Open ${previewButtons[4].buttonAlt} preview`}
              onClick={() => {
                setLightboxIndex(4);
              }}
            >
              <Image
                src={previewButtons[4].buttonSrc}
                alt=""
                width={175}
                height={142}
              />
            </button>
          </div>

          <div className="button-section-actions">
            <button
              type="button"
              className="button-section-image-button"
              aria-label={`Open ${previewButtons[5].buttonAlt} preview`}
              onClick={() => {
                setLightboxIndex(5);
              }}
            >
              <Image
                src={previewButtons[5].buttonSrc}
                alt=""
                width={175}
                height={142}
              />
            </button>
          </div>
        </div>
        <div className="button-section-footer">
          {/* <Link
            href="/register"
            aria-label="Enroll and access guided orientation"
          >
            <Image
              src="/buttons/enroll+momorrow.png"
              alt="See How"
              width={175}
              height={142}
            />
          </Link> */}
        </div>
      </div>
      ) 
      : 
      (
        <div className="button-section-panel">
        <p className="button-section-eyebrow">
          <span style={{ color: "var(--red)" }}>ENROLL</span> +{" "}
          <span style={{ color: "var(--red)" }}>ACCESS</span>
        </p>
        <h2 className="button-section-title">
          GUIDED{" "}
          <span style={{ color: "var(--red)" }}>
            <br />
            ORIENTATION
          </span>
        </h2>
        {/* <div className="button-section-actions">
          <button
            type="button"
            className="button-section-image-button"
            aria-label={`Open ${previewButtons[2].buttonAlt} preview`}
            onClick={() => {
              setLightboxIndex(2);
            }}
          >
            <Image
              src={previewButtons[2].buttonSrc}
              alt=""
              width={175}
              height={142}
            />
          </button>
        </div> */}
        <div className="button-section-actions">
          {previewButtons.slice(3, 5).map((button, index) => (
            <button
              key={button.buttonSrc}
              type="button"
              className="button-section-image-button"
              aria-label={`Open ${button.buttonAlt} preview`}
              onClick={() => {
                setLightboxIndex(index + 3);
              }}
            >
              <Image src={button.buttonSrc} alt="" width={175} height={142} />
            </button>
          ))}

          <div className="button-section-actions">
            <button
              type="button"
              className="button-section-image-button"
              aria-label={`Open ${previewButtons[5].buttonAlt} preview`}
              onClick={() => {
                setLightboxIndex(5);
              }}
            >
              <Image
                src={previewButtons[5].buttonSrc}
                alt=""
                width={175}
                height={142}
              />
            </button>
          </div>
        </div>
        <div className="button-section-footer">
          <Link
            href="/register"
            aria-label="Enroll and access guided orientation"
          >
            <Image
              src="/buttons/enroll+momorrow.png"
              alt="See How"
              width={175}
              height={142}
            />
          </Link>
        </div>
      </div>)}
      <Lightbox
        open={lightboxIndex >= 0}
        close={() => {
          setLightboxIndex(-1);
        }}
        slides={slides}
        index={lightboxIndex}
      />
    </section>
  );
}
