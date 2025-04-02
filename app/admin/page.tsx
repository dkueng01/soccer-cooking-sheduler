"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"

export default function AdminLoginPage() {
  const [teamCode, setTeamCode] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const router = useRouter()

  // Mock admin credentials for demonstration
  const validAdminCredentials = [
    { teamCode: "TEAM1", password: "admin1" },
    { teamCode: "TEAM2", password: "admin2" },
    { teamCode: "TEAM3", password: "admin3" },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!teamCode.trim() || !password.trim()) {
      setError("Please enter both team code and password")
      return
    }

    const isValid = validAdminCredentials.some(
      (cred) => cred.teamCode === teamCode.toUpperCase() && cred.password === password,
    )

    if (isValid) {
      router.push(`/admin/dashboard/${teamCode.toUpperCase()}`)
    } else {
      setError("Invalid credentials. Please try again.")
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black p-4">
      <div className="w-full max-w-md">
        <Card className="bg-zinc-900 border-zinc-800 text-white">
          <CardHeader>
            <div className="flex items-center mb-2">
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-zinc-400 hover:text-white hover:bg-zinc-800 -ml-2">
                  <ChevronLeft className="mr-1 h-4 w-4" /> Back
                </Button>
              </Link>
            </div>
            <CardTitle className="text-2xl text-center text-red-500">Admin Login</CardTitle>
            <CardDescription className="text-zinc-400 text-center">
              Enter your team code and admin password
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Input
                  type="text"
                  placeholder="Team Code"
                  value={teamCode}
                  onChange={(e) => {
                    setTeamCode(e.target.value)
                    setError("")
                  }}
                  className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500"
                />
              </div>
              <div className="space-y-2">
                <Input
                  type="password"
                  placeholder="Admin Password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    setError("")
                  }}
                  className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500"
                />
                {error && <p className="text-red-500 text-sm">{error}</p>}
              </div>
              <Button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white">
                Login
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex justify-center border-t border-zinc-800 text-zinc-500 text-xs">
            <p>For admin access, contact your team manager</p>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}

