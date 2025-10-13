"use client"

import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MobileNav } from "@/components/mobile-nav"
import { useState } from "react"
import { NewJobModal } from "@/components/new-job-modal"
import Image from "next/image"

export function AppHeader() {
  const [showNewJobModal, setShowNewJobModal] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-3">
            <MobileNav />
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg overflow-hidden">
                <Image src="/logo.png" alt="Mile Marker" width={36} height={36} priority />
              </div>
              <span className="text-lg font-semibold">Mile Marker</span>
            </div>
          </div>
          <Button onClick={() => setShowNewJobModal(true)} className="bg-orange-500 hover:bg-orange-600 text-white">
            <Plus className="h-4 w-4 mr-2" />
            New Job
          </Button>
        </div>
      </header>

      <NewJobModal open={showNewJobModal} onOpenChange={setShowNewJobModal} />
    </>
  )
}
