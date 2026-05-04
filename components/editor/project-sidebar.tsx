"use client";

import * as React from "react";
import { X, Plus, Folder, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

interface ProjectSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectSidebar({ isOpen, onClose }: ProjectSidebarProps) {
  return (
    <>
      {/* Backdrop for mobile or just to satisfy "floating above" feel, 
          but requirements say "not push page content" and "slides in from left".
          We use a fixed position with transition. */}
      <aside
        id="project-sidebar"
        aria-hidden={!isOpen}
        {...(!isOpen ? { inert: true } : {})}
        className={cn(
          "fixed top-0 left-0 bottom-0 w-80 bg-bg-elevated border-r border-border-subtle z-[60] transform transition-transform duration-300 ease-in-out flex flex-col shadow-2xl",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Header */}
        <div className="h-14 flex items-center justify-between px-4 border-b border-border-subtle shrink-0">
          <h2 className="text-lg font-semibold text-text-primary">Projects</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-text-muted hover:text-text-primary"
          >
            <X className="h-5 w-5" />
            <span className="sr-only">Close Sidebar</span>
          </Button>
        </div>

        {/* Tabs Area */}
        <div className="flex-1 overflow-hidden flex flex-col p-4">
          <Tabs defaultValue="my-projects" className="w-full h-full flex flex-col">
            <TabsList className="w-full mb-4">
              <TabsTrigger value="my-projects" className="flex-1">My Projects</TabsTrigger>
              <TabsTrigger value="shared" className="flex-1">Shared</TabsTrigger>
            </TabsList>
            
            <TabsContent value="my-projects" className="flex-1 flex flex-col items-center justify-center text-text-muted">
              <Folder className="h-8 w-8 mb-2 opacity-20" />
              <p>No projects found</p>
            </TabsContent>
            
            <TabsContent value="shared" className="flex-1 flex flex-col items-center justify-center text-text-muted">
              <Users className="h-8 w-8 mb-2 opacity-20" />
              <p>No shared projects</p>
            </TabsContent>
          </Tabs>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border-subtle shrink-0">
          <Button className="w-full bg-accent-primary hover:bg-accent-primary/90 text-bg-base font-medium rounded-xl">
            <Plus className="h-4 w-4 mr-2" />
            New Project
          </Button>
        </div>
      </aside>

      {/* Optional: Overlay when sidebar is open to allow closing by clicking outside */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-[55]" 
          onClick={onClose}
        />
      )}
    </>
  );
}
