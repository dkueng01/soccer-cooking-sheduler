"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChevronLeft, Calendar, Users, Plus, Trash2, Save } from "lucide-react"

// Mock data for teams
const mockTeamData: any = {
  TEAM1: {
    name: "FC Red Dragons",
    members: [
      "Michael Johnson",
      "Sarah Williams",
      "David Brown",
      "Emma Davis",
      "James Wilson",
      "Olivia Taylor",
      "Robert Martinez",
      "Sophia Anderson",
    ],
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
    members: ["Daniel Thomas", "Isabella Garcia", "Matthew Rodriguez", "Ava Martinez", "Andrew Wilson", "Mia Johnson"],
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
    members: [
      "Joseph Brown",
      "Charlotte Smith",
      "Christopher Davis",
      "Amelia Wilson",
      "Thomas Johnson",
      "Harper Garcia",
    ],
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

// Update the admin dashboard to also show past events differently

// First, add the isDateInPast function
const isDateInPast = (dateString: string) => {
  const eventDate = new Date(dateString)
  eventDate.setHours(23, 59, 59, 999) // End of the day
  const today = new Date()
  return eventDate < today
}

export default function AdminDashboardPage() {
  const params = useParams()
  const router = useRouter()
  const teamCode = params?.teamCode as string

  const [teamData, setTeamData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("assignments")

  // State for team members management
  const [members, setMembers] = useState<string[]>([])
  const [newMember, setNewMember] = useState("")

  // State for assignments management
  const [assignments, setAssignments] = useState<any[]>([])
  const [newAssignment, setNewAssignment] = useState({
    date: "",
    time: "",
    cooks: ["", ""],
  })

  useEffect(() => {
    // Simulate API call to fetch team data
    setTimeout(() => {
      if (teamCode && mockTeamData[teamCode]) {
        const data = mockTeamData[teamCode]
        setTeamData(data)
        setMembers([...data.members])
        setAssignments([...data.assignments])
      } else {
        router.push("/admin")
      }
      setLoading(false)
    }, 500)
  }, [teamCode, router])

  // Format date to be more readable
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { weekday: "long", year: "numeric", month: "long", day: "numeric" }
    return new Date(dateString).toLocaleDateString("en-US", options)
  }

  // Handle adding a new team member
  const handleAddMember = () => {
    if (newMember.trim() && !members.includes(newMember.trim())) {
      setMembers([...members, newMember.trim()])
      setNewMember("")
    }
  }

  // Handle removing a team member
  const handleRemoveMember = (index: number) => {
    const updatedMembers = [...members]
    updatedMembers.splice(index, 1)
    setMembers(updatedMembers)
  }

  // Handle adding a new assignment
  const handleAddAssignment = () => {
    if (newAssignment.date && newAssignment.time && newAssignment.cooks[0] && newAssignment.cooks[1]) {
      const newId = assignments.length > 0 ? Math.max(...assignments.map((a) => a.id)) + 1 : 1

      setAssignments([
        ...assignments,
        {
          id: newId,
          date: newAssignment.date,
          time: newAssignment.time,
          cooks: [newAssignment.cooks[0], newAssignment.cooks[1]],
        },
      ])

      setNewAssignment({
        date: "",
        time: "",
        cooks: ["", ""],
      })
    }
  }

  // Handle removing an assignment
  const handleRemoveAssignment = (id: number) => {
    setAssignments(assignments.filter((assignment) => assignment.id !== id))
  }

  // Handle updating cook selection
  const handleCookChange = (index: number, value: string) => {
    const updatedCooks = [...newAssignment.cooks]
    updatedCooks[index] = value
    setNewAssignment({
      ...newAssignment,
      cooks: updatedCooks,
    })
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black">
        <div className="text-red-500 text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <Link href="/admin">
            <Button variant="outline" className="border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-white">
              <ChevronLeft className="mr-2 h-4 w-4" /> Back to Admin
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-red-500">{teamData?.name} Admin</h1>
          <div></div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-zinc-800">
            <TabsTrigger value="assignments" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">
              Cooking Assignments
            </TabsTrigger>
            <TabsTrigger value="members" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">
              Team Members
            </TabsTrigger>
          </TabsList>

          <TabsContent value="assignments" className="mt-4 space-y-4">
            <Card className="bg-zinc-900 border-zinc-800">
              <CardHeader>
                <CardTitle className="text-red-500">Add New Assignment</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col space-y-4">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                      <label className="text-sm text-zinc-400 mb-1 block">Date</label>
                      <Input
                        type="date"
                        value={newAssignment.date}
                        onChange={(e) => setNewAssignment({ ...newAssignment, date: e.target.value })}
                        className="bg-zinc-800 border-zinc-700 text-white"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="text-sm text-zinc-400 mb-1 block">Time</label>
                      <Input
                        type="time"
                        value={newAssignment.time}
                        onChange={(e) => setNewAssignment({ ...newAssignment, time: e.target.value })}
                        className="bg-zinc-800 border-zinc-700 text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-zinc-400 mb-1 block">Assigned Cooks (Select 2)</label>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <select
                        value={newAssignment.cooks[0]}
                        onChange={(e) => handleCookChange(0, e.target.value)}
                        className="flex-1 bg-zinc-800 border border-zinc-700 rounded-md p-2 text-white"
                      >
                        <option value="">Select Cook 1</option>
                        {members.map((member, index) => (
                          <option key={index} value={member}>
                            {member}
                          </option>
                        ))}
                      </select>

                      <select
                        value={newAssignment.cooks[1]}
                        onChange={(e) => handleCookChange(1, e.target.value)}
                        className="flex-1 bg-zinc-800 border border-zinc-700 rounded-md p-2 text-white"
                      >
                        <option value="">Select Cook 2</option>
                        {members.map((member, index) => (
                          <option key={index} value={member}>
                            {member}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <Button
                    onClick={handleAddAssignment}
                    className="bg-red-600 hover:bg-red-700 w-full sm:w-auto sm:self-end"
                  >
                    <Plus className="mr-2 h-4 w-4" /> Add Assignment
                  </Button>
                </div>
              </CardContent>
            </Card>

            <h2 className="text-xl mt-6 mb-2 text-zinc-300">Current Assignments</h2>

            <div className="space-y-4">
              {assignments.length === 0 ? (
                <p className="text-zinc-500 text-center py-4">No assignments yet. Add your first one above.</p>
              ) : (
                assignments.map((assignment) => {
                  const isPast = isDateInPast(assignment.date)

                  return (
                    <Card key={assignment.id} className={`bg-zinc-900 border-zinc-800 ${isPast ? "opacity-75" : ""}`}>
                      <CardHeader className="pb-2">
                        <CardTitle className="flex justify-between items-center">
                          <div className={`flex items-center ${isPast ? "text-zinc-500" : "text-red-500"}`}>
                            <Calendar className="mr-2 h-5 w-5" />
                            {assignment.date ? formatDate(assignment.date) : "Date not set"}
                            {isPast && (
                              <span className="ml-2 text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-full">
                                Past
                              </span>
                            )}
                          </div>
                          <div className="text-zinc-400 text-sm">{assignment.time}</div>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-start justify-between">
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
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveAssignment(assignment.id)}
                            className="text-red-400 hover:text-red-300 hover:bg-red-950"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })
              )}
            </div>
          </TabsContent>

          <TabsContent value="members" className="mt-4">
            <Card className="bg-zinc-900 border-zinc-800">
              <CardHeader>
                <CardTitle className="text-red-500">Team Members</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col space-y-4">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add new team member"
                      value={newMember}
                      onChange={(e) => setNewMember(e.target.value)}
                      className="bg-zinc-800 border-zinc-700 text-white"
                    />
                    <Button onClick={handleAddMember} className="bg-red-600 hover:bg-red-700 whitespace-nowrap">
                      <Plus className="mr-2 h-4 w-4" /> Add
                    </Button>
                  </div>

                  <div className="mt-4">
                    <h3 className="text-lg mb-2 text-zinc-300">Current Members</h3>
                    {members.length === 0 ? (
                      <p className="text-zinc-500 text-center py-4">No team members yet. Add your first one above.</p>
                    ) : (
                      <ul className="space-y-2">
                        {members.map((member, index) => (
                          <li key={index} className="flex justify-between items-center p-2 bg-zinc-800 rounded-md">
                            <span>{member}</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleRemoveMember(index)}
                              className="text-red-400 hover:text-red-300 hover:bg-red-950"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

