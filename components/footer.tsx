"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./brand-icons";
import { Pixels } from "./pixel-art";
import { MotionToggle } from "./history-particle-field";

const email = "Kylejvasulka@gmail.com";
const links = [
  { label: "GitHub", href: "https://github.com/KyleVasulka", icon: GitHubIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kyle-vasulka/", icon: LinkedInIcon },
  { label: "Email", href: `mailto:${email}`, icon: Mail },
];

export function SocialLinks({ labels = false }: { labels?: boolean }) {
  return (
    <div className="social-links">
      {links.map(({ href, label, icon: Icon }) => (
        <a href={href} key={label} aria-label={label} title={label}>
          <Icon aria-hidden="true" />
          {labels && label}
        </a>
      ))}
    </div>
  );
}

function CopyEmail() {
  const [message, setMessage] = useState("");
  const timer = useRef<number>(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Copied!");
    } catch {
      setMessage("Select the email to copy");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMessage(""), 2300);
  }

  return (
    <button
      className="copy icon-button"
      type="button"
      onClick={copy}
      aria-label="Copy email address"
      title="Copy email address"
    >
      {message === "Copied!" ? <Check /> : <Copy />}
      <span role="status">{message}</span>
    </button>
  );
}

export function Footer() {
  return (
    <footer id="contact" data-nav="Contact">
      <div className="wrap">
        <div className="contact-content">
          <Pixels shape="heart" className="heart" />
          <h2>Let’s get in touch.</h2>
          <div className="address">
            <a href={`mailto:${email}`}>
              {email} <ArrowUpRight aria-hidden="true" />
            </a>
            <CopyEmail />
          </div>
        </div>
        <div className="footer-line">
          <span>© {new Date().getFullYear()} Kyle Vasulka</span>
          <SocialLinks labels />
          <div className="footer-tools">
            <MotionToggle />
            <a className="to-top" href="#top">
              Back to top <ArrowUp size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
