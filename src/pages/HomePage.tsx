import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import GalleryTiltCards from "@/components/sections/gallery/GalleryTiltCards";
import FeaturesStackingTilesMakro from "@/components/sections/features/FeaturesStackingTilesMakro";
import StatementDarkPanelBoard from "@/components/sections/statement/StatementDarkPanelBoard";
import PricingTrayPlans from "@/components/sections/pricing/PricingTrayPlans";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <LoaderChipFill
        label="Lio"
      />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
          tag="Email liobot56@gmail.com and we'll send you Lio free · Windows · Beta · Bring your own OpenAI key"
          smallLine="Email liobot56@gmail.com and we'll send you Lio free · Windows · Beta · Bring your own OpenAI key"
          title="Lio, your AI building assistant"
          description="Describe what you want to build. Lio designs 3D-printable parts and keeps your workshop organized."
          primaryButton={{
            text: "Email us to get Lio free",
            href: "mailto:liobot56@gmail.com?subject=Send%20me%20Lio"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/designer-using-3d-printer_23-2150942012.jpg"
          imageAlt="designer using a 3d printer"
          introDelay={1.2}
          kpis={[
            {
              label: "Print ready STLs",
              value: "100%",
              delta: "Auto",
              trend: [
                10,
                25,
                45,
                60,
                85,
                100
              ]
            },
            {
              label: "Setup time",
              value: "< 2 min",
              delta: "Fast"
            },
            {
              label: "Parts sorted",
              value: "Auto",
              trend: [
                2,
                5,
                8,
                12,
                18,
                24
              ]
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Core Features"
          title="Build smarter, not harder"
          description="Everything you need to turn ideas into physical reality."
          backgroundImageSrc="https://img.b2bpic.net/free-photo/secretary-with-papers_1098-15427.jpg"
          items={[
            {
              tag: "Formats",
              title: "3D-print ready files",
              description: "Export individual STL files and combined assembly models automatically.",
              tags: [
                "STL",
                "3MF",
                "OBJ",
                "STEP"
              ]
            },
            {
              title: "Split oversized parts",
              description: "Automatically splits large components to fit your printer bed.",
              value: "100%",
              valueLabel: "automated split"
            },
            {
              title: "Design in plain words",
              description: "Tell Lio what you need; it plans geometry and assembly steps.",
              imageSrc: "https://img.b2bpic.net/free-photo/ai-startup-office-senior-developer-building-application-green-screen-computer_482257-125874.jpg",
              imageAlt: "AI startup office senior developer building application on green screen computer"
            },
            {
              title: "Smart bill of materials",
              description: "Separates 3D printable components from store-bought hardware.",
              rows: [
                {
                  label: "Printable STL parts",
                  value: "Auto-built"
                },
                {
                  label: "Hardware & fasteners",
                  value: "Listed"
                },
                {
                  label: "Motors & electronics",
                  value: "Specified"
                }
              ]
            },
            {
              title: "Stay connected via phone",
              description: "Receive schedule alerts, notes, and reminders directly via Telegram.",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-office-desk-with-tablet-mockup_23-2148219252.jpg",
              imageAlt: "Top view of office desk with tablet mockup"
            },
            {
              title: "Privacy by design",
              description: "Runs completely locally on your Windows computer.",
              value: "100%",
              valueLabel: "local & private"
            }
          ]}
        />
      </div>

      <div id="gallery-tilt-cards" data-webild-section="GalleryTiltCards" data-webild-section-id="GalleryTiltCards-1" data-section="gallery-tilt-cards">
        <GalleryTiltCards
          tag="3D Projects"
          title="Turn prompts into physical creations"
          description="Explore custom 3D-printable parts generated automatically by Lio from simple text descriptions."
          linkLabel="View all features"
          ariaLabel="Lio sample 3D projects gallery"
          items={[
            {
              title: "Robotic Arm Assembly",
              tag: "Robotics",
              date: "Mar 2026",
              description: "Lio designed servo pockets, pivot holes, auto-split large arms, and exported combined 3MF files with hardware specs.",
              href: "#product",
              imageSrc: "https://img.b2bpic.net/free-photo/asian-female-engineer-specialist-with-measuring-machine-with-manipulator-armthreedimensional-coordinate-measurement-check-sizes-3d-check-sizes-parts-cmm-after-machining-process_609648-92.jpg",
              imageAlt: "Asian female engineer specialist with Measuring machine with a manipulator armThreedimensional coordinate measurement Check sizes 3D check of the sizes of parts CMM after machining process"
            },
            {
              title: "Modular Workshop Rack",
              tag: "Workshop",
              date: "Feb 2026",
              description: "Organized bin system split into print-ready STL parts alongside a shopping list for M3 screws and bearings.",
              href: "#product",
              imageSrc: "https://img.b2bpic.net/free-photo/3d-printing-process-close-up-3d-printer-action_23-2152014109.jpg",
              imageAlt: "3D printer nozzle printing object"
            },
            {
              title: "Solar Prototype Housing",
              tag: "Hardware",
              date: "Jan 2026",
              description: "Custom snap-fit enclosure designed with precise wall clearance and mounting standoffs for electronics.",
              href: "#product",
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-office-desk-mess_23-2150164863.jpg",
              imageAlt: "messy desk with computer and supplies"
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="FeaturesStackingTilesMakro" data-webild-section-id="FeaturesStackingTilesMakro-1" data-section="product" data-tone="card">
        <FeaturesStackingTilesMakro
          items={[
            {
              tag: "3D CAD Generation",
              icon: "Wand2",
              title: "Turn plain words into printable 3D models",
              description: "Describe what you want to build. Lio generates 3D-ready models with screw holes, servo pockets, and split parts for easy printing.",
              note: "Exports STL, 3MF, STEP and OBJ formats",
              imageSrc: "https://img.b2bpic.net/free-photo/white-d-printing-piece_93675-131715.jpg",
              imageAlt: "3D printer in operation"
            },
            {
              tag: "BOM & Hardware",
              icon: "PackageCheck",
              title: "Separate printed parts from bought hardware",
              description: "Lio categorizes custom 3D prints apart from off-the-shelf motors, bearings, and fasteners, complete with clear cost estimates.",
              note: "Auto-splits parts larger than your print bed",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-3d-printer_23-2151037126.jpg",
              imageAlt: "yellow object printing on 3d printer"
            },
            {
              tag: "Telegram Assistant",
              icon: "Smartphone",
              title: "Control projects directly from your phone",
              description: "Type or speak to Lio on your PC, then receive schedule updates, print reminders, and project notes directly via Telegram.",
              note: "Instant Telegram sync with simple commands",
              imageSrc: "https://img.b2bpic.net/free-photo/designer-using-3d-printer_23-2150941983.jpg",
              imageAlt: "3d printer head extruding plastic filament"
            },
            {
              tag: "Local Privacy",
              icon: "ShieldCheck",
              title: "Private local web app on your PC",
              description: "Lio runs locally on your Windows machine using your own OpenAI key. Your project files and notes stay safely on your computer.",
              note: "100% private local execution on Windows",
              imageSrc: "https://img.b2bpic.net/free-photo/designer-using-3d-printer_23-2150942009.jpg",
              imageAlt: "Designer using a 3d printer"
            }
          ]}
        />
      </div>

      <div id="statement-dark-panel-board-1" data-webild-section="StatementDarkPanelBoard" data-webild-section-id="StatementDarkPanelBoard-1" data-section="statement-dark-panel-board-1">
        <StatementDarkPanelBoard
          title="Ready to start your next 3D project?"
          primaryCta={{
            text: "Email us to get Lio free",
            href: "mailto:liobot56@gmail.com?subject=Send%20me%20Lio"
          }}
          secondaryCta={{
            text: "Contact Support",
            href: "mailto:liobot56@gmail.com?subject=Send%20me%20Lio"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/close-up-perforated-fabric_23-2149894556.jpg"
          imageAlt="close up of perforated fabric"
        />
      </div>

      <div id="pricing" data-webild-section="PricingTrayPlans" data-webild-section-id="PricingTrayPlans-1" data-section="pricing">
        <PricingTrayPlans
          tag="Email liobot56@gmail.com and we'll send you Lio free · Windows · Beta · Bring your own OpenAI key"
          title="Lio Beta"
          highlight="Access"
          description="Start designing 3D printable parts on your Windows PC with AI today."
          items={[
            {
              name: "Lio Beta",
              description: "Access the full desktop application for Windows.",
              price: "Free",
              period: "during beta period",
              note: "Bring OpenAI key",
              highlighted: true,
              features: [
                "Full Lio desktop app",
                "All design features",
                "Free updates during beta",
                "Cancel anytime"
              ],
              cta: {
                text: "Email us to get Lio free",
                href: "mailto:liobot56@gmail.com?subject=Send%20me%20Lio"
              }
            }
          ]}
          enterprise={{
            label: "Requirements",
            title: "Windows PC and OpenAI API key",
            description: "Lio runs locally on your computer for privacy. Billed directly by OpenAI for API usage.",
            cta: {
              text: "View setup guide",
              href: "#faq-tray-accordion-1"
            }
          }}
        />
      </div>

      <div id="faq-tray-accordion-1" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq-tray-accordion-1">
        <FaqTrayAccordion
          tag="FAQ"
          title="Got questions about"
          highlight="Lio assistant?"
          items={[
            {
              title: "Do I need coding skills?",
              description: "No coding skills are required. You speak or type in plain language, and Lio designs your parts, breaks down assembly steps, and manages your workshop tasks."
            },
            {
              title: "What hardware and software do I need?",
              description: "You need a Windows PC and your own OpenAI API key from platform.openai.com. Lio runs locally right on your computer."
            },
            {
              title: "Is my project data private?",
              description: "Yes. Lio operates locally on your machine, keeping your design ideas, schedule notes, and 3D files completely private to you."
            },
            {
              title: "Is Lio free during the beta?",
              description: "Yes, Lio Beta is free to use. You only pay OpenAI directly for any API usage incurred by your key."
            },
            {
              title: "Can I cancel or stop using it anytime?",
              description: "Yes. You can stop using Lio or remove your key whenever you want with no software subscriptions or lock-in."
            },
            {
              title: "Where do I report bugs or ask questions?",
              description: "If you encounter any issues or have feedback, send an email directly to liobot56@gmail.com."
            }
          ]}
          help={{
            label: "Direct Support",
            title: "Still have questions?",
            description: "Lauren Morales from our team is ready to help you get started.",
            cta: {
              text: "Email Support",
              href: "mailto:liobot56@gmail.com?subject=Send%20me%20Lio"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-office-worker-woman-sitting-office-desk-using-laptop-computer-looking-camera-smiling-cheerfully-working-bright-office_141793-21260.jpg",
            imageAlt: "Portrait of young office worker woman sitting at office desk using laptop computer looking at camera smiling cheerfully working in bright office"
          }}
        />
      </div>
    </>
  );
}
