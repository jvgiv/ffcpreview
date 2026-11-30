"use client";
import React from "react";
import ThoughtGalleryLightbox from "@/app/components/ThoughtGalleryLightbox";
import styles from "./page.module.css";
import "../../homepage.css";
import { useState } from "react";

let gameTheoryImages = [
  {
    src: "/GT.1.png",
    alt: "Game Theory Image 1:  Deliberate to Liberate",
    text: "Deliberate to Liberate:  Momentum Begins Here",
    width: 1500,
    height: 1500,
  },
  {
    src: "/GT.2.png",
    alt: "Game Theory Image 2:  A story about a cat",
    text: "I once read about a cat who had been put on a table that was painted to match the checkerboard floor beneath it.  From his height it looked like smooth terrain - no edge, no difference, just floor.  He stepped forward with calm authority and an outbound ticket - until gravity stamped his passport.  Years later, I encountered a 7 foot drop of my own, quite by surprise.  Turns out that depth perception, with regard to both shot selection and life, gets better from experience.",
    width: 1500,
    height: 1500,
  },
  {
    src: "/GT.3.png",
    alt: "Game Theory Image 3: Stay Curious",
    text: "Notions become Motions.  Motions are then liberated.  what happens after all that activity finally comes to ground?  I've been thinking a lot about that lately.  Stay as curious as the last cat",
    width: 1500,
    height: 1500,
  },
  {
    src: "/GT.4.png",
    alt: "Game Theory Image 4: Where does your journey take you?",
    text: "Life - Chance may fuel your journey - but purpose is your driver.  Where will you go? Deliberate",
    width: 1500,
    height: 1500,
  },
  {
    src: "/GT.5.png",
    alt: "Game Theory Image 5: Blurry Times",
    text: "People forget to remember all the time, yet rarely recall forgetting.  The things that linger are rememberable",
    width: 1500,
    height: 1500,
  },
  {
    src: "/GT.6.png",
    alt: "Game Theory Image 6: Clear Times",
    text: "People forget to remember all the time, yet rarely recall forgetting.  The things that linger are rememberable",
    width: 1500,
    height: 1500,
  },
  {
    src: "/GT.7.png",
    alt: "Game Theory Image 7: What is shaped mindfully doesn't fade.  It stays",
    text: "An experience often begins with a single, simple choice.  One move placed here instead of there, promptly re-writing the script that'll still read: Ready/Aim/Strike!/Ready/Aim/Stroke.  With each turn, the view changes.  New bumpers, new cushions, and new angles and even chalk show up right on cue.  What comes next: is shaped by how that last break broke.  It's always been that way and probably always will.  At every pause, the choice is binary: this square or that one: solid or stripe.  Each decision permanently alters the board, so it's important to clear the things that need clearing.  First.  Before re-striking the refrain.  Second verse, same as the first.  As the field narrows, the urge to see everything at once fades.  Attention shifts to what's directly in front of you, what has earned that place of priority, and what shot must come next.  I've noticed that same pattern, roll after roll.  The most important decisions rarely arrive fully formed or tidily timed.  They unfold through constraint.  They test readiness.  They pay attention.  Seeing how the board changes next matters.  What's shaped mindfully doesn't fade.  It stays.  Rememberable",
    width: 1500,
    height: 1500,
  },
  {
    src: "/GT.8.png",
    alt: "Game Theory Image 8: Deliberate the Rememberable",
    text: "true wealth by any honest gauge measures a yardstick faithfully tracking neither numbers nor volume.  Examining a weighty concept in the light of reason unearths its roots.  Offshooting a deeper one, a richer one.  The crispiest, the coolest, an all amer-I-can concept: Liberty.  an invigorating boost of self command stirring, effervescent, refreshing.  Get going.  Pull then pop.  That conceptual tab.  Deliberate the rememberable.  Ahh.  Here.  Now I hear.  Do you? CAN you?",
    width: 1500,
    height: 1500,
  },
  {
    src: "/GT.9.jpg",
    alt: "Game Theory Image 9: Practical Financial Orientation",
    text: "Practical Financial orientation.  For growin Ups sake.  Be different.",
    width: 1500,
    height: 1500,
  },
];

