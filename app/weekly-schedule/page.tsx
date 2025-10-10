"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, MousePointer, Plus, Clock } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  getWeekDates,
  getMonthYearString,
  getWeekRangeString,
  getTimeSlots,
  formatDateForDB,
} from "@/lib/calendar-utils"
import { ScheduleJobModal } from "@/components/schedule-job-modal"
import { BlockTimeModal } from "@/components/block-time-modal"
import { createClient } from "@/lib/supabase/client"
import type { ScheduledJob, BlockedTime } from "@/lib/types"

type ToolMode = "select" | "add" | "block"

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

export default function WeeklySchedulePage() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [toolMode, setToolMode] = useState<ToolMode>("select")
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [showBlockModal, setShowBlockModal] = useState(false)
  const [selectedSlot, setSelectedSlot] = useState<{ day: number; time: string } | null>(null)
  const [scheduledJobs, setScheduledJobs] = useState<ScheduledJob[]>([])
  const [blockedTimes, setBlockedTimes] = useState<BlockedTime[]>([])

  const weekDates = getWeekDates(currentDate)
  const weekStartDate = formatDateForDB(weekDates[0])
  const timeSlots = getTimeSlots()

  useEffect(() => {
    loadCalendarData()
  }, [weekStartDate])

  const loadCalendarData = async () => {
    const supabase = createClient()

    const [jobsResult, blockedResult] = await Promise.all([
      supabase.from("scheduled_jobs").select("*").eq("week_start_date", weekStartDate),
      supabase.from("blocked_times").select("*").eq("week_start_date", weekStartDate),
    ])

    if (jobsResult.data) setScheduledJobs(jobsResult.data as ScheduledJob[])
    if (blockedResult.data) setBlockedTimes(blockedResult.data as BlockedTime[])
  }

  const handlePreviousWeek = () => {
    const newDate = new Date(currentDate)
    newDate.setDate(newDate.getDate() - 7)
    setCurrentDate(newDate)
  }

  const handleNextWeek = () => {
    const newDate = new Date(currentDate)
    newDate.setDate(newDate.getDate() + 7)
    setCurrentDate(newDate)
  }

  const handleCellClick = (dayIndex: number, time: string) => {
    if (toolMode === "select") return

    setSelectedSlot({ day: dayIndex, time })

    if (toolMode === "add") {
      setShowScheduleModal(true)
    } else if (toolMode === "block") {
      setShowBlockModal(true)
    }
  }

  const getEventsForSlot = (dayIndex: number, time: string) => {
    const jobs = scheduledJobs.filter((job) => job.day_of_week === dayIndex && job.start_time === time + ":00")

    const blocks = blockedTimes.filter((block) => block.day_of_week === dayIndex && block.start_time === time + ":00")

    return { jobs, blocks }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header Controls */}
      <div className="p-4 md:p-6 space-y-4 border-b bg-background">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Weekly Schedule</h1>
            <p className="text-muted-foreground">Manage appointments and availability</p>
          </div>

          {/* Month/Week Navigation */}
          <div className="flex items-center gap-3">
            <Button variant="outline" size="icon" onClick={handlePreviousWeek}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="text-center min-w-[200px]">
              <div className="font-semibold">{getMonthYearString(currentDate)}</div>
              <div className="text-sm text-muted-foreground">{getWeekRangeString(weekDates)}</div>
            </div>
            <Button variant="outline" size="icon" onClick={handleNextWeek}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Tools */}
        <div className="flex gap-2">
          <Button
            variant={toolMode === "select" ? "default" : "outline"}
            size="sm"
            onClick={() => setToolMode("select")}
            className={cn(toolMode === "select" && "bg-foreground text-background")}
          >
            <MousePointer className="h-4 w-4 mr-2" />
            Select
          </Button>
          <Button
            variant={toolMode === "add" ? "default" : "outline"}
            size="sm"
            onClick={() => setToolMode("add")}
            className={cn(toolMode === "add" && "bg-foreground text-background")}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Job
          </Button>
          <Button
            variant={toolMode === "block" ? "default" : "outline"}
            size="sm"
            onClick={() => setToolMode("block")}
            className={cn(toolMode === "block" && "bg-foreground text-background")}
          >
            <Clock className="h-4 w-4 mr-2" />
            Block Time
          </Button>
        </div>

        {toolMode !== "select" && (
          <p className="text-sm text-muted-foreground">
            Click a time slot to {toolMode === "add" ? "schedule a job" : "block time"}
          </p>
        )}
      </div>

      {/* Calendar Grid */}
      <div className="flex-1 overflow-auto">
        <div className="min-w-[800px]">
          {/* Day Headers */}
          <div className="grid grid-cols-8 border-b bg-muted/50 sticky top-0 z-10">
            <div className="p-3 text-sm font-medium border-r">Time</div>
            {weekDates.map((date, index) => (
              <div key={index} className="p-3 text-center border-r last:border-r-0">
                <div className="text-sm font-medium">{DAYS[index]}</div>
                <div className="text-xs text-muted-foreground">{date.getDate()}</div>
              </div>
            ))}
          </div>

          {/* Time Slots */}
          {timeSlots.map((time) => (
            <div key={time} className="grid grid-cols-8 border-b">
              <div className="p-3 text-sm text-muted-foreground border-r bg-muted/30">{time}</div>
              {weekDates.map((_, dayIndex) => {
                const { jobs, blocks } = getEventsForSlot(dayIndex, time)
                const hasEvents = jobs.length > 0 || blocks.length > 0

                return (
                  <div
                    key={dayIndex}
                    className={cn(
                      "p-2 border-r last:border-r-0 min-h-[80px] transition-colors",
                      toolMode !== "select" && "cursor-pointer hover:bg-accent/50",
                      hasEvents && "bg-muted/20",
                    )}
                    onClick={() => handleCellClick(dayIndex, time)}
                  >
                    <div className="space-y-1">
                      {blocks.map((block) => (
                        <div key={block.id} className="rounded bg-gray-400 p-2 text-xs text-white">
                          <div className="font-medium">{block.block_title}</div>
                        </div>
                      ))}
                      {jobs.map((job) => (
                        <div key={job.id} className="rounded bg-blue-500 p-2 text-xs text-white">
                          <div className="font-medium truncate">{job.job_title}</div>
                          <div className="truncate opacity-90">{job.customer_name}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Modals */}
      {selectedSlot && (
        <>
          <ScheduleJobModal
            open={showScheduleModal}
            onOpenChange={(open) => {
              setShowScheduleModal(open)
              if (!open) loadCalendarData()
            }}
            selectedDay={selectedSlot.day}
            selectedTime={selectedSlot.time}
            weekStartDate={weekStartDate}
          />
          <BlockTimeModal
            open={showBlockModal}
            onOpenChange={(open) => {
              setShowBlockModal(open)
              if (!open) loadCalendarData()
            }}
            selectedDay={selectedSlot.day}
            selectedTime={selectedSlot.time}
            weekStartDate={weekStartDate}
          />
        </>
      )}
    </div>
  )
}
