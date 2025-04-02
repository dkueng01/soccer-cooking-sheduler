"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronLeft, Calendar, Users } from "lucide-react"

// Mock data for cooking assignments
const mockTeamData: any = {
  TEAM1: {
    name: "FC Red Dragons",
    assignments: [
      {
        id: 1,
        date: "2025-04-05",
        time: "19:30",
        cooks: ["Michael Johnson", "Sarah Williams"],
      },
      {
        id: 2,
        date: "2025-04-12",
        time: "19:30",
        cooks: ["David Brown", "Emma Davis"],
      },
      {
        id: 3,
        date: "2025-04-19",
        time: "19:30",
        cooks: ["James Wilson", "Olivia Taylor"],
      },
      {
        id: 4,
        date: "2025-04-26",
        time: "19:30",
        cooks: ["Robert Martinez", "Sophia Anderson"],
      },
    ],
  },
  TEAM2: {
    name: "United Strikers",
    assignments: [
      {
        id: 1,
        date: "2025-04-04",
        time: "18:00",
        cooks: ["Daniel Thomas", "Isabella Garcia"],
      },
      {
        id: 2,
        date: "2025-04-11",
        time: "18:00",
        cooks: ["Matthew Rodriguez", "Ava Martinez"],
      },
      {
        id: 3,
        date: "2025-04-18",
        time: "18:00",
        cooks: ["Andrew Wilson", "Mia Johnson"],
      },
    ],
  },
  TEAM3: {
    name: "Phoenix FC",
    assignments: [
      {
        id: 1,
        date: "2025-04-07",
        time: "20:00",
        cooks: ["Joseph Brown", "Charlotte Smith"],
      },
      {
        id: 2,
        date: "2025-04-14",
        time: "20:00",
        cooks: ["Christopher Davis", "Amelia Wilson"],
      },
      {
        id: 3,
        date: "2025-04-21",
        time: "20:00",
        cooks: ["Thomas Johnson", "Harper Garcia"],
      },
    ],
  },
}

// Update the TeamSchedulePage component to handle past events differently

// First, add a function to check if a date is in the past
const isDateInPast = (dateString: string) => {
  const eventDate = new Date(dateString)
  eventDate.setHours(23, 59, 59, 999) // End of the day
  const today = new Date()
  return eventDate < today
}

export default function TeamSchedulePage() {
  const params = useParams()
  const teamCode = params?.teamCode as string
  const [teamData, setTeamData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API call to fetch team data
    setTimeout(() => {
      if (teamCode && mockTeamData[teamCode]) {
        setTeamData(mockTeamData[teamCode])
      }
      setLoading(false)
    }, 500)
  }, [teamCode])

  // Format date to be more readable
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { weekday: "long", year: "numeric", month: "long", day: "numeric" }
    return new Date(dateString).toLocaleDateString("en-US", options)
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black">
        <div className="text-red-500 text-xl">Loading...</div>
      </div>
    )
  }

  if (!teamData) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-black p-4">
        <div className="text-red-500 text-xl mb-4">Team not found</div>
        <Link href="/">
          <Button className="bg-red-600 hover:bg-red-700">
            <ChevronLeft className="mr-2 h-4 w-4" /> Back to Home
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <Link href="/">
            <Button variant="outline" className="border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-white">
              <ChevronLeft className="mr-2 h-4 w-4" /> Back
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-red-500">{teamData.name}</h1>
          <div className="w-[70px]"></div> {/* Spacer for alignment */}
        </div>

        <h2 className="text-xl mb-4 text-zinc-300">Cooking Assignments</h2>

        <div className="space-y-4">
          {teamData.assignments.map((assignment: any) => {
            const isPast = isDateInPast(assignment.date)

            return (
              <Card
                key={assignment.id}
                className={`bg-zinc-900 border-zinc-800 transition-all ${isPast ? "opacity-70 scale-95" : ""}`}
              >
                <CardHeader className="pb-2">
                  <CardTitle className="flex justify-between items-center">
                    <div className={`flex items-center ${isPast ? "text-zinc-500" : "text-red-500"}`}>
                      <Calendar className="mr-2 h-5 w-5" />
                      {formatDate(assignment.date)}
                      {isPast && (
                        <span className="ml-2 text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-full">Past</span>
                      )}
                    </div>
                    <div className="text-zinc-400 text-sm">{assignment.time}</div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-start">
                    <Users className={`mr-2 h-5 w-5 ${isPast ? "text-zinc-600" : "text-zinc-500"} mt-0.5`} />
                    <div>
                      <div className={`text-sm ${isPast ? "text-zinc-500" : "text-zinc-400"} mb-1`}>
                        Assigned Cooks:
                      </div>
                      <ul className="space-y-1">
                        {assignment.cooks.map((cook: string, index: number) => (
                          <li key={index} className={isPast ? "text-zinc-400" : "text-white"}>
                            {cook}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}

