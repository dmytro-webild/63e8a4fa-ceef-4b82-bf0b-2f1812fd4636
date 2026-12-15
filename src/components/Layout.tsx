import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="tray" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="Lio"
          navItems={[
            {
              name: "Features & Setup",
              href: "/features-setup"
            },
            {
              name: "Features",
              href: "/#services"
            },
            {
              name: "Workflow",
              href: "/#product"
            },
            {
              name: "Showcase",
              href: "/#gallery-tilt-cards"
            },
            {
              name: "Pricing",
              href: "/#pricing"
            },
            {
              name: "FAQ",
              href: "/#faq-tray-accordion-1"
            }
          ]}
          cta={{
            text: "Email us to get Lio free",
            href: "mailto:liobot56@gmail.com?subject=Send%20me%20Lio"
          }}
          introDelay={1.2}
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="tray" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTrayWordmark
          brand="Lio"
          wordmark="Lio."
          columns={[
            {
              title: "Product",
              links: [
                {
                  text: "Email us to get Lio free",
                  href: "mailto:liobot56@gmail.com?subject=Send%20me%20Lio"
                },
                {
                  text: "Features",
                  href: "/#services"
                },
                {
                  text: "How It Works",
                  href: "/#product"
                },
                {
                  text: "Free Trial",
                  href: "/#pricing"
                }
              ]
            },
            {
              title: "Setup",
              links: [
                {
                  text: "Features & Setup Guide",
                  href: "/features-setup"
                },
                {
                  text: "Getting Started",
                  href: "/#home"
                },
                {
                  text: "OpenAI Key Setup",
                  href: "/#faq-tray-accordion-1"
                },
                {
                  text: "FAQ",
                  href: "/#faq-tray-accordion-1"
                }
              ]
            },
            {
              title: "Workflow",
              links: [
                {
                  text: "3D Exporting",
                  href: "/#services"
                },
                {
                  text: "Telegram Bot",
                  href: "/#services"
                },
                {
                  text: "Maker Gallery",
                  href: "/#gallery-tilt-cards"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "liobot56@gmail.com",
                  href: "mailto:liobot56@gmail.com?subject=Send%20me%20Lio"
                },
                {
                  text: "Support Desk",
                  href: "#statement-dark-panel-board-1"
                },
                {
                  text: "Privacy Policy",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 Lio AI Assistant. All rights reserved."
          topText="Back to top"
        />
      </footer>
    </div>
  );
}
