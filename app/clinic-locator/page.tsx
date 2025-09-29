"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Eye, MapPin, Phone, Clock, Navigation, Search, Filter } from "lucide-react"
import Link from "next/link"

// Mock clinic data - in a real app, this would come from an API
const mockClinics = [
  {
    id: 1,
    name: "Vision Care Center",
    address: "123 Main St, Downtown",
    phone: "(555) 123-4567",
    distance: "0.5 miles",
    specialty: "General Eye Care",
    rating: 4.8,
    hours: "Mon-Fri 8AM-6PM",
    lat: 40.7128,
    lng: -74.006,
  },
  {
    id: 2,
    name: "Advanced Retina Specialists",
    address: "456 Oak Ave, Medical District",
    phone: "(555) 234-5678",
    distance: "1.2 miles",
    specialty: "Retinal Diseases",
    rating: 4.9,
    hours: "Mon-Fri 9AM-5PM",
    lat: 40.7589,
    lng: -73.9851,
  },
  {
    id: 3,
    name: "Pediatric Eye Associates",
    address: "789 Pine Rd, Family Center",
    phone: "(555) 345-6789",
    distance: "2.1 miles",
    specialty: "Pediatric Ophthalmology",
    rating: 4.7,
    hours: "Mon-Sat 8AM-7PM",
    lat: 40.7282,
    lng: -74.0776,
  },
  {
    id: 4,
    name: "Glaucoma Treatment Center",
    address: "321 Elm St, Health Plaza",
    phone: "(555) 456-7890",
    distance: "2.8 miles",
    specialty: "Glaucoma & Cataracts",
    rating: 4.6,
    hours: "Mon-Fri 7AM-6PM",
    lat: 40.7505,
    lng: -73.9934,
  },
]

