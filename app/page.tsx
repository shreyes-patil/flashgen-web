import Link from "next/link"
import Image from "next/image"
import { Shield, FileText } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="mx-auto max-w-4xl px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.png" alt="FlashGen" width={32} height={32} className="rounded-lg" />
            <span className="text-xl font-semibold text-foreground">FlashGen</span>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <main className="mx-auto max-w-4xl px-6 py-20">
        <div className="text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm text-muted-foreground">
            <Image src="/logo.png" alt="" width={16} height={16} className="rounded" />
            AI-Powered Flashcard Learning
          </div>
          <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Learn Smarter with FlashGen
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Create AI-generated flashcards from any topic. Enter a subject, choose your difficulty, and start learning
            instantly.
          </p>
        </div>

        {/* Legal Documents Cards */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          <Link
            href="/privacy"
            className="group rounded-xl border border-border bg-card p-8 transition-all hover:border-primary hover:shadow-lg"
          >
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-xl font-semibold text-card-foreground">Privacy Policy</h2>
            <p className="mt-2 text-muted-foreground">
              Learn how we collect, use, and protect your personal information.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
              Read Policy
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </span>
          </Link>

          <Link
            href="/terms"
            className="group rounded-xl border border-border bg-card p-8 transition-all hover:border-primary hover:shadow-lg"
          >
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
              <FileText className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-xl font-semibold text-card-foreground">Terms of Use</h2>
            <p className="mt-2 text-muted-foreground">Understand the terms and conditions for using FlashGen.</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
              Read Terms
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </span>
          </Link>
        </div>

        {/* Contact */}
        <div className="mt-16 text-center">
          <h3 className="text-lg font-medium text-foreground">Questions?</h3>
          <p className="mt-2 text-muted-foreground">
            Contact us at{" "}
            <a
              href="mailto:shreyas.patil0602@gmail.com"
              className="text-primary underline underline-offset-4 hover:text-primary/80"
            >
              shreyas.patil0602@gmail.com
            </a>
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="mx-auto max-w-4xl px-6 py-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <Image src="/logo.png" alt="FlashGen" width={24} height={24} className="rounded" />
              <span className="text-sm font-medium text-foreground">FlashGen</span>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <Link href="/privacy" className="hover:text-foreground">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-foreground">
                Terms
              </Link>
            </div>
            <p className="text-sm text-muted-foreground">© 2025 FlashGen. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
