"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Check, X } from "lucide-react"

type Question = {
  id: number
  text: string
  options: {
    text: string
    value: string
    color: string
    icon: React.ReactNode
  }[]
}

const questions: Question[] = [
  {
    id: 1,
    text: "Was the accident your fault?",
    options: [
      {
        text: "No, it wasn't my fault",
        value: "no",
        color: "bg-emerald-500 hover:bg-emerald-600",
        icon: <Check className="h-4 w-4 mr-2" />,
      },
      {
        text: "Yes, it was my fault",
        value: "yes",
        color: "bg-red-500 hover:bg-red-600",
        icon: <X className="h-4 w-4 mr-2" />,
      },
    ],
  },
  {
    id: 2,
    text: "Were you injured in the accident?",
    options: [
      {
        text: "Yes, I was injured",
        value: "yes",
        color: "bg-emerald-500 hover:bg-emerald-600",
        icon: <Check className="h-4 w-4 mr-2" />,
      },
      {
        text: "No, I wasn't injured",
        value: "no",
        color: "bg-red-500 hover:bg-red-600",
        icon: <X className="h-4 w-4 mr-2" />,
      },
    ],
  },
  {
    id: 3,
    text: "Did the accident happen within the last 2 years?",
    options: [
      {
        text: "Yes, within the last 2 years",
        value: "yes",
        color: "bg-emerald-500 hover:bg-emerald-600",
        icon: <Check className="h-4 w-4 mr-2" />,
      },
      {
        text: "No, more than 2 years ago",
        value: "no",
        color: "bg-red-500 hover:bg-red-600",
        icon: <X className="h-4 w-4 mr-2" />,
      },
    ],
  },
  {
    id: 4,
    text: "Have you already hired an attorney for this case?",
    options: [
      {
        text: "No, I haven't hired an attorney",
        value: "no",
        color: "bg-emerald-500 hover:bg-emerald-600",
        icon: <Check className="h-4 w-4 mr-2" />,
      },
      {
        text: "Yes, I already have an attorney",
        value: "yes",
        color: "bg-red-500 hover:bg-red-600",
        icon: <X className="h-4 w-4 mr-2" />,
      },
    ],
  },
]

export function QualificationForm() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [completed, setCompleted] = useState(false)
  const [qualified, setQualified] = useState(false)

  const handleAnswer = (questionId: number, answer: string) => {
    const newAnswers = { ...answers, [questionId]: answer }
    setAnswers(newAnswers)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      // Check if qualified (simplified logic for demo)
      const isQualified =
        newAnswers[1] === "no" && // Not at fault
        newAnswers[2] === "yes" && // Was injured
        newAnswers[3] === "yes" && // Within 2 years
        newAnswers[4] === "no" // No attorney yet

      setQualified(isQualified)
      setCompleted(true)
    }
  }

  const progress = (currentQuestion / questions.length) * 100

  if (completed) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
        <div className={`p-6 ${qualified ? "bg-emerald-500" : "bg-red-500"} text-white text-center`}>
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white flex items-center justify-center">
            {qualified ? <Check className="h-8 w-8 text-emerald-500" /> : <X className="h-8 w-8 text-red-500" />}
          </div>
          <h3 className="text-2xl font-bold mb-2">{qualified ? "You Qualify!" : "You May Not Qualify"}</h3>
          <p>
            {qualified
              ? "Based on your answers, you may be eligible for compensation."
              : "Based on your answers, you may not be eligible for compensation."}
          </p>
        </div>
        <div className="p-6">
          {qualified ? (
            <div className="space-y-4">
              <p className="text-gray-700">
                Our team is ready to help you get the compensation you deserve. Fill out the form below to get started
                with your free consultation.
              </p>
              <form className="space-y-4">
                <div>
                  <label htmlFor="full-name" className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="full-name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="(123) 456-7890"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="you@example.com"
                  />
                </div>
                <Button type="submit" className="w-full">
                  Get Your Free Consultation
                </Button>
              </form>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-gray-700">
                Even if you don't appear to qualify based on your answers, we still recommend speaking with one of our
                attorneys to explore your options.
              </p>
              <Button className="w-full">Contact Us For A Free Review</Button>
            </div>
          )}
        </div>
      </div>
    )
  }

  const question = questions[currentQuestion]

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="p-6">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm font-medium text-gray-500">
            Question {currentQuestion + 1} / {questions.length}
          </span>
          <span className="text-sm font-medium text-gray-500">{Math.round(progress)}% Complete</span>
        </div>
        <Progress value={progress} className="h-2 mb-6" />

        <h3 className="text-xl font-bold mb-6">{question.text}</h3>

        <div className="space-y-3">
          {question.options.map((option) => (
            <button
              key={option.value}
              onClick={() => handleAnswer(question.id, option.value)}
              className={`w-full flex items-center justify-center px-4 py-3 rounded-md text-white ${option.color} transition-colors`}
            >
              {option.icon}
              {option.text}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

