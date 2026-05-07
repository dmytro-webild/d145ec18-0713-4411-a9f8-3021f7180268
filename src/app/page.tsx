"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="largeSmall"
        background="aurora"
        cardStyle="gradient-radial"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Upsize Square Meters"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "gradient-bars",
      }}
      title="Precision Quantity Surveying Services"
      description="Professional cost estimation and construction consulting services to ensure your projects remain on track, budget, and quality."
      buttons={[
        {
          text: "Our Services",
          href: "#services",
        },
        {
          text: "Contact Us",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/collaboration-two-carpenters-building_329181-15619.jpg"
      imageAlt="Construction site oversight"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/industry-4-0-engineer-programs-automated-assembly-line-robot-arm-using-cad-software-tablet_482257-135813.jpg",
          alt: "Engineer with tablet",
        },
        {
          src: "http://img.b2bpic.net/free-photo/architect-desk-with-tablet-top-mock-up_23-2148269868.jpg",
          alt: "Architectural desk",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-surprised-man-holding-up-tablet_23-2148269250.jpg",
          alt: "Man holding tablet",
        },
        {
          src: "http://img.b2bpic.net/free-photo/man-working-mdf-boards-warehouse_23-2149384864.jpg",
          alt: "Warehouse worker",
        },
        {
          src: "http://img.b2bpic.net/free-photo/team-members-analyzing-architectural-plan_23-2148252130.jpg",
          alt: "Team planning",
        },
      ]}
      avatarText="Trusted by industry experts"
      marqueeItems={[
        {
          type: "text",
          text: "Cost Estimation",
        },
        {
          type: "text",
          text: "Bills of Quantities",
        },
        {
          type: "text",
          text: "Monthly Valuations",
        },
        {
          type: "text",
          text: "Re-measurement",
        },
        {
          type: "text",
          text: "Final Accounts",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "About Upsize Square Meters",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/portrait-man-architect-looking-blueprints-plan-building-model-table-design-construction-layout-architectural-project-engineer-planning-urban-development-with-maquette_482257-38862.jpg",
          alt: "About our team",
        },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      features={[
        {
          title: "Estimates",
          description: "Accurate cost estimates for all project stages.",
          imageSrc: "http://img.b2bpic.net/free-photo/directly-workplace-construction-worker_329181-3496.jpg",
        },
        {
          title: "Bills of Quantities",
          description: "Preparation of detailed BOQs for tender.",
          imageSrc: "http://img.b2bpic.net/free-photo/office-working-desktop-xa_1421-574.jpg",
        },
        {
          title: "Monthly Valuations",
          description: "Certification of work in progress.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-man-holding-project_23-2148751961.jpg",
        },
        {
          title: "Re-measurement",
          description: "Professional re-measurement for site disputes.",
          imageSrc: "http://img.b2bpic.net/free-photo/construction-plans-with-helmet-drawing-tools-blueprints_1232-4302.jpg",
        },
        {
          title: "Final Accounts",
          description: "Calculations of total project costs.",
          imageSrc: "http://img.b2bpic.net/free-photo/clipboard-with-repair-paint-tools-top-view_23-2148393126.jpg",
        },
        {
          title: "Cost Reporting",
          description: "Monthly cost reports for visibility.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-holding-chart_23-2149249769.jpg",
        },
      ]}
      title="Quantity Surveying Services"
      description="We offer comprehensive support through every stage of construction development."
    />
  </div>

  <div id="consulting" data-section="consulting">
      <FeatureCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        {
          title: "Training & Support",
          description: "Assistance with software implementation.",
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-call-center-operators-working-process_74855-4003.jpg",
        },
        {
          title: "Master File Creation",
          description: "Custom creation of master files.",
          imageSrc: "http://img.b2bpic.net/free-photo/programming-background-concept_23-2150170128.jpg",
        },
        {
          title: "Workflow Integration",
          description: "Bridge the gap between software and project needs.",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-laptop-screen-with-enterprise-resource-planning-showing-moving-charts-growing-turnover-busy-startup-office-selective-focus-portable-computer-with-business-mangement-software_482257-51766.jpg",
        },
      ]}
      title="Construction Software Consulting"
      description="Expert support for construction computer software (Candy) to ensure precision."
    />
  </div>

  <div id="statutory" data-section="statutory">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "1",
          title: "Registration Requirements",
          content: "We adhere to all local statutory body registration requirements.",
        },
        {
          id: "2",
          title: "Professional Indemnity",
          content: "Our practice maintains necessary professional indemnity insurance.",
        },
        {
          id: "3",
          title: "Code of Conduct",
          content: "We strictly follow the code of professional conduct mandated.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/closeup-document-entitled-dealer-sub-dealer-agreement-form-blue-clipboard_181624-41791.jpg"
      title="Statutory Body Information"
      description="Information regarding registration and compliance standards."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      title="Let's discuss your project"
      description="Call us at 082 452 1583 or email fo@um2.co.za to get started."
      imageSrc="http://img.b2bpic.net/free-photo/woman-using-laptop-meeting_53876-25080.jpg"
      mediaAnimation="slide-up"
      tag="Contact Us"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Navigation",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Services",
              href: "#services",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Upsize Square Meters"
      copyrightText="© 2024 Upsize Square Meters"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
