"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export default function LandingPage() {
  const [teamCode, setTeamCode] = useState("")
  const [error, setError] = useState("")
  const router = useRouter()

  // Mock team codes for demonstration
  const validTeamCodes = ["TEAM1", "TEAM2", "TEAM3"]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!teamCode.trim()) {
      setError("Please enter a team code")
      return
    }

    if (validTeamCodes.includes(teamCode.toUpperCase())) {
      router.push(`/team/${teamCode.toUpperCase()}`)
    } else {
      setError("Invalid team code. Please try again.")
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black p-4">
      <div className="w-full max-w-md">
        <Card className="bg-zinc-900 border-zinc-800 text-white">
          <CardHeader>
            <CardTitle className="text-2xl text-center text-red-500">Soccer Team Cooking Schedule</CardTitle>
            <CardDescription className="text-zinc-400 text-center">
              Enter your team code to view your cooking assignments
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Input
                  type="text"
                  placeholder="Enter team code"
                  value={teamCode}
                  onChange={(e) => {
                    setTeamCode(e.target.value)
                    setError("")
                  }}
                  className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500"
                />
                {error && <p className="text-red-500 text-sm">{error}</p>}
              </div>
              <Button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white">
                Access Schedule
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex justify-center border-t border-zinc-800 text-zinc-500 text-xs">
            <p>
              Admin?{" "}
              <a href="/admin" className="text-red-500 hover:underline">
                Login here
              </a>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}