let movieNightImages = [
  {
    src: "/mn.png",
    alt: "Movie Night Image 1: Deliberate to Liberate",
    text: "Momentum begins here",
    width: 1500,
    height: 1500,
  },
  {
    src: "/mn1.png",
    alt: "Movie Night Image 2: Be Steadfast",
    text: "an expanding dictionary does not await the perfect word's arrival.  Right on time.  No and So.  It finds the Perfect word.  Be Perfect.  then re-fines the Perfect Word.  Be perfect.  Be Steadfast.",
    width: 1500,
    height: 1500,
  },
  {
    src: "/mn2.png",
    alt: "Movie Night Image 3:  A Rebel",
    text: "Out in the wide dar, the smallest glimmer can redraw the whole sky.  A shift in thought.  A breath held longer than usual.  A decision that flickers in the mind before it fully forms.  That's how galaxies turn.  That's how journeys change.  Not with noise, but with a quiet intention that grows brighter as it moves.  You don't have to shout to alter the force.  Just lean in the direction of the life you are ready to live.  Even the faintest star can guide you...but only if you choose to follow it.  Be a rebel",
    width: 1500,
    height: 1500,
  },
  {
    src: "/yelbroad.jpg",
    alt: "Movie Night Image 4: The Yellow Brick Road.  Be oriented",
    text: "The Yellow Brick Road isn't about an encounter or a rebellion, or even being.  Be different.  It's about finding your direction.  Seeing the path beneath your feet.  Learning what you already carry.  Noticing who walks with you and who doesn't.  Realizing the authority you need is really quite close.  The road is visible but not simple.  Straight enough to follow, crooked enough to teach.  Some paths will diverge, some bricks won't fit.  Clarity of meaning matters more than mere motion at a moment such as this.  When the very next single step can turn the seeker into the guide.  Be Oriented.",
    width: 1500,
    height: 1500,
  },
  {
    src: "/mn4.jpg",
    alt: "Movie Night Image 5: That's all folks",
    text: "Thanks for following this first narrative run of idea-pieces.  We hope that it provoked some meaningful thoughts.  Although the tale does not end here, we think that, for now at least, we've covered enough of the essential reasons why financial orientation is a priceless personal asset.  We hope to hear from you when you are ready to spend your time for Growin Ups Sake.  Until then, be deliberate.  Be rememberable.  Deliberate the rememberable in your pursuit of liberty.  Be the wizard",
    width: 1500,
    height: 1500,
  },
  {
    src: "/bethebee.jpg",
    alt: "Movie Night Image 6: Be the be",
    text: "A glyph is a shaped mark of meaning.  A form that carries more than it shows.  A signal.  A stance.  A symbol that points beyond itself.  This is our essential glyph.  Be.  essence and being share a linguistic latin root: esse.  Our essential glyph appears reversed and red for a reason: To remind you that you can Be any way you choose.  Even + especially if that makes you different.  Be.  Flip the letters.  Break expectation.  Color them red.  Signal presence.  Being isn't a technique.  It's the stance before all others.  It's the way you meet the moment.  Before you move in it.  Freedom before form.  Presence before direction.  Be as you are. as you choose.  as the moment allows.  In the end, it's not so much a practice as it is a posture.  With + on purpose",
    width: 1500,
    height: 1500,
  },
  {
    src: "/br8kingaway.jpg",
    alt: "Movie Night Image 7: The core glyphs",
    text: "The core glyphs:  The buried tools of being.  Be is the essential glyph.  The uppermost layer.  Who we are now + here.  The visible stance.  The surface expression.  But being rests on deeper structures.  Five core glyphes buried below the dust of time, of habit, of information.  Always present, always ours, often forgotten.  Like Chance the Gardener.  We have to get off our spot, kneel down, touch the soil of our own lives to rediscover what's been underfoot.  These are our core glyphs: the existential tools we exhume when we begin to dig.  Be deliberate.  Choose your stance.  The practiced habit of meeting each moment with intention rather than drift.  It is how progress proceeds.  By choosing mindfully before moving.  Be rememberable.  Retain experiental continuity.  The trace you leave on your own timeline.  What your future you will thank the present you for preserving.  Carrying, clarifying.  Be different.  Claim distinct footing.  The courage to take the stance the world didnt script for you.  It marks where your own pattern of being begins, even if + though + when, symmetry might be an easier + less meaningful play.  Be a rebel.  Reject complacency.  The boundary setting act that breaks defaults and disrupts inherited scripts.  It creates room for a better yes by clearing space for an authentic stance.  Be oriented.  Observe alignment.  The compass beneath your posture poiting you toward what matters.  Not what is just nearest + loudest.  It frees motion in support of meaning.  These aren't techniques.  They're buried instruments of agency overlooked in part or in whole, sometimes for years, sometimes for a lifetime.  Excavation is the necessary task.  Recognition is the desired shift.  Being is the spot in the field. Telling us where to dig next",
    width: 3000,
    height: 3000,
  },
  {
    src: "/caddyshack.jpg",
    alt: "Movie Night Image 8: Caddyshack",
    text: "The fundamental glyph: the buried root of being.  The fundament supports the essence.  Liberty resides beneath.  Tools for access + transit, doze in between.  You right here just now being. Un-dusting + up-rooting routes at your feet.  Seeing what emerges.  Thereunder + thereby freeing.  The cleared + quiet space where choice is most potent.  When we brush off what's buried, habit, noise, drift, default.  When we stand where we are, mining the meaning, we find a mental truth: it's apparent. We are free now to choose how time is spent now, how posture is held now, how moments are met next.  Liberty is innate permission.  Inner unbuckling for breath + will: free will evermore.  Before + yet for direction. Before + yet for motion.  Before + yet for growth.  Arise + begin to be going.  Reclaim + proclaim this unalienable privilege of our being us: here + now",
    width: 1500,
    height: 1500,
  },
  {
    src: "/mn8.png",
    alt: "Movie Night image 9: Practical financial orientation",
    text: "Practical Financial orientation.  For growin Ups sake.  Be different.",
    width: 1500,
    height: 1500,
  },
];

