import React from "react";
import { Cpu, Share2, FileText } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#080809]">
      {/* Left Panel - Differentiated background */}
      <div className="hidden lg:flex lg:w-1/2 flex-col bg-[#0d0d0f] border-r border-border-subtle p-16 xl:p-24 justify-between">
        <div className="space-y-12">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-accent-primary rounded-md flex items-center justify-center">
              <div className="w-4 h-4 bg-[#080809] rounded-[2px]" />
            </div>
            <span className="text-xl font-semibold tracking-tight text-text-primary">Ghost AI</span>
          </div>

          <div className="max-w-lg space-y-12">
            <div className="space-y-6">
              <h1 className="text-5xl font-bold text-text-primary tracking-tight leading-[1.1]">
                Design systems at the<br />speed of thought.
              </h1>
              <p className="text-lg text-text-muted leading-relaxed">
                Describe your architecture in plain English. Ghost AI maps it to a shared canvas your whole team can refine in real time.
              </p>
            </div>

            {/* Feature List */}
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-bg-surface text-accent-primary">
                  <Cpu className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary">AI Architecture Generation</h3>
                  <p className="text-sm text-text-muted">Describe your system, AI maps it to nodes and edges on a live canvas.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-bg-surface text-accent-primary">
                  <Share2 className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary">Real-time Collaboration</h3>
                  <p className="text-sm text-text-muted">Live cursors, presence indicators, and shared node editing across your team.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-bg-surface text-accent-primary">
                  <FileText className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary">Instant Spec Generation</h3>
                  <p className="text-sm text-text-muted">Export a complete Markdown technical spec directly from the canvas graph.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-sm text-text-faint">
          © 2026 Ghost AI. All rights reserved.
        </div>
      </div>

      {/* Right Panel - Clerk Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md flex justify-center">
          {children}
        </div>
      </div>
    </div>
  );
}
