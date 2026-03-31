"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function CaseReviewForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    accidentType: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, accidentType: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission - would connect to your backend
    console.log("Form submitted:", formData)
    // Reset form or show success message
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Full Name</Label>
        <Input
          id="name"
          name="name"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Phone Number</Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          placeholder="(123) 456-7890"
          value={formData.phone}
          onChange={handleChange}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email Address</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="you@example.com"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="accidentType">Accident Type</Label>
        <Select onValueChange={handleSelectChange} value={formData.accidentType}>
          <SelectTrigger id="accidentType">
            <SelectValue placeholder="Select accident type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="car">Car Accident</SelectItem>
            <SelectItem value="truck">Truck Accident</SelectItem>
            <SelectItem value="motorcycle">Motorcycle Accident</SelectItem>
            <SelectItem value="slip-fall">Slip & Fall</SelectItem>
            <SelectItem value="workplace">Workplace Injury</SelectItem>
            <SelectItem value="wrongful-death">Wrongful Death</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
        Submit Case Review
      </Button>

      <p className="text-xs text-gray-500 text-center">
        By submitting, you agree to our Privacy Policy and Terms of Service.
      </p>
    </form>
  )
}

