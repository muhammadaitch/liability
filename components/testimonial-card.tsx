import { Card, CardContent } from "@/components/ui/card"
import { QuoteIcon } from "lucide-react"

interface TestimonialCardProps {
  quote: string
  author: string
  settlement: string
}

export function TestimonialCard({ quote, author, settlement }: TestimonialCardProps) {
  return (
    <Card className="h-full transition-all duration-300 hover:shadow-lg hover:scale-[1.01]">
      <CardContent className="pt-6">
        <div className="mb-4 text-blue-600">
          <QuoteIcon className="h-8 w-8" />
        </div>
        <blockquote className="text-lg text-gray-700 italic mb-6">"{quote}"</blockquote>
        <div className="flex items-center justify-between">
          <div>
            <div className="font-bold">— {author}</div>
            <div className="text-sm text-gray-500">{settlement}</div>
          </div>
          <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Verified Client</div>
        </div>
      </CardContent>
    </Card>
  )
}

