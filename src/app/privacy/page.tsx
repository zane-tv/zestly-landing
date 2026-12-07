import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PrivacyContent } from "@/components/PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for Zestly, a local-first browser extension by Zane Dev.",
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar isPrivacyPage />
      <PrivacyContent />
      <Footer />
    </>
  );
}
