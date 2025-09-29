"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart3, PieChartIcon } from "lucide-react"

interface PredictionResult {
  disease: string
  probability: number
  description: string
  recommendation: string
}

interface AnalysisChartsProps {
  predictions: PredictionResult[]
  confidence: number
}

const CHART_COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
]

const getRiskColor = (disease: string, probability: number) => {
  // Green for healthy/low-risk conditions
  if (disease.toLowerCase().includes("normal") || disease.toLowerCase().includes("healthy")) {
    return "hsl(142, 76%, 36%)" // Green
  }

  // Red for high-risk conditions or high probabilities of concerning conditions
  if (
    probability > 0.6 &&
    (disease.toLowerCase().includes("glaucoma") ||
      disease.toLowerCase().includes("retinopathy") ||
      disease.toLowerCase().includes("macular") ||
      disease.toLowerCase().includes("keratitis"))
  ) {
    return "hsl(0, 84%, 60%)" // Red
  }

  // Yellow for moderate risk conditions
  if (
    probability > 0.3 &&
    (disease.toLowerCase().includes("cataract") ||
      disease.toLowerCase().includes("conjunctivitis") ||
      disease.toLowerCase().includes("pterygium"))
  ) {
    return "hsl(48, 96%, 53%)" // Yellow
  }

  // Default chart colors for other conditions
  return CHART_COLORS[Math.floor(Math.random() * CHART_COLORS.length)]
}

