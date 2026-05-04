"use client";

import * as React from "react";
import { EditorNavbar } from "@/components/editor/editor-navbar";
import { ProjectSidebar } from "@/components/editor/project-sidebar";

export default function EditorPage() {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-bg-base text-text-primary">
      <EditorNavbar 
        isSidebarOpen={isSidebarOpen} 
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
      />
      
      <ProjectSidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />

      <main className="pt-14 p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <section>
            <h1 className="text-4xl font-bold mb-4">Ghost AI Editor Chrome</h1>
            <p className="text-text-secondary text-lg">
              This is the protected editor area.
              Use the sidebar toggle in the top navbar to open the project sidebar.
              The UserButton in the top right allows you to manage your profile and logout.
            </p>
          </section>

          <section className="p-12 border-2 border-dashed border-border-subtle rounded-3xl flex flex-col items-center justify-center text-center">
            <h2 className="text-2xl font-semibold mb-2">Canvas Area</h2>
            <p className="text-text-muted">
              The collaborative canvas will be implemented here in future phases.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
