'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut } from 'firebase/auth'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleUser } from '@fortawesome/free-solid-svg-icons'
import { useAuth } from '@/app/components/auth/AuthProvider'
import { getFirebaseAuth } from '@/lib/firebase/auth'
import { useAuthenticatedProfileImage } from '@/lib/firebase/useAuthenticatedProfileImage'

export default function Header() {
  const pathName = usePathname();
  const { authUser, profile, hasPaid, isAuthenticated } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)
  const profileMenuRef = useRef(null)
  const profileImageUrl = useAuthenticatedProfileImage(authUser, profile)
  const homeSectionLinks = [
    { href: '/#problem', label: 'The Problem', element: "problem" },
    { href: '/#solution', label: 'The Solution', element: "solution" },
    { href: '/#plan', label: 'The Process', element: "plan" },
    { href: '/#definitions-preview', label: 'DogStar Definitions', element: "definitions-preview" },
    { href: '/#scorecard', label: 'Orientation ScoreCard', element: "scorecard" },
    { href: '/#pricing', label: 'MenuBoard', element: "pricing" },
    { href: '/#cta', label: 'Punch The Clock', element: "cta" },
  ]

  useEffect(() => {
    if (!isProfileMenuOpen) {
      return undefined
    }

    const handlePointerDown = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setIsProfileMenuOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsProfileMenuOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isProfileMenuOpen])

  const handleMenuToggle = () => {
    setIsProfileMenuOpen(false)
    setIsMenuOpen((current) => !current)
  }

  const handleNavClose = () => {
    setIsMenuOpen(false)
    setIsProfileMenuOpen(false)
  }

  const handleHomeClick = () => {
    handleNavClose()

    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' })
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: 'auto' })
      })
    }
  }

  const handleProfileMenuToggle = () => {
    setIsMenuOpen(false)
    setIsProfileMenuOpen((current) => !current)
  }

  const handleLogout = async () => {
    await signOut(getFirebaseAuth())
    handleNavClose()
    window.location.assign('/')
  }

  const scrollToSection = (id, targetPage, clearHash = true) => {
    const currentPath = window.location.pathname;

    if (
      currentPath === targetPage ||
      (targetPage === "/" && currentPath === "")
    ) {
      const element = document.getElementById(id);

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        if (clearHash) {
          setTimeout(() => {
            window.history.replaceState(
              null,
              "",
              window.location.pathname + window.location.search,
            );
          }, 1200);
        }
      } 
    }
    else {
      window.location.assign(`${targetPage}#${id}`)
    }
  };

  return (
    <nav className={`ffc-nav ${isMenuOpen ? 'mobile-open' : ''}`}>
      <button
        type="button"
        className={`ffc-nav-toggle ${isMenuOpen ? 'active' : ''}`}
        aria-expanded={isMenuOpen}
        aria-controls="ffc-nav-links"
        aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={handleMenuToggle}
      >
        <span />
        <span />
        <span />
      </button>

      <ul className="ffc-nav-links">
        <li className="ffc-nav-item ffc-nav-item-home">
          <Link
            className={`ffc-nav-link ${pathName === "/" ? "active" : "" }`}
            href="/"
            onClick={handleHomeClick}
          >
            HOME
          </Link>
          {/* <ul className="ffc-home-menu" aria-label="Home section links">
            {homeSectionLinks.map((item) => (
              <li key={item.href}>
                <Link 
                  onClick={e => {
                    e.preventDefault();
                    scrollToSection(item.element, '/');
                  }}
                  className="ffc-home-menu-link" 
                  href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul> */}
        </li>
        {/* <li className="ffc-nav-item">
          <Link
            className={`ffc-nav-link ${pathName === "/caddybook" ? "active" : "" }`}
            href="/caddybook"
            onClick={handleNavClose}
          >
            CADDY BOOK + SCORECARD
          </Link>
        </li> */}
        {isAuthenticated ? (
          <>
          <li className="ffc-nav-item">
          <Link
            className={`ffc-nav-link ${pathName === "/caddybook" ? "active" : "" }`}
            href="/caddybook"
            onClick={handleNavClose}
          >
            Caddy Book
          </Link>
        </li>
        <li className="ffc-nav-item">
          <a
            className={`ffc-nav-link`}
            target="_blank"
            rel="noopener noreferrer"
            href="https://app.asset-map.com/i/wNnE11jm"
            // onClick={handleNavClose}
          >
            Treasure Map
          </a>
        </li>
        </>
      
      ) : null}
        <li className="ffc-nav-item ffc-nav-item-orientation">
          <Link
            className={`ffc-nav-link ${pathName === "/orientation" ? "active" : "" }`}
            href="/orientation"
            onClick={handleNavClose}
          >
            THE PROGRAM
          </Link>
          <ul className="ffc-home-menu" aria-label="Guided Orientation section links">
            <li>
              <Link 
                onClick={e => {
                e.preventDefault();
                scrollToSection('guided-orientation', '/orientation');
                }} 
                className="ffc-home-menu-link"
                href="/orientation#guided-orientation">
                Guided Orientation
              </Link>
            </li>
            <li>
              <Link
                onClick={e => {
                  e.preventDefault();
                  scrollToSection('how-it-works', '/orientation');
                }}
                className="ffc-home-menu-link" 
                href="#how-it-works"
                >
                View The Agreement
              </Link>
            </li>
            <li>
              <Link 
                onClick={e => {
                  e.preventDefault();
                  scrollToSection('submit-oq', '/orientation');
                }}
                className="ffc-home-menu-link" 
                href="submit-oq">
                Submit Your OQ
              </Link>
            </li>
            <li>
              <Link 
                onClick={e => {
                  e.preventDefault();
                  scrollToSection('call-crew', '/orientation');
                }}
                className="ffc-home-menu-link" 
                href="call-crew">
                Call Your Flight Crew
              </Link>
            </li>
            {hasPaid ? (<li>
              <Link 
                className="ffc-home-menu-link" 
                href="/orientation/definitions">
                DogStar Definitions
              </Link>
            </li>) : null}
          </ul>
        </li>
        <li className="ffc-nav-item">
          <Link
            className={`ffc-nav-link ${pathName === "/thoughtgallery" ? "active" : "" }`}
            href="/thoughtgallery"
            onClick={handleNavClose}
          >
            THOUGHT GALLERY
          </Link>
        </li>
        <li className="ffc-nav-item">
          <Link
            className={`ffc-nav-link ${pathName === "/about" ? "active" : "" }`}
            href="/about"
            onClick={handleNavClose}
          >
            ABOUT
          </Link>
        </li>
        
      </ul>

      <div id="ffc-nav-links" className={`ffc-nav-mobile-panel ${isMenuOpen ? 'open' : ''}`}>
        <ul className="ffc-nav-mobile-links">
          <li className="ffc-nav-mobile-item">
            <Link
              className={`ffc-nav-link ${pathName === "/" ? "active" : "" }`}
              href="/"
              onClick={handleHomeClick}
            >
              HOME
            </Link>
            {/* <ul className="ffc-home-mobile-menu" aria-label="Home section links">
              {homeSectionLinks.map((item) => (
                <li key={item.href}>
                  <Link className="ffc-home-menu-link" href={item.href} onClick={handleNavClose}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul> */}
          </li>
          {/* <li className="ffc-nav-mobile-item">
            <Link
              className={`ffc-nav-link ${pathName === "/menuboard" ? "active" : "" }`}
              href="/menuboard"
              onClick={handleNavClose}
            >
              MENU BOARD
            </Link>
          </li>
          <li className="ffc-nav-mobile-item">
            <Link
              className={`ffc-nav-link ${pathName === "/scorecard" ? "active" : "" }`}
              href="/scorecard"
              onClick={handleNavClose}
            >
              SCORECARD
            </Link>
          </li> */}
          {isAuthenticated ? (
          <>
          <li className="ffc-nav-mobile-item">
            <Link
              className={`ffc-nav-link ${pathName === "/caddybook" ? "active" : "" }`}
              href="/caddybook"
              onClick={handleNavClose}
              >
              CADDY BOOK
            </Link>
          </li>
          <li className="ffc-nav-mobile-item">
            <a
              className="ffc-nav-link"
              target="_blank"
              rel="noopener noreferrer"
              href="https://app.asset-map.com/i/wNnE11jm"
              onClick={handleNavClose}
            >
              Treasure Map
            </a>
          </li>
          </>
          ) : null}
          
          <li className="ffc-nav-mobile-item">
            <Link
              className={`ffc-nav-link ${pathName === "/orientation" ? "active" : "" }`}
              href="/orientation"
              onClick={handleNavClose}
            >
              THE PROGRAM
            </Link>
            <ul className="ffc-home-mobile-menu" aria-label="Guided Orientation section links">
              <li>
                <Link className="ffc-home-menu-link" href="/orientation#guided-orientation" onClick={handleNavClose}>
                  GUIDED ORIENTATION
                </Link>
              </li>
              <li>
                <Link className="ffc-home-menu-link" href="/orientation#how-it-works" onClick={handleNavClose}>
                  How it Works
                </Link>
              </li>
              <li>
                <Link className="ffc-home-menu-link" href="/orientation#submit-oq" onClick={handleNavClose}>
                  Submit Your OQ
                </Link>
              </li>
              <li>
                <Link className="ffc-home-menu-link" href="/orientation#call-crew" onClick={handleNavClose}>
                  Call Your Flight Crew
                </Link>
              </li>
              {hasPaid ? (<li>
                <Link className="ffc-home-menu-link" href="/orientation/definitions" onClick={handleNavClose}>
                  DogStar Definitions
                </Link>
              </li>) : null}
            </ul>
          </li>
          <li className="ffc-nav-mobile-item">
            <Link
              className={`ffc-nav-link ${pathName === "/thoughtgallery" ? "active" : "" }`}
              href="/thoughtgallery"
              onClick={handleNavClose}
            >
              THOUGHT GALLERY
            </Link>
          </li>
          <li className="ffc-nav-mobile-item">
            <Link
              className={`ffc-nav-link ${pathName === "/about" ? "active" : "" }`}
              href="/about"
              onClick={handleNavClose}
            >
              ABOUT
            </Link>
          </li>
          {!authUser ? (
            <li className="ffc-nav-mobile-item">
              <Link
                className="ffc-nav-cta ffc-nav-cta-mobile"
                href="/login"
                onClick={handleNavClose}
              >
                LOG IN
              </Link>
            </li>
          ) : null}
          <li className="ffc-nav-mobile-item">
            <Link
              className="ffc-nav-cta ffc-nav-cta-mobile"
              href="/#pricing"
              onClick={handleNavClose}
            >
              GET ORIENTED
            </Link>
          </li>
        </ul>
      </div>

      <Link className="ffc-nav-brand" href="/" onClick={handleHomeClick}>
        FAR FLUNG CHANGE
      </Link>
      {authUser ? (
        <div className="ffc-nav-profile" ref={profileMenuRef}>
          <button
            type="button"
            className={`ffc-nav-profile-button ${isProfileMenuOpen ? 'active' : ''}`}
            aria-expanded={isProfileMenuOpen}
            aria-controls="ffc-profile-menu"
            aria-haspopup="menu"
            aria-label={isProfileMenuOpen ? 'Close profile menu' : 'Open profile menu'}
            onClick={handleProfileMenuToggle}
          >
            {profileImageUrl ? (
              <span
                className="ffc-nav-profile-image"
                style={{ backgroundImage: `url("${profileImageUrl}")` }}
                aria-hidden="true"
              />
            ) : (
              <FontAwesomeIcon icon={faCircleUser} />
            )}
          </button>
          <ul
            id="ffc-profile-menu"
            className={`ffc-nav-profile-menu ${isProfileMenuOpen ? 'open' : ''}`}
            role="menu"
            aria-label="Profile menu"
          >
            <li role="none">
              <Link
                className="ffc-nav-profile-link"
                href="/logged-in"
                role="menuitem"
                onClick={handleNavClose}
              >
                Dashboard
              </Link>
            </li>
            <li role="none">
              <Link
                className="ffc-nav-profile-link"
                href="/account/favorites"
                role="menuitem"
                onClick={handleNavClose}
              >
                View Definition Favorites
              </Link>
            </li>
            <li role="none">
              <button
                type="button"
                className="ffc-nav-profile-link ffc-nav-profile-action"
                role="menuitem"
                onClick={handleLogout}
              >
                Log Out
              </button>
            </li>
          </ul>
        </div>
      ) : (
        <Link
          className="ffc-nav-cta"
          href="/login"
        >
          LOG IN
        </Link>
      )}
    </nav>
  )
}
