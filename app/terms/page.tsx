import type React from "react"
import { LegalLayout } from "@/components/legal-layout"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of Use - FlashGen",
  description: "FlashGen Terms of Use - Understand the terms and conditions for using FlashGen.",
}

export default function TermsOfUse() {
  return (
    <LegalLayout title="Terms of Use" effectiveDate="December 24, 2026">
      <p className="text-lg leading-relaxed text-muted-foreground">
        Please read these Terms of Use ("Terms") carefully before using the FlashGen mobile application ("App").
      </p>

      <Section title="1. Acceptance of Terms">
        <p>
          By accessing or using FlashGen, you agree to be bound by these Terms. If you do not agree to these Terms, do
          not use the App.
        </p>
      </Section>

      <Section title="2. Description of Service">
        <p>
          FlashGen is an educational tool that uses artificial intelligence to generate flashcard sets based on topics
          you provide. The App allows you to save, organize, and practice with these flashcards.
        </p>
      </Section>

      <Section title="3. Account Registration">
        <ul>
          <li>To use FlashGen, you must create an account using Google Sign-In.</li>
          <li>You are responsible for maintaining the confidentiality of your account.</li>
          <li>You must provide accurate and complete information.</li>
          <li>You are responsible for all activities that occur under your account.</li>
        </ul>
      </Section>

      <Section title="4. User Content">
        <ul>
          <li>You retain ownership of the topics you input and the flashcard sets generated.</li>
          <li>
            By using the App, you grant us permission to process your input topics through AI services (Anthropic's Claude) to
            generate flashcards.
          </li>
          <li>You are responsible for ensuring your input topics do not violate any laws or third-party rights.</li>
        </ul>
      </Section>

      <Section title="5. Acceptable Use">
        <p>You agree NOT to:</p>
        <ul>
          <li>Use the App for any illegal purposes</li>
          <li>Attempt to gain unauthorized access to our systems</li>
          <li>Interfere with or disrupt the App's functionality</li>
          <li>Use the App to generate harmful, offensive, or inappropriate content</li>
          <li>Reverse engineer or attempt to extract the source code of the App</li>
        </ul>
      </Section>

      <Section title="6. AI-Generated Content">
        <ul>
          <li>Flashcard content is generated using artificial intelligence (Anthropic's Claude).</li>
          <li>We do not guarantee the accuracy, completeness, or reliability of AI-generated content.</li>
          <li>You are responsible for verifying the accuracy of flashcard content for your study purposes.</li>
          <li>AI-generated content should not be considered professional advice.</li>
        </ul>
      </Section>

      <Section title="7. Intellectual Property">
        <ul>
          <li>
            The App, including its design, features, and functionality, is owned by FlashGen and protected by copyright
            and other intellectual property laws.
          </li>
          <li>You may not copy, modify, distribute, or create derivative works of the App.</li>
        </ul>
      </Section>

      <Section title="8. Limitation of Liability">
        <ul>
          <li>FlashGen is provided "as is" without warranties of any kind.</li>
          <li>
            We are not liable for any damages arising from your use of the App, including but not limited to lost data,
            study outcomes, or reliance on AI-generated content.
          </li>
          <li>We do not guarantee uninterrupted or error-free service.</li>
        </ul>
      </Section>

      <Section title="9. Termination">
        <ul>
          <li>We reserve the right to suspend or terminate your account at any time for violation of these Terms.</li>
          <li>You may delete your account at any time by contacting us.</li>
          <li>Upon termination, your right to use the App will immediately cease.</li>
        </ul>
      </Section>

      <Section title="10. Changes to Terms">
        <p>
          We may modify these Terms at any time. Continued use of the App after changes constitutes acceptance of the
          modified Terms.
        </p>
      </Section>

      <Section title="11. Governing Law">
        <p>
          These Terms are governed by the laws of the United States and the State of Rhode Island, without regard to
          conflict of law provisions.
        </p>
      </Section>

      <Section title="12. Contact Information">
        <p>For questions about these Terms, contact us at:</p>
        <p>
          <strong>Email:</strong>{" "}
          <a href="mailto:shreyas.patil0602@gmail.com" className="text-primary hover:underline">
            shreyas.patil0602@gmail.com
          </a>
        </p>
      </Section>

      <div className="mt-8 rounded-lg border border-border bg-secondary/50 p-6">
        <p className="text-muted-foreground">
          By using FlashGen, you acknowledge that you have read, understood, and agree to be bound by these Terms of
          Use.
        </p>
      </div>
    </LegalLayout>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="mb-4 text-xl font-semibold text-foreground">{title}</h2>
      <div className="space-y-4 text-muted-foreground [&_ul]:ml-6 [&_ul]:list-disc [&_ul]:space-y-2 [&_li]:leading-relaxed [&_p]:leading-relaxed">
        {children}
      </div>
    </section>
  )
}
