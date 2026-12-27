import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import Lenis from "lenis";
import "./styles/Navbar.css";
import "./styles/MobileResponsive.css";
import { config } from "../config";

gsap.registerPlugin(ScrollTrigger);
export let lenis: Lenis | null = null;

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Initialize Lenis smooth scroll for desktop viewports
    lenis = new Lenis({
      duration: 1.7,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.7,
      touchMultiplier: 2,
      infinite: false,
    });

    // Start paused until initial loader finishes
    lenis.stop();

    // Handle smooth scroll animation frame
    let rafId: number;
    function raf(time: number) {
      lenis?.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Handle desktop navigation links
    const links = document.querySelectorAll(".header ul a");
    links.forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      element.addEventListener("click", (e) => {
        if (window.innerWidth > 1024) {
          e.preventDefault();
          const targetSection = element.getAttribute("data-href");
          if (targetSection && lenis) {
            const target = document.querySelector(targetSection) as HTMLElement;
            if (target) {
              lenis.scrollTo(target, {
                offset: 0,
                duration: 1.5,
              });
            }
          }
        }
      });
    });

    // Handle resize
    const onResize = () => {
      lenis?.resize();
      if (window.innerWidth > 900) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      lenis?.destroy();
    };
  }, []);

  const handleMobileNavClick = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    const target = document.querySelector(sectionId) as HTMLElement;
    if (target) {
      if (lenis && window.innerWidth > 1024) {
        lenis.scrollTo(target, { offset: 0, duration: 1.2 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          DM
        </a>
        <a
          href="mailto:dakshmistri369@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          dakshmistri369@gmail.com
        </a>

        {/* Desktop Links */}
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>

        {/* Mobile Menu Hamburger Button */}
        <button
          className="mobile-menu-toggle"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-nav-drawer ${isMobileMenuOpen ? "open" : ""}`}>
        <div className="mobile-nav-header">
          <span className="mobile-nav-logo">Daksh Mistri</span>
          <button
            className="mobile-nav-close"
            aria-label="Close menu"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <ul className="mobile-nav-links">
          <li>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                handleMobileNavClick("#about");
              }}
            >
              <span className="mobile-nav-num">01</span> About Me
            </a>
          </li>
          <li>
            <a
              href="#what-i-do"
              onClick={(e) => {
                e.preventDefault();
                handleMobileNavClick("#what-i-do");
              }}
            >
              <span className="mobile-nav-num">02</span> What I Do
            </a>
          </li>
          <li>
            <a
              href="#career"
              onClick={(e) => {
                e.preventDefault();
                handleMobileNavClick("#career");
              }}
            >
              <span className="mobile-nav-num">03</span> Experience & Honors
            </a>
          </li>
          <li>
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                handleMobileNavClick("#work");
              }}
            >
              <span className="mobile-nav-num">04</span> Featured Projects
            </a>
          </li>
          <li>
            <a
              href="#techstack"
              onClick={(e) => {
                e.preventDefault();
                handleMobileNavClick("#techstack");
              }}
            >
              <span className="mobile-nav-num">05</span> Tech Stack
            </a>
          </li>
          <li>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleMobileNavClick("#contact");
              }}
            >
              <span className="mobile-nav-num">06</span> Contact
            </a>
          </li>
          <li>
            <a
              href="/myworks"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mobile-nav-highlight"
            >
              <span className="mobile-nav-num">07</span> All Projects Page →
            </a>
          </li>
          <li>
            <a
              href={config.contact.resume}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mobile-nav-highlight"
            >
              <span className="mobile-nav-num">08</span> Resume (PDF) ↗
            </a>
          </li>
        </ul>

        <div className="mobile-nav-footer">
          <a
            href="mailto:dakshmistri369@gmail.com"
            className="mobile-nav-email"
          >
            ✉️ dakshmistri369@gmail.com
          </a>
          <div className="mobile-nav-socials">
            <a
              href="https://github.com/Dakshmistri369"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <span>•</span>
            <a
              href="https://linkedin.com/in/daksh-mistri"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <span>•</span>
            <span>+91 9510902912</span>
          </div>
        </div>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
