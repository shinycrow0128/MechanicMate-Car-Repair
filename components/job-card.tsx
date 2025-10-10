"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Car, Phone, FileText, Calendar, DollarSign } from "lucide-react"
import type { Job } from "@/lib/types"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

interface JobCardProps {
  job: Job
}

export function JobCard({ job }: JobCardProps) {
  const router = useRouter()
  const [isExpanded, setIsExpanded] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)

  const canMoveLeft = job.status !== "waiting"
  const canMoveRight = job.status !== "completed"

  const handleMoveLeft = async () => {
    if (!canMoveLeft || isUpdating) return
    setIsUpdating(true)

    try {
      const supabase = createClient()
      const newStatus = job.status === "completed" ? "in_progress" : "waiting"

      const { error } = await supabase
        .from("jobs")
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq("id", job.id)

      if (error) throw error
      router.refresh()
    } catch (error) {
      console.error("Error updating job:", error)
    } finally {
      setIsUpdating(false)
    }
  }

  const handleMoveRight = async () => {
    if (!canMoveRight || isUpdating) return
    setIsUpdating(true)

    try {
      const supabase = createClient()
      const newStatus = job.status === "waiting" ? "in_progress" : "completed"

      const { error } = await supabase
        .from("jobs")
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq("id", job.id)

      if (error) throw error
      router.refresh()
    } catch (error) {
      console.error("Error updating job:", error)
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <CardContent className="p-4">
        <div className="space-y-3">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="font-semibold text-base">{job.customer_name}</h3>
              {job.vehicle_year && job.vehicle_make && job.vehicle_model && (
                <div className="flex items-center gap-1.5 mt-1 text-sm text-muted-foreground">
                  <Car className="h-3.5 w-3.5" />
                  <span>
                    {job.vehicle_year} {job.vehicle_make} {job.vehicle_model}
                  </span>
                </div>
              )}
            </div>
            <span className="text-xs font-medium text-muted-foreground">#{job.job_number}</span>
          </div>

          {/* Service Description */}
          <p className="text-sm text-foreground">{job.service_description}</p>

          {/* Expanded Details */}
          {isExpanded && (
            <div className="space-y-2 pt-2 border-t">
              {job.phone_number && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-3.5 w-3.5" />
                  <span>{job.phone_number}</span>
                </div>
              )}
              {job.license_plate && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Car className="h-3.5 w-3.5" />
                  <span>Plate: {job.license_plate}</span>
                </div>
              )}
              {job.additional_notes && (
                <div className="flex items-start gap-2 text-sm text-muted-foreground">
                  <FileText className="h-3.5 w-3.5 mt-0.5" />
                  <span>{job.additional_notes}</span>
                </div>
              )}
              {job.created_at && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{new Date(job.created_at).toLocaleDateString()}</span>
                </div>
              )}
              {job.estimated_cost && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <DollarSign className="h-3.5 w-3.5" />
                  <span>Est. ${job.estimated_cost.toFixed(2)}</span>
                </div>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 bg-transparent"
              onClick={handleMoveLeft}
              disabled={!canMoveLeft || isUpdating}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex-1 bg-transparent"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? "Less" : "More"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex-1 bg-transparent"
              onClick={handleMoveRight}
              disabled={!canMoveRight || isUpdating}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
