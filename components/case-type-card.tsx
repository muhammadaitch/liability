import type { ReactNode } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronRight } from "lucide-react"

interface CaseTypeCardProps {
  icon: ReactNode
  title: string
  description: string
}

export function CaseTypeCard({ icon, title, description }: CaseTypeCardProps) {
  return (
    <Card className="h-full hover:shadow-md transition-all duration-300 hover:scale-[1.02]">
      <CardContent className="pt-6">
        <div className="mb-4">{icon}</div>
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <a
          href="#"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium group transition-colors duration-200"
        >
          Learn More{" "}
          <ChevronRight className="h-4 w-4 ml-1 transition-transform duration-200 group-hover:translate-x-1" />
        </a>
      </CardContent>
    </Card>
  )
}

