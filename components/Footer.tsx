import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Whatsapp } from "./Icons";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-glow footer-glow--one" />
      <div className="footer-glow footer-glow--two" />
      <div className="container footer-grid">
        <div className="footer-brand">
          <Image src="/brand/robotronix-stacked-transparent.png" alt="Robotronix™ Future Ready Skills" width={300} height={231} />
          <p>Helping students move from technology consumers to confident creators through coding, robotics, AI, design and hands-on making.</p>
          <div className="footer-social" aria-label="Robotronix™ social media">
            <a href={site.instagramHref} target="_blank" rel="noreferrer" aria-label="Robotronix™ on Instagram"><Instagram size={19} /></a>
            <a href={site.facebookHref} target="_blank" rel="noreferrer" aria-label="Robotronix™ on Facebook"><Facebook size={19} /></a>
            <a href={site.linkedinHref} target="_blank" rel="noreferrer" aria-label="Robotronix™ on LinkedIn"><Linkedin size={19} /></a>
          </div>
        </div>
        <div>
          <h3>Explore</h3>
          <Link href="/programs">Programs</Link>
          <Link href="/products">Products</Link>
          <Link href="/maker-lab">Maker Lab</Link>
          <Link href="/schools">For Schools</Link>
          <Link href="/preschools">Preschools</Link>
          <Link href="/csr-partnerships">CSR Partnerships</Link>
          <Link href="/showcase">Student Showcase</Link>
        </div>
        <div>
          <h3>Robotronix™</h3>
          <Link href="/about">About Us</Link>
          <Link href="/team">Our Team</Link>
          <Link href="/resources">Resources</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/contact?source=footer&audience=Parent%20%2F%20Guardian&intent=Book%20a%20free%20demo&cta=Book%20a%20Demo#enquiry">Book a Demo</Link>
        </div>
        <div className="footer-contact">
          <h3>Talk to us</h3>
          <a className="allow-copy" href={`tel:${site.phoneHref}`}><Phone size={18} /> {site.phoneDisplay}</a>
          <a className="allow-copy" href={`mailto:${site.email}`}><Mail size={18} /> {site.email}</a>
          <a className="allow-copy" href={site.whatsappHref} target="_blank" rel="noreferrer"><Whatsapp size={18} /> WhatsApp us</a>
          <span className="allow-copy"><MapPin size={18} /> {site.address}</span>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 Robotronix™ Tech Lab. All rights reserved.</p>
        <div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/refund-policy">Refunds</Link></div>
      </div>
    </footer>
  );
}
