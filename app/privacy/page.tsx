import type React from "react"
import { LegalLayout } from "@/components/legal-layout"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy - FlashGen",
  description: "FlashGen Privacy Policy - Learn how we collect, use, and protect your personal information.",
}

export default function PrivacyPolicy() {
  return (
    <LegalLayout title="Privacy Policy" effectiveDate="December 24, 2026">
      <p className="text-lg leading-relaxed text-muted-foreground">
        FlashGen ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we
        collect, use, and safeguard your information when you use our mobile application.
      </p>

      <Section title="1. Information We Collect">
        <p>We collect the following information:</p>
        <ul>
          <li>
            <strong>Account Information:</strong> When you sign in with Google, we collect your name and email address
            for authentication purposes.
          </li>
          <li>
            <strong>Flashcard Data:</strong> We store the flashcard sets you create, including topics, questions,
            answers, difficulty levels, and practice history.
          </li>
          <li>
            <strong>Usage Data:</strong> We collect information about how you use the app, such as when you last
            reviewed a flashcard set.
          </li>
        </ul>
      </Section>

      <Section title="2. How We Use Your Information">
        <p>We use your information to:</p>
        <ul>
          <li>Provide and maintain the FlashGen service</li>
          <li>Authenticate your account and keep it secure</li>
          <li>Generate flashcard content using AI (Anthropic's Claude)</li>
          <li>Save and sync your flashcard sets across sessions</li>
          <li>Improve our app and user experience</li>
        </ul>
      </Section>

      <Section title="3. Data Storage and Security">
        <ul>
          <li>Your data is stored securely using Supabase cloud infrastructure.</li>
          <li>All data is encrypted in transit using industry-standard SSL/TLS protocols.</li>
          <li>
            We implement appropriate security measures to protect against unauthorized access, alteration, or disclosure
            of your data.
          </li>
        </ul>
      </Section>

      <Section title="4. Third-Party Services">
        <p>We use the following third-party services:</p>
        <ul>
          <li>
            <strong>Google Sign-In:</strong> For authentication (subject to Google's Privacy Policy)
          </li>
          <li>
            <strong>Anthropic API (Claude):</strong> To generate flashcard content from your input topics (subject to Anthropic's
            Privacy Policy)
          </li>
          <li>
            <strong>Supabase:</strong> For secure cloud data storage (subject to Supabase's Privacy Policy)
          </li>
        </ul>
        <p>
          When you use FlashGen, your topic inputs are sent to Anthropic's API to generate flashcard content. Please review
          Anthropic's privacy policy to understand how they handle this data.
        </p>
      </Section>

      <Section title="5. Data Retention">
        <ul>
          <li>We retain your account information and flashcard data for as long as your account is active.</li>
          <li>You can delete individual flashcard sets at any time within the app.</li>
          <li>
            You can request complete account deletion by contacting us at{" "}
            <a href="mailto:shreyas.patil0602@gmail.com" className="text-primary hover:underline">
              shreyas.patil0602@gmail.com
            </a>
            .
          </li>
        </ul>
      </Section>

      <Section title="6. Your Rights">
        <p>You have the right to:</p>
        <ul>
          <li>Access the personal data we hold about you</li>
          <li>Request correction of inaccurate data</li>
          <li>Request deletion of your account and all associated data</li>
          <li>Withdraw consent for data processing</li>
        </ul>
      </Section>

      <Section title="7. Children's Privacy">
        <p>
          FlashGen is not intended for children under 13 years of age. We do not knowingly collect personal information
          from children under 13.
        </p>
      </Section>

      <Section title="8. Changes to This Privacy Policy">
        <p>
          We may update this Privacy Policy from time to time. We will notify you of any changes by updating the
          "Effective Date" at the top of this policy.
        </p>
      </Section>

      <Section title="9. Contact Us">
        <p>If you have questions about this Privacy Policy or your data, contact us at:</p>
        <p>
          <strong>Email:</strong>{" "}
          <a href="mailto:shreyas.patil0602@gmail.com" className="text-primary hover:underline">
            shreyas.patil0602@gmail.com
          </a>
        </p>
      </Section>

      <div className="mt-8 rounded-lg border border-border bg-secondary/50 p-6">
        <p className="text-muted-foreground">
          By using FlashGen, you agree to the collection and use of information in accordance with this Privacy Policy.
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
