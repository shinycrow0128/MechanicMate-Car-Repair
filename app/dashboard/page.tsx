import { createClient } from "@/lib/supabase/server"
import type { Job } from "@/lib/types"
import { JobCard } from "@/components/job-card"
import { Clock, Loader2, CheckCircle2 } from "lucide-react"

export const dynamic = "force-dynamic"

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data: jobs, error } = await supabase.from("jobs").select("*").order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching jobs:", error)
    return <div className="p-6">Error loading jobs</div>
  }

  const waitingJobs = (jobs as Job[]).filter((job) => job.status === "waiting")
  const inProgressJobs = (jobs as Job[]).filter((job) => job.status === "in_progress")
  const completedJobs = (jobs as Job[]).filter((job) => job.status === "completed")

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Manage your work orders</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Waiting Column */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                <Clock className="h-4 w-4" />
              </div>
              <h2 className="text-lg font-semibold">Waiting</h2>
            </div>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-100 text-xs font-medium text-orange-600">
              {waitingJobs.length}
            </span>
          </div>
          <div className="space-y-3">
            {waitingJobs.length === 0 ? (
              <div className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
                No waiting jobs
              </div>
            ) : (
              waitingJobs.map((job) => <JobCard key={job.id} job={job} />)
            )}
          </div>
        </div>

        {/* In Progress Column */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                <Loader2 className="h-4 w-4" />
              </div>
              <h2 className="text-lg font-semibold">In Progress</h2>
            </div>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-xs font-medium text-blue-600">
              {inProgressJobs.length}
            </span>
          </div>
          <div className="space-y-3">
            {inProgressJobs.length === 0 ? (
              <div className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
                No jobs in progress
              </div>
            ) : (
              inProgressJobs.map((job) => <JobCard key={job.id} job={job} />)
            )}
          </div>
        </div>

        {/* Completed Column */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-green-600">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <h2 className="text-lg font-semibold">Completed</h2>
            </div>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-xs font-medium text-green-600">
              {completedJobs.length}
            </span>
          </div>
          <div className="space-y-3">
            {completedJobs.length === 0 ? (
              <div className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
                No completed jobs
              </div>
            ) : (
              completedJobs.map((job) => <JobCard key={job.id} job={job} />)
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