export default function ClinicLocatorPage() {
  const [searchLocation, setSearchLocation] = useState("")
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [selectedClinic, setSelectedClinic] = useState<number | null>(null)
  const [filteredClinics, setFilteredClinics] = useState(mockClinics)
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>("all")
  const [isLoading, setIsLoading] = useState(false)

  // Get user's current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
        },
        (error) => {
          console.log("Location access denied:", error)
          // Default to NYC coordinates if location is denied
          setUserLocation({ lat: 40.7128, lng: -74.006 })
        },
      )
    }
  }, [])

  // Filter clinics by specialty
  const handleSpecialtyFilter = useCallback((specialty: string) => {
    setSelectedSpecialty(specialty)
    if (specialty === "all") {
      setFilteredClinics(mockClinics)
    } else {
      setFilteredClinics(
        mockClinics.filter((clinic) => clinic.specialty.toLowerCase().includes(specialty.toLowerCase())),
      )
    }
  }, [])

  // Handle search location
  const handleLocationSearch = useCallback(() => {
    setIsLoading(true)
    // Simulate API call delay
    setTimeout(() => {
      setIsLoading(false)
      // In a real app, this would geocode the address and update the map
      console.log("Searching for:", searchLocation)
    }, 1000)
  }, [searchLocation])

  // Get directions to clinic
  const getDirections = useCallback((clinic: (typeof mockClinics)[0]) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(clinic.address)}`
    window.open(url, "_blank")
  }, [])

  const specialties = ["all", "general", "retinal", "pediatric", "glaucoma"]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-50 border-b">
        <div className="container mx-auto px-4 h-14 md:h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Eye className="h-6 w-6 md:h-8 md:w-8 text-primary" />
            <span className="text-lg md:text-xl font-bold">EyeCare AI</span>
          </Link>
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/#about" className="text-muted-foreground hover:text-foreground transition-colors">
              About
            </Link>
            <Link href="/#diseases" className="text-muted-foreground hover:text-foreground transition-colors">
              Diseases
            </Link>
            <Link href="/clinic-locator" className="text-foreground font-medium">
              Clinic Locator
            </Link>
            <Link href="/#contact" className="text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </Link>
          </div>
          <Link href="/detection">
            <Button size="sm" className="md:size-default">
              <span className="hidden sm:inline">Start Detection</span>
              <span className="sm:hidden">Detect</span>
            </Button>
          </Link>
        </div>
      </nav>

      {/* Header Section */}
      <section className="hero-gradient text-white pt-20 md:pt-24 pb-8 md:pb-12">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6 text-balance">
              Find Eye Care Specialists Near You
            </h1>
            <p className="text-lg md:text-xl mb-6 md:mb-8 text-white/90 text-pretty">
              Locate qualified ophthalmologists and eye care clinics in your area for professional diagnosis and
              treatment.
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Search and Filters */}
          <div className="lg:col-span-1 space-y-6">
            {/* Location Search */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="h-5 w-5" />
                  Search Location
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter city, address, or ZIP code"
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="flex-1"
                  />
                  <Button onClick={handleLocationSearch} disabled={isLoading} size="sm">
                    {isLoading ? "Searching..." : "Search"}
                  </Button>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full bg-transparent"
                  onClick={() => {
                    if (navigator.geolocation) {
                      navigator.geolocation.getCurrentPosition((position) => {
                        setUserLocation({
                          lat: position.coords.latitude,
                          lng: position.coords.longitude,
                        })
                      })
                    }
                  }}
                >
                  <Navigation className="h-4 w-4 mr-2" />
                  Use Current Location
                </Button>
              </CardContent>
            </Card>

            {/* Specialty Filter */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="h-5 w-5" />
                  Filter by Specialty
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {specialties.map((specialty) => (
                    <Badge
                      key={specialty}
                      variant={selectedSpecialty === specialty ? "default" : "outline"}
                      className="cursor-pointer capitalize"
                      onClick={() => handleSpecialtyFilter(specialty)}
                    >
                      {specialty === "all" ? "All Specialties" : specialty}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Clinic List */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Nearby Clinics ({filteredClinics.length})</h3>
              {filteredClinics.map((clinic) => (
                <Card
                  key={clinic.id}
                  className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                    selectedClinic === clinic.id ? "ring-2 ring-primary" : ""
                  }`}
                  onClick={() => setSelectedClinic(clinic.id)}
                >
                  <CardContent className="p-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-start">
                        <h4 className="font-semibold text-sm">{clinic.name}</h4>
                        <Badge variant="secondary" className="text-xs">
                          ⭐ {clinic.rating}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {clinic.address}
                      </p>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        {clinic.phone}
                      </p>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {clinic.hours}
                      </p>
                      <div className="flex justify-between items-center pt-2">
                        <Badge variant="outline" className="text-xs">
                          {clinic.specialty}
                        </Badge>
                        <span className="text-xs text-primary font-medium">{clinic.distance}</span>
                      </div>
                      <Button
                        size="sm"
                        className="w-full mt-2"
                        onClick={(e) => {
                          e.stopPropagation()
                          getDirections(clinic)
                        }}
                      >
                        Get Directions
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Map Section */}
          <div className="lg:col-span-2">
            <Card className="h-[600px] lg:h-[800px]">
              <CardContent className="p-0 h-full">
                <div className="w-full h-full bg-muted rounded-lg flex items-center justify-center relative overflow-hidden">
                  {/* Placeholder for Google Maps */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10"></div>
                  <div className="text-center z-10 p-8">
                    <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Interactive Map</h3>
                    <p className="text-muted-foreground mb-4 max-w-md">
                      Google Maps integration will display here with clinic markers and your current location.
                    </p>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p>• Click markers to view clinic details</p>
                      <p>• Get turn-by-turn directions</p>
                      <p>• Filter by distance and specialty</p>
                    </div>
                  </div>

                  {/* Mock map markers */}
                  <div className="absolute top-1/4 left-1/3 w-6 h-6 bg-primary rounded-full flex items-center justify-center shadow-lg animate-bounce">
                    <MapPin className="h-4 w-4 text-white" />
                  </div>
                  <div className="absolute top-1/2 right-1/3 w-6 h-6 bg-accent rounded-full flex items-center justify-center shadow-lg animate-bounce delay-100">
                    <MapPin className="h-4 w-4 text-white" />
                  </div>
                  <div className="absolute bottom-1/3 left-1/2 w-6 h-6 bg-secondary rounded-full flex items-center justify-center shadow-lg animate-bounce delay-200">
                    <MapPin className="h-4 w-4 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Instructions */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>How to Use the Clinic Locator</CardTitle>
            <CardDescription>Find the best eye care specialists in your area with these simple steps</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Search className="h-6 w-6 text-primary" />
                </div>
                <h4 className="font-semibold mb-2">1. Search Location</h4>
                <p className="text-sm text-muted-foreground">
                  Enter your address or use current location to find nearby clinics
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Filter className="h-6 w-6 text-accent" />
                </div>
                <h4 className="font-semibold mb-2">2. Filter Results</h4>
                <p className="text-sm text-muted-foreground">
                  Filter by specialty, distance, or rating to find the right care
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Navigation className="h-6 w-6 text-secondary" />
                </div>
                <h4 className="font-semibold mb-2">3. Get Directions</h4>
                <p className="text-sm text-muted-foreground">
                  Click on any clinic to view details and get turn-by-turn directions
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