export function AnalysisCharts({ predictions, confidence }: AnalysisChartsProps) {
  // Prepare data for charts with risk-based coloring
  const chartData = predictions.map((pred, index) => ({
    name: pred.disease,
    probability: Math.round(pred.probability * 100),
    fill: getRiskColor(pred.disease, pred.probability),
    description: pred.description,
    originalProbability: pred.probability,
  }))

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="glass-card p-4 shadow-xl max-w-xs border border-white/20">
          <p className="font-semibold text-foreground mb-1">{label}</p>
          <p className="text-primary font-bold text-lg">{payload[0].value}% probability</p>
          <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{data.description}</p>
        </div>
      )
    }
    return null
  }

  // Custom label for pie chart
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
    if (percent < 0.05) return null // Don't show labels for very small slices

    const RADIAN = Math.PI / 180
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5
    const x = cx + radius * Math.cos(-midAngle * RADIAN)
    const y = cy + radius * Math.sin(-midAngle * RADIAN)

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
        className="text-xs font-medium"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    )
  }

  return (
    <div className="space-y-6 fade-in">
      <Card className="glass-card hover-glow">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg heading-modern">Analysis Confidence</CardTitle>
          <CardDescription className="text-modern">Overall reliability of the AI prediction</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
            <div className="flex-1">
              <div className="flex justify-between text-sm mb-3">
                <span className="text-muted-foreground">Confidence Level</span>
                <span className="font-semibold text-foreground">{Math.round(confidence * 100)}%</span>
              </div>
              <div className="w-full bg-muted/50 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-primary via-secondary to-accent h-3 rounded-full transition-all duration-1000 ease-out hover-glow"
                  style={{ width: `${confidence * 100}%` }}
                />
              </div>
            </div>
            <div className="text-center sm:text-right">
              <div className="text-3xl font-bold text-primary heading-modern">{Math.round(confidence * 100)}%</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wide">Reliable</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="bar" className="w-full">
        <TabsList className="grid w-full grid-cols-2 glass-card">
          <TabsTrigger value="bar" className="flex items-center gap-2 text-sm hover-glow">
            <BarChart3 className="h-4 w-4" />
            <span className="hidden sm:inline">Bar Chart</span>
            <span className="sm:hidden">Bar</span>
          </TabsTrigger>
          <TabsTrigger value="pie" className="flex items-center gap-2 text-sm hover-glow">
            <PieChartIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Pie Chart</span>
            <span className="sm:hidden">Pie</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="bar" className="mt-6">
          <Card className="glass-card hover-glow">
            <CardHeader>
              <CardTitle className="text-lg heading-modern">Condition Probability Distribution</CardTitle>
              <CardDescription className="text-modern">
                Likelihood of each eye condition based on AI analysis
                <div className="flex flex-wrap gap-4 mt-3 text-xs">
                  <span className="flex items-center">
                    <div className="w-3 h-3 bg-green-600 rounded-full mr-2"></div>Healthy/Low Risk
                  </span>
                  <span className="flex items-center">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>Moderate Risk
                  </span>
                  <span className="flex items-center">
                    <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>High Risk
                  </span>
                </div>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 20, right: 10, left: 10, bottom: 60 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis
                      dataKey="name"
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={11}
                      angle={-45}
                      textAnchor="end"
                      height={80}
                      interval={0}
                    />
                    <YAxis
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={11}
                      label={{ value: "Probability (%)", angle: -90, position: "insideLeft" }}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    {chartData.map((entry, index) => (
                      <Bar
                        key={`bar-${index}`}
                        dataKey="probability"
                        fill={entry.fill}
                        radius={[6, 6, 0, 0]}
                        data={[entry]}
                      />
                    ))}
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pie" className="mt-6">
          <Card className="glass-card hover-glow">
            <CardHeader>
              <CardTitle className="text-lg heading-modern">Condition Distribution Overview</CardTitle>
              <CardDescription className="text-modern">Visual breakdown of all detected conditions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
                        if (percent < 0.05) return null
                        const RADIAN = Math.PI / 180
                        const radius = innerRadius + (outerRadius - innerRadius) * 0.5
                        const x = cx + radius * Math.cos(-midAngle * RADIAN)
                        const y = cy + radius * Math.sin(-midAngle * RADIAN)
                        return (
                          <text
                            x={x}
                            y={y}
                            fill="white"
                            textAnchor={x > cx ? "start" : "end"}
                            dominantBaseline="central"
                            className="text-xs font-semibold"
                          >
                            {`${(percent * 100).toFixed(0)}%`}
                          </text>
                        )
                      }}
                      outerRadius={90}
                      fill="#8884d8"
                      dataKey="probability"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend
                      verticalAlign="bottom"
                      height={36}
                      formatter={(value, entry: any) => (
                        <span style={{ color: entry.color }} className="text-sm font-medium">
                          {value}
                        </span>
                      )}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Card className="glass-card hover-glow">
        <CardHeader>
          <CardTitle className="text-lg heading-modern">Detailed Analysis Results</CardTitle>
          <CardDescription className="text-modern">Complete breakdown with medical recommendations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {predictions.map((pred, index) => {
              const riskLevel = pred.disease.toLowerCase().includes("normal")
                ? "low"
                : pred.probability > 0.6
                  ? "high"
                  : pred.probability > 0.3
                    ? "moderate"
                    : "low"

              const borderColor =
                riskLevel === "high"
                  ? "border-red-200/50"
                  : riskLevel === "moderate"
                    ? "border-yellow-200/50"
                    : "border-green-200/50"

              const bgColor =
                riskLevel === "high" ? "bg-red-50/50" : riskLevel === "moderate" ? "bg-yellow-50/50" : "bg-green-50/50"

              return (
                <div
                  key={index}
                  className={`flex items-start space-x-4 p-4 rounded-xl border ${borderColor} ${bgColor} hover-lift transition-all duration-300`}
                >
                  <div
                    className="w-4 h-4 rounded-full mt-1 flex-shrink-0 shadow-sm"
                    style={{ backgroundColor: getRiskColor(pred.disease, pred.probability) }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 gap-2">
                      <h4 className="font-semibold text-foreground heading-modern">{pred.disease}</h4>
                      <span className="text-lg font-bold text-primary">{Math.round(pred.probability * 100)}%</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3 text-modern leading-relaxed">{pred.description}</p>
                    <div className="p-3 bg-white/50 rounded-lg border border-white/20">
                      <p className="text-sm">
                        <span className="font-semibold text-accent">Medical Recommendation:</span>
                        <span className="ml-2 text-modern">{pred.recommendation}</span>
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
