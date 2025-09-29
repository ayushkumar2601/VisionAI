"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Eye, Upload, ArrowLeft, Camera, FileImage, AlertTriangle, CheckCircle, Info } from "lucide-react"
import Link from "next/link"
import { AnalysisCharts } from "@/components/analysis-charts"

interface PredictionResult {
  disease: string
  probability: number
  description: string
  recommendation: string
}

interface AnalysisResult {
  predictions: PredictionResult[]
  summary: string
  confidence: number
  processingTime: number
}

export default function DetectionPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [results, setResults] = useState<AnalysisResult | null>(null)
  const [dragActive, setDragActive] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      processFile(file)
    }
  }

  const processFile = (file: File) => {
    // Validate file type
    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file.")
      return
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert("File size must be less than 10MB.")
      return
    }

    setSelectedFile(file)
    setResults(null)

    // Create preview URL
    const url = URL.createObjectURL(file)
    setPreviewUrl(url)
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0])
    }
  }

  const handleAnalysis = async () => {
    if (!selectedFile) return

    setIsAnalyzing(true)
    const startTime = Date.now()

    try {
      // Create FormData to send the image file
      const formData = new FormData()
      formData.append("image", selectedFile)

      // Call our API endpoint
      const response = await fetch("/api/analyze-eye", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const analysisResult: AnalysisResult = await response.json()

      // Update processing time with actual time taken
      const actualProcessingTime = (Date.now() - startTime) / 1000
      analysisResult.processingTime = actualProcessingTime

      setResults(analysisResult)
    } catch (error) {
      console.error("Analysis failed:", error)

      // Show user-friendly error with fallback analysis
      const fallbackResult: AnalysisResult = {
        predictions: [
          {
            disease: "Analysis Unavailable",
            probability: 1.0,
            description: "Unable to connect to AI analysis service",
            recommendation: "Please check your internet connection and try again, or consult a healthcare professional",
          },
        ],
        summary:
          "We're currently unable to process your image due to a technical issue. This could be a temporary connectivity problem. Please try again in a few moments, or consider consulting with a qualified ophthalmologist for proper medical evaluation.",
        confidence: 0.1,
        processingTime: (Date.now() - startTime) / 1000,
      }

      setResults(fallbackResult)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const resetAnalysis = () => {
    setSelectedFile(null)
    setPreviewUrl(null)
    setResults(null)
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-muted/20 page-transition">
      <nav className="glass-card border-b border-white/10">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3 hover-glow">
            <div className="p-2 bg-primary/10 rounded-full">
              <Eye className="h-6 w-6 text-primary" />
            </div>
            <span className="text-xl font-bold heading-modern">EyeCare AI</span>
          </Link>
          <Link href="/">
            <Button variant="outline" className="btn-modern bg-transparent hover-lift">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 fade-in">
            <h1 className="text-4xl md:text-5xl font-bold heading-modern mb-4">AI Eye Disease Detection</h1>
            <p className="text-lg text-muted-foreground text-modern max-w-2xl mx-auto">
              Upload a clear, well-lit image of your eye for AI-powered analysis. Our system can detect signs of common
              eye conditions.
            </p>
          </div>

          <Alert className="mb-8 glass-card border-amber-200/50 bg-amber-50/80 fade-in fade-in-delay-1">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            <AlertDescription className="text-amber-800">
              <strong>Medical Disclaimer:</strong> This tool is for educational purposes only and should not replace
              professional medical advice. Always consult with a qualified ophthalmologist for proper diagnosis and
              treatment.
            </AlertDescription>
          </Alert>

          <div className="grid lg:grid-cols-5 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Card className="glass-card hover-glow fade-in fade-in-delay-2">
                <CardHeader>
                  <CardTitle className="flex items-center text-lg heading-modern">
                    <Upload className="mr-2 h-5 w-5" />
                    Upload Eye Image
                  </CardTitle>
                  <CardDescription className="text-modern">
                    For best results, ensure the image is clear, well-lit, and shows the entire eye
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div
                    className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${
                      dragActive ? "border-primary bg-primary/5 scale-105" : "border-border hover:border-primary/50"
                    }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                  >
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileSelect}
                      className="hidden"
                      id="file-upload"
                    />
                    <label htmlFor="file-upload" className="cursor-pointer">
                      {previewUrl ? (
                        <div className="space-y-4">
                          <img
                            src={previewUrl || "/placeholder.svg"}
                            alt="Preview"
                            className="mx-auto h-32 w-32 object-cover rounded-xl border hover-lift"
                          />
                          <p className="text-sm text-muted-foreground">Click to change image</p>
                        </div>
                      ) : (
                        <>
                          <Camera className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                          <p className="text-lg font-medium mb-2">Click to upload or drag & drop</p>
                          <p className="text-sm text-muted-foreground">Supports JPG, PNG, WEBP (max 10MB)</p>
                        </>
                      )}
                    </label>
                  </div>

                  {selectedFile && (
                    <div className="p-3 md:p-4 bg-muted rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="min-w-0 flex-1">
                          <p className="font-medium flex items-center text-sm md:text-base truncate">
                            <FileImage className="mr-2 h-3 w-3 md:h-4 md:w-4 flex-shrink-0" />
                            <span className="truncate">{selectedFile.name}</span>
                          </p>
                          <p className="text-xs md:text-sm text-muted-foreground">
                            {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={resetAnalysis}
                          className="ml-2 flex-shrink-0 bg-transparent"
                        >
                          Remove
                        </Button>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-2">
                    <Button
                      onClick={handleAnalysis}
                      disabled={!selectedFile || isAnalyzing}
                      className="flex-1 btn-modern hover-lift"
                      size="lg"
                    >
                      {isAnalyzing ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <Eye className="mr-2 h-4 w-4" />
                          Analyze Image
                        </>
                      )}
                    </Button>
                    {selectedFile && (
                      <Button
                        variant="outline"
                        onClick={resetAnalysis}
                        className="btn-modern bg-transparent hover-lift"
                      >
                        Reset
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-lg heading-modern">
                    <Info className="mr-2 h-5 w-5" />
                    Image Guidelines
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-xs md:text-sm">
                    <li className="flex items-start">
                      <CheckCircle className="mr-2 h-3 w-3 md:h-4 md:w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Use good lighting, preferably natural light</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="mr-2 h-3 w-3 md:h-4 md:w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Keep the camera steady and focus on the eye</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="mr-2 h-3 w-3 md:h-4 md:w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Ensure the entire eye is visible in the frame</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="mr-2 h-3 w-3 md:h-4 md:w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>Avoid blurry or low-resolution images</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-3">
              {!results && !isAnalyzing && (
                <Card className="glass-card h-full flex items-center justify-center min-h-[400px] hover-glow fade-in fade-in-delay-3">
                  <CardContent className="text-center py-12">
                    <Eye className="mx-auto h-16 w-16 mb-4 opacity-50 text-muted-foreground" />
                    <h3 className="text-lg font-medium heading-modern mb-2">Ready for Analysis</h3>
                    <p className="text-muted-foreground text-modern max-w-sm mx-auto">
                      Upload an image to see detailed AI analysis results with interactive charts
                    </p>
                  </CardContent>
                </Card>
              )}

              {isAnalyzing && (
                <Card className="glass-card h-full flex items-center justify-center min-h-[400px]">
                  <CardContent className="text-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                    <h3 className="text-lg font-medium heading-modern mb-2">Analyzing your image...</h3>
                    <p className="text-muted-foreground text-modern">
                      Our AI is processing your image and generating predictions
                    </p>
                  </CardContent>
                </Card>
              )}

              {results && (
                <div className="space-y-6 fade-in">
                  <AnalysisCharts predictions={results.predictions} confidence={results.confidence} />

                  <Card className="glass-card hover-glow">
                    <CardHeader>
                      <CardTitle className="flex items-center text-lg heading-modern">
                        <Info className="mr-2 h-5 w-5" />
                        AI Summary & Recommendations
                      </CardTitle>
                      <CardDescription>Processing time: {results.processingTime.toFixed(1)}s</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="leading-relaxed mb-4 text-modern">{results.summary}</p>

                      <div className="flex flex-col sm:flex-row gap-2">
                        <Button
                          onClick={resetAnalysis}
                          variant="outline"
                          className="flex-1 btn-modern bg-transparent hover-lift"
                        >
                          Analyze Another Image
                        </Button>
                        <Link href="/#diseases" className="flex-1">
                          <Button variant="secondary" className="w-full btn-modern hover-lift">
                            Learn More About Conditions
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>

                  <Alert className="border-destructive/20 bg-destructive/5">
                    <AlertTriangle className="h-4 w-4 text-destructive" />
                    <AlertDescription className="text-destructive text-sm">
                      <strong>Important Medical Disclaimer:</strong> This AI analysis is for educational purposes only
                      and should never replace professional medical examination. Please consult a qualified
                      ophthalmologist for accurate diagnosis, treatment recommendations, and ongoing eye care.
                    </AlertDescription>
                  </Alert>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
