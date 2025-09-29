import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Shield } from "lucide-react"

interface DiseaseSectionProps {
  id: string
  title: string
  description: string
  symptoms: string[]
  healthTips: string[]
  severity: "low" | "medium" | "high"
  imageQuery: string
}

export function DiseaseSection({
  id,
  title,
  description,
  symptoms,
  healthTips,
  severity,
  imageQuery,
}: DiseaseSectionProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "low":
        return "bg-green-100 text-green-800 border-green-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "high":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <section id={id} className="py-16 border-b border-border/30 last:border-b-0">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 order-2 lg:order-1 fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <h2 className="text-3xl lg:text-4xl font-bold heading-modern text-balance">{title}</h2>
              <Badge className={`${getSeverityColor(severity)} px-3 py-1 text-sm font-semibold`}>
                {severity === "low" && "Mild Condition"}
                {severity === "medium" && "Moderate Risk"}
                {severity === "high" && "Serious Condition"}
              </Badge>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed text-modern">{description}</p>

            <div className="grid gap-6">
              <Card className="glass-card hover-glow">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center text-lg heading-modern">
                    <div className="p-2 bg-destructive/10 rounded-full mr-3">
                      <AlertTriangle className="h-5 w-5 text-destructive" />
                    </div>
                    Common Symptoms
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {symptoms.map((symptom, index) => (
                      <li key={index} className="flex items-start hover-lift transition-all duration-200">
                        <div className="w-2 h-2 bg-destructive rounded-full mt-2.5 mr-4 flex-shrink-0"></div>
                        <span className="text-modern leading-relaxed">{symptom}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="glass-card hover-glow">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center text-lg heading-modern">
                    <div className="p-2 bg-accent/10 rounded-full mr-3">
                      <Shield className="h-5 w-5 text-accent" />
                    </div>
                    Prevention & Care Tips
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {healthTips.map((tip, index) => (
                      <li key={index} className="flex items-start hover-lift transition-all duration-200">
                        <div className="w-2 h-2 bg-accent rounded-full mt-2.5 mr-4 flex-shrink-0"></div>
                        <span className="text-modern leading-relaxed">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="order-1 lg:order-2 fade-in fade-in-delay-1">
            <div className="relative group">
              <img
                src={`/.jpg?height=400&width=600&query=${encodeURIComponent(imageQuery)}`}
                alt={`${title} medical illustration`}
                className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-2xl transition-all duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent rounded-2xl transition-opacity duration-300 group-hover:opacity-75"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <div className="glass-card p-3">
                  <p className="text-white text-sm font-medium">{title} - Medical Illustration</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
