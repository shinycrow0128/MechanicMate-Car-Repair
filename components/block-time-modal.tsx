"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

interface BlockTimeModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  selectedDay: number
  selectedTime: string
  weekStartDate: string
}

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

export function BlockTimeModal({ open, onOpenChange, selectedDay, selectedTime, weekStartDate }: BlockTimeModalProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    blockTitle: "Blocked",
    duration: "60",
    reason: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const supabase = createClient()
      const { error } = await supabase.from("blocked_times").insert({
        block_title: formData.blockTitle,
        day_of_week: selectedDay,
        start_time: selectedTime,
        duration_minutes: Number.parseInt(formData.duration),
        week_start_date: weekStartDate,
        reason: formData.reason || null,
      })

      if (error) throw error

      setFormData({
        blockTitle: "Blocked",
        duration: "60",
        reason: "",
      })

      onOpenChange(false)
      router.refresh()
    } catch (error) {
      console.error("Error blocking time:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Block Time Slot</DialogTitle>
          <DialogDescription>Mark this time as unavailable</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="blockTitle">Block Title</Label>
            <Input
              id="blockTitle"
              value={formData.blockTitle}
              onChange={(e) => setFormData({ ...formData, blockTitle: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Day</Label>
              <Input value={DAYS[selectedDay]} disabled />
            </div>
            <div className="space-y-2">
              <Label>Start Time</Label>
              <Input value={selectedTime} disabled />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="duration">Duration</Label>
            <Select value={formData.duration} onValueChange={(value) => setFormData({ ...formData, duration: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30">30 minutes</SelectItem>
                <SelectItem value="60">1 hour</SelectItem>
                <SelectItem value="90">1.5 hours</SelectItem>
                <SelectItem value="120">2 hours</SelectItem>
                <SelectItem value="180">3 hours</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="reason">Reason (Optional)</Label>
            <Textarea
              id="reason"
              placeholder="Why is this time blocked?"
              value={formData.reason}
              onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
              rows={3}
            />
          </div>

          <div className="flex gap-3 justify-end">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isLoading}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading} className="bg-gray-700 hover:bg-gray-800">
              {isLoading ? "Blocking..." : "Block Time"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