let oriMattImages = [
  {
    src: "/fs0.png",
    alt: "Housework Image 1: Deliberate to Liberate",
    text: "Find your starting point at farflungchange.com.  Momentum begins here",
    width: 1500,
    height: 1500,
  },
  {
    src: "/om1.png",
    alt: "Housework Image 2: Be Oriented",
    text: "Orientation is essential.  Money matters feel confusing, stressful, or unclear for one simple reason: most people were never shown how to get oriented in the first place.  Fog isn't failure.  Fog is normal.  Steps are heavy when you can't see the field.  That's not a personal flaw - it's a visibility problem.  Be oriented.",
    width: 1500,
    height: 1500,
  },
  {
    src: "/om2.png",
    alt: "Housework Image 3: Clarity",
    text: "Clarity comes from orientation.  People gather advice, scroll videos, skim articles, compare optionsk, stress about timing, and listen to friends.  Some of it helps, but nothing truly gets clearer.  Because information helps, just not before orientation.  Without a reference point, nothing you learn has anywhere to land.  It just adds to the noise.  When you finally see where you stand: the noise quiets.  The pressure drops.  Your next choice becomes obvious",
    width: 1500,
    height: 1500,
  },
  {
    src: "/om3.png",
    alt: "Housework Image 4: Welcome",
    text: "Confident choices come from clarity.  Clarity comes from orientation.  See the full picture.  Know where you stand.  Before making moves that matter.  Be oriented.  If money matters feel foggy, step this way + see things change.  For the better",
    width: 1500,
    height: 1500,
  },
  {
    src: "/allin1.png",
    alt: "Housework Image 5: Fog",
    text: "Does financial fog feel familiar?  maybe your map just needs a legend.  Orientation brings clarity.  Clarity brings confidence.  Your round is not over.  Yet.  Be oriented.  For growin ups sake.  Try far flung change before you reach the clubhouse",
    width: 1500,
    height: 1500,
  },
  {
    src: "/pf0gusfinal.png",
    alt: "Housework Image 6: Practical financial orientation",
    text: "Practical Financial orientation.  For growin Ups sake.  Be different.",
    width: 1500,
    height: 1500,
  },
  // { src: "/fs6.png", alt: "", width: 1500, height: 1500 },
];

