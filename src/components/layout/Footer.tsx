'use client';

import React from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { Separator } from '@/components/ui/separator';

interface FooterLink {
  label: string;
  href: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

export default function Footer() {
  const navigate = useSmartNavigation();

  const footerSections: FooterSection[] = [
    {
      title: 'Company',
      links: [
        { label: 'About', href: '#hero' },
        { label: 'Contact', href: '#contact' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms of Service', href: '/terms' },
      ],
    },
  ];

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
            {/* Brand Section */}
            <div className="md:col-span-2">
              <div className="mb-6">
                <button
                  onClick={scrollToTop}
                  className="text-2xl font-bold text-foreground hover:text-primary transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-sm"
                  aria-label="Go to top of page"
                >
                  <span data-editable="brandName">TechSite</span>
                </button>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
                <span data-editable="footerDescription">
                  Building the future with innovative technology solutions. Simple, powerful, and
                  designed for everyone.
                </span>
              </p>
            </div>

            {/* Footer Links */}
            {footerSections.map((section, sectionIndex) => (
              <div key={section.title} className="space-y-4">
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={link.href}>
                      <button
                        onClick={() => navigate(link.href)}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-sm"
                        data-editable-href={`footerSection${sectionIndex}Link${linkIndex}Href`}
                        data-href={link.href}
                      >
                        <span data-editable={`footerSection${sectionIndex}Link${linkIndex}Label`}>
                          {link.label}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Separator className="bg-border" />

        {/* Bottom Bar */}
        <div className="py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-sm text-muted-foreground">
              <span data-editable="copyrightText">© 2024 TechSite. All rights reserved.</span>
            </p>

            {/* Back to Top Button */}
            <button
              onClick={scrollToTop}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-sm inline-flex items-center space-x-1 group"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <svg
                className="w-4 h-4 transform group-hover:-translate-y-0.5 transition-transform duration-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 10l7-7m0 0l7 7m-7-7v18"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
