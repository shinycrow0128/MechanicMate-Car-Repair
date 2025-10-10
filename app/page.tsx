import { createClient } from "@/lib/supabase/server"
import type { Job } from "@/lib/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, Loader2, CheckCircle2, TrendingUp, Calendar, DollarSign } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export const dynamic = "force-dynamic"

export default async function HomePage() {
  const supabase = await createClient()

  const { data: jobs } = await supabase.from("jobs").select("*").order("created_at", { ascending: false })

  const allJobs = (jobs as Job[]) || []
  const waitingJobs = allJobs.filter((job) => job.status === "waiting")
  const inProgressJobs = allJobs.filter((job) => job.status === "in_progress")
  const completedJobs = allJobs.filter((job) => job.status === "completed")

  // Calculate total revenue from completed jobs
  const totalRevenue = completedJobs.reduce((sum, job) => sum + (job.estimated_cost || 0), 0)

  // Get recent jobs (last 5)
  const recentJobs = allJobs.slice(0, 5)

  // Get today's date for upcoming appointments
  const today = new Date()
  const todayStr = today.toISOString().split("T")[0]

  const { data: todayScheduled } = await supabase
    .from("scheduled_jobs")
    .select("*")
    .eq("week_start_date", todayStr)
    .limit(5)

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Welcome to AutoOps Lite</h1>
        <p className="text-muted-foreground">Here's an overview of your auto shop</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Waiting</CardTitle>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100">
              <Clock className="h-4 w-4 text-orange-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{waitingJobs.length}</div>
            <p className="text-xs text-muted-foreground">Jobs in queue</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
              <Loader2 className="h-4 w-4 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inProgressJobs.length}</div>
            <p className="text-xs text-muted-foreground">Active jobs</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedJobs.length}</div>
            <p className="text-xs text-muted-foreground">Finished jobs</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100">
              <DollarSign className="h-4 w-4 text-emerald-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">From completed jobs</p>
          </CardContent>
        </Card>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Jobs */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Jobs</CardTitle>
              <Link href="/dashboard">
                <Button variant="ghost" size="sm">
                  View All
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {recentJobs.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">No jobs yet</div>
            ) : (
              <div className="space-y-4">
                {recentJobs.map((job) => (
                  <div key={job.id} className="flex items-start justify-between border-b pb-3 last:border-0">
                    <div className="space-y-1">
                      <p className="font-medium">{job.customer_name}</p>
                      <p className="text-sm text-muted-foreground">{job.service_description}</p>
                      {job.vehicle_year && job.vehicle_make && (
                        <p className="text-xs text-muted-foreground">
                          {job.vehicle_year} {job.vehicle_make} {job.vehicle_model}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          job.status === "waiting"
                            ? "bg-orange-100 text-orange-700"
                            : job.status === "in_progress"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-green-100 text-green-700"
                        }`}
                      >
                        {job.status === "waiting"
                          ? "Waiting"
                          : job.status === "in_progress"
                            ? "In Progress"
                            : "Completed"}
                      </span>
                      {job.estimated_cost && (
                        <span className="text-xs text-muted-foreground">${job.estimated_cost.toFixed(2)}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/dashboard">
              <Button className="w-full justify-start bg-transparent" variant="outline">
                <Loader2 className="h-4 w-4 mr-2" />
                View Dashboard
              </Button>
            </Link>
            <Link href="/weekly-schedule">
              <Button className="w-full justify-start bg-transparent" variant="outline">
                <Calendar className="h-4 w-4 mr-2" />
                Weekly Schedule
              </Button>
            </Link>
            <Link href="/customers">
              <Button className="w-full justify-start bg-transparent" variant="outline">
                <TrendingUp className="h-4 w-4 mr-2" />
                Manage Customers
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* System Overview */}
      <Card>
        <CardHeader>
          <CardTitle>System Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Clock className="h-4 w-4 text-orange-600" />
                Waiting Jobs
              </div>
              <div className="space-y-1">
                {waitingJobs.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No waiting jobs</p>
                ) : (
                  waitingJobs.slice(0, 3).map((job) => (
                    <div key={job.id} className="text-sm">
                      <span className="font-medium">#{job.job_number}</span> - {job.customer_name}
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Loader2 className="h-4 w-4 text-blue-600" />
                In Progress
              </div>
              <div className="space-y-1">
                {inProgressJobs.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No active jobs</p>
                ) : (
                  inProgressJobs.slice(0, 3).map((job) => (
                    <div key={job.id} className="text-sm">
                      <span className="font-medium">#{job.job_number}</span> - {job.customer_name}
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                Recently Completed
              </div>
              <div className="space-y-1">
                {completedJobs.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No completed jobs</p>
                ) : (
                  completedJobs.slice(0, 3).map((job) => (
                    <div key={job.id} className="text-sm">
                      <span className="font-medium">#{job.job_number}</span> - {job.customer_name}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
