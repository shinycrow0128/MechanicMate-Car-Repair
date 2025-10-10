export function getWeekDates(weekStartDate: Date): Date[] {
  const dates: Date[] = []
  const start = new Date(weekStartDate)

  // Ensure we start on Sunday (0)
  const day = start.getDay()
  start.setDate(start.getDate() - day)

  for (let i = 0; i < 7; i++) {
    const date = new Date(start)
    date.setDate(start.getDate() + i)
    dates.push(date)
  }

  return dates
}

export function getMonthYearString(date: Date): string {
  return date.toLocaleDateString("en-US", { month: "long", year: "numeric" })
}

export function getWeekRangeString(dates: Date[]): string {
  const monday = dates[1] // Monday is index 1
  const saturday = dates[6] // Saturday is index 6

  return `${monday.toLocaleDateString("en-US", { month: "short", day: "numeric" })} - ${saturday.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`
}

export function formatTime(time: string): string {
  const [hours, minutes] = time.split(":")
  const hour = Number.parseInt(hours)
  const ampm = hour >= 12 ? "PM" : "AM"
  const displayHour = hour % 12 || 12
  return `${displayHour}:${minutes} ${ampm}`
}

export function getTimeSlots(): string[] {
  const slots: string[] = []
  for (let hour = 8; hour <= 17; hour++) {
    slots.push(`${hour.toString().padStart(2, "0")}:00`)
  }
  return slots
}

export function formatDateForDB(date: Date): string {
  return date.toISOString().split("T")[0]
}