let fogSeriesImages = [
  {
    src: "/fs0.png",
    alt: "Fog Series Image 1: Deliberate to Liberate",
    text: "Deliberate to Liberate.  Far Flung Change.  Practical Financial Orientation for Growin Ups Sake.  Find your starting point at farflungchange.com.  Momentum begins here",
    width: 1500,
    height: 1500,
  },
  {
    src: "/fs1.png",
    alt: "Fog Series Image 2: Money Matters",
    text: "What would change if Money Matters Finally Made sense to you?  Far Flung Change helps you make sense as things change",
    width: 1500,
    height: 1500,
  },
  {
    src: "/fs2.png",
    alt: "Fog Series Image 3: Fog",
    text: "Most people think financial stress is all about money.  It's not.  It's mostly just fog.  Far Flung Change helps you make change that makes sense",
    width: 1500,
    height: 1500,
  },
  {
    src: "/fs3.jpg",
    alt: "Fog Series Image 4: Be oriented",
    text: "Confused by money matters? it's not that you're not smart enough.  You just need to Be Oriented.  Far Flung change helps you deliberate to liberate",
    width: 1500,
    height: 1500,
  },
  {
    src: "/fs4.png",
    alt: "Fog Series Image 5: Motion",
    text: "When the fog breaks? you see better.  You start choosing.  Far Flung Change helps you turn notions into motions",
    width: 1500,
    height: 1500,
  },
  {
    src: "/fs5.png",
    alt: "Fog Series Image 6: Talk is Cheap",
    text: "What would change if money matters finally made sense to you?  Let far flung change help you find out.  Talk is cheap.  disorientation isn't.",
    width: 1500,
    height: 1500,
  },
  {
    src: "/pf0gusfinal.png",
    alt: "Fog Series Image 7: FFC",
    text: "Far Flung Change.  Practical Financial Orientation for Growin Ups Sake.  Find your starting point at farflungchange.com.  Momentum begins here",
    width: 1500,
    height: 1500,
  },
];

const galleries = [
  {
    images: gameTheoryImages,
    title: "Game Theory",
    copy: "Before spreadsheets, there were games. Turns out, they taught you every skill you needed : deliBErate : rememBErable : difBErent",
  },
  {
    images: movieNightImages,
    title: "Movie Night",
    copy: "Beyond classrooms, there were movies. Turns out, they taught you every concept you needed : sBEadfast : a reBEl : oBiEnted",
  },
  {
    images: fogSeriesImages,
    title: "Fog Bank",
    copy: `Most financial stress isn't about money. It's about fog. These frames help clear it. : <span style={{ color: "var(--red)" }}>BE</span> Oriented :`,
  },
  {
    images: oriMattImages,
    title: "Housework",
    copy: "You don't need more information. You need a place to stand. Come on Up + Mind Your Step.",
  },
];

export default function ThoughtGallery() {
  const [gallery, setGallery] = useState(-1);
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={`${styles.heroCopy} ${styles.revealCard} reveal`}>
          <p className={styles.eyebrow}>Thought Gallery</p>
          <h1 className={styles.title}>
            Visual prompts for <span>deliberate thinking.</span>
          </h1>
          <p className={styles.lead}>
            Frames that change what you see when you linger and look.
          </p>
        </div>

        <aside
          className={`${styles.heroPanel} ${styles.revealCard} reveal`}
          style={{ transitionDelay: "0.12s" }}
        >
          <p className={styles.panelLabel}>HOW TO WALK IN</p>
          <p className={styles.panelBody}>
            Browse the boards. Open anything that stops you. This is a place to
            notice patterns, not collect answers.
          </p>
        </aside>
      </section>

      <nav className={styles.navBar}>
        <p className={styles.navTitle}>
          The more angles you see wealth from, the less foreign the landscape
          feels. Pick a chamber.
        </p>
        <div className={styles.navButtonRow}>
          {galleries.map((gal, index) => (
            <button
              key={index}
              type="button"
              aria-pressed={gallery === index}
              className={`${styles.navButton} ${gallery === index ? styles.active : ""}`}
              onClick={() => setGallery(index)}
            >
              {gal.title}
            </button>
          ))}
        </div>
      </nav>

      {gallery === -1 ? null : (
        <section
          className={`${styles.gallerySection} ${styles.revealCard} reveal`}
          style={{ transitionDelay: "0.18s" }}
        >
          <div
            className={`${styles.galleryIntro} reveal`}
            style={{ transitionDelay: "0.24s" }}
          >
            <p className={styles.sectionLabel}>Chamber Contents</p>
          </div>
          <ThoughtGalleryLightbox
            images={galleries[gallery].images}
            title={galleries[gallery].title}
            copy={galleries[gallery].copy}
          />
        </section>
      )}
    </main>
  );
}
