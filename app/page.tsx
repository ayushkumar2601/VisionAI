"use client"

import { Button } from "@/components/ui/button"
import { Eye, Shield, Users, Zap, ArrowRight } from "lucide-react"
import Link from "next/link"
import { DiseaseSection } from "@/components/disease-section"

const diseases = [
  {
    id: "cataract",
    title: "Cataract",
    description:
      "A cataract is a clouding of the normally clear lens of your eye. It's like looking through a fogged-up or frosty window. Most cataracts develop slowly and don't disturb your eyesight early on, but with time, they will eventually interfere with your vision.",
    symptoms: [
      "Clouded, blurred or dim vision",
      "Increasing difficulty with vision at night",
      "Sensitivity to light and glare",
      "Need for brighter light for reading",
      "Seeing 'halos' around lights",
      "Frequent changes in eyeglass prescription",
      "Fading or yellowing of colors",
    ],
    healthTips: [
      "Wear sunglasses that block UV rays when outdoors",
      "Quit smoking and limit alcohol consumption",
      "Eat a diet rich in antioxidants (fruits and vegetables)",
      "Manage diabetes and other health conditions",
      "Have regular eye exams, especially after age 60",
      "Protect eyes from injury with safety glasses",
    ],
    severity: "medium" as const,
    imageQuery: "medical illustration of eye cataract condition showing cloudy lens",
  },
  {
    id: "conjunctivitis",
    title: "Conjunctivitis (Pink Eye)",
    description:
      "Conjunctivitis is an inflammation or infection of the transparent membrane (conjunctiva) that lines your eyelid and covers the white part of your eyeball. It's commonly called pink eye because it can make the white of your eye appear pink or red.",
    symptoms: [
      "Redness in one or both eyes",
      "Itchiness in one or both eyes",
      "Gritty feeling in one or both eyes",
      "Discharge that forms a crust during sleep",
      "Tearing",
      "Sensitivity to light",
      "Swollen eyelids",
    ],
    healthTips: [
      "Wash your hands frequently with soap and water",
      "Avoid touching or rubbing your eyes",
      "Don't share towels, pillowcases, or makeup",
      "Use clean tissues to wipe discharge",
      "Replace contact lenses and cases as directed",
      "Clean eyeglasses regularly",
      "Avoid allergens that trigger symptoms",
    ],
    severity: "low" as const,
    imageQuery: "medical illustration of pink eye conjunctivitis showing red inflamed eye",
  },
  {
    id: "dry-eye",
    title: "Dry Eye Syndrome",
    description:
      "Dry eye syndrome occurs when your tears aren't able to provide adequate lubrication for your eyes. This can happen when you don't produce enough tears or when you produce poor-quality tears. It's a common and often chronic problem, particularly in older adults.",
    symptoms: [
      "Stinging, burning or scratchy sensation",
      "Stringy mucus in or around your eyes",
      "Sensitivity to light",
      "Eye redness",
      "Feeling of having something in your eyes",
      "Difficulty wearing contact lenses",
      "Watery eyes (body's response to dry eye irritation)",
      "Blurred vision or eye fatigue",
    ],
    healthTips: [
      "Take regular breaks from computer screens (20-20-20 rule)",
      "Use a humidifier to add moisture to the air",
      "Wear wraparound sunglasses outdoors",
      "Stay hydrated by drinking plenty of water",
      "Eat foods rich in omega-3 fatty acids",
      "Avoid air blowing directly into your eyes",
      "Use preservative-free artificial tears",
    ],
    severity: "low" as const,
    imageQuery: "medical illustration of dry eye syndrome showing tear film disruption",
  },
  {
    id: "keratitis",
    title: "Keratitis / Corneal Ulcer",
    description:
      "Keratitis is an inflammation of the cornea, the clear dome-shaped tissue on the front of your eye. A corneal ulcer is an open sore on the cornea. Both conditions can be caused by infection, injury, or underlying disease and require prompt medical attention.",
    symptoms: [
      "Eye pain and discomfort",
      "Blurred or decreased vision",
      "Light sensitivity (photophobia)",
      "Feeling that something is in your eye",
      "Excessive tearing or discharge",
      "Eye redness",
      "White spot on the cornea (in case of ulcer)",
    ],
    healthTips: [
      "Practice proper contact lens hygiene",
      "Never sleep in contact lenses unless prescribed",
      "Wash hands before touching eyes or lenses",
      "Use only sterile solutions for lens care",
      "Protect eyes from injury with safety glasses",
      "Seek immediate medical attention for eye injuries",
      "Don't use expired eye drops or medications",
    ],
    severity: "high" as const,
    imageQuery: "medical illustration of keratitis corneal ulcer showing infected cornea",
  },
  {
    id: "pterygium",
    title: "Pterygium",
    description:
      "A pterygium is a growth of pink, fleshy tissue on the conjunctiva, the clear tissue that lines your eyelids and covers your eyeball. It typically starts on the white of the eye near the nose and may slowly grow toward the center of the eye.",
    symptoms: [
      "Visible growth on the white of the eye",
      "Feeling of something in the eye",
      "Redness and swelling",
      "Dry or itchy eyes",
      "Blurred vision (if growth covers cornea)",
      "Eye irritation from wind or dust",
    ],
    healthTips: [
      "Wear UV-blocking sunglasses and wide-brimmed hats",
      "Use artificial tears to keep eyes moist",
      "Avoid dusty, windy environments when possible",
      "Wear protective eyewear during outdoor activities",
      "Don't rub your eyes excessively",
      "Have regular eye exams to monitor growth",
    ],
    severity: "medium" as const,
    imageQuery: "medical illustration of pterygium showing fleshy growth on eye surface",
  },
  {
    id: "corneal-scars",
    title: "Corneal Scars",
    description:
      "Corneal scars are areas of cloudy or opaque tissue that form on the cornea following injury, infection, or disease. The cornea is normally clear, so any scarring can affect vision by blocking or distorting light as it enters the eye.",
    symptoms: [
      "Cloudy or hazy vision",
      "Sensitivity to light",
      "Eye pain or discomfort",
      "Feeling of something in the eye",
      "Excessive tearing",
      "Visible white or gray area on cornea",
      "Reduced vision or blind spots",
    ],
    healthTips: [
      "Protect eyes from injury with safety glasses",
      "Treat eye infections promptly and completely",
      "Avoid rubbing or touching your eyes",
      "Use prescribed medications as directed",
      "Attend all follow-up appointments after eye injury",
      "Maintain good overall eye health",
      "Consider corneal transplant if vision is severely affected",
    ],
    severity: "high" as const,
    imageQuery: "medical illustration of corneal scar showing cloudy area on clear cornea",
  },
  {
    id: "stye-blepharitis",
    title: "Stye / Blepharitis",
    description:
      "A stye is a red, painful lump near the edge of your eyelid. Blepharitis is inflammation of the eyelids, causing them to become red, irritated and itchy with dandruff-like scales forming on the eyelashes. Both conditions affect the eyelid area.",
    symptoms: [
      "Red, swollen bump on eyelid (stye)",
      "Pain and tenderness",
      "Crusting around the eyelid",
      "Itchy or burning eyelids",
      "Red, irritated eyes",
      "Feeling like something is in your eye",
      "Excessive tearing or dry eyes",
    ],
    healthTips: [
      "Keep eyelids clean with gentle cleansing",
      "Apply warm compresses to affected area",
      "Avoid touching or rubbing your eyes",
      "Remove makeup completely before bed",
      "Don't share eye makeup or tools",
      "Replace eye makeup regularly",
      "Manage underlying skin conditions like rosacea",
    ],
    severity: "low" as const,
    imageQuery: "medical illustration of stye and blepharitis showing inflamed eyelid",
  },
  {
    id: "diabetic-retinopathy",
    title: "Diabetic Retinopathy",
    description:
      "Diabetic retinopathy is a diabetes complication that affects eyes. It's caused by damage to the blood vessels of the light-sensitive tissue at the back of the eye (retina). It can develop in anyone who has type 1 or type 2 diabetes.",
    symptoms: [
      "Spots or dark strings floating in vision (floaters)",
      "Blurred vision",
      "Fluctuating vision",
      "Dark or empty areas in vision",
      "Vision loss",
      "Difficulty seeing colors",
      "Night vision problems",
    ],
    healthTips: [
      "Keep blood sugar levels well controlled",
      "Monitor blood pressure and cholesterol",
      "Take diabetes medications as prescribed",
      "Have dilated eye exams at least annually",
      "Maintain a healthy diet and exercise regularly",
      "Don't smoke",
      "Work closely with your diabetes care team",
    ],
    severity: "high" as const,
    imageQuery: "medical illustration of diabetic retinopathy showing damaged retinal blood vessels",
  },
  {
    id: "glaucoma",
    title: "Glaucoma",
    description:
      "Glaucoma is a group of eye conditions that damage the optic nerve, which is vital to good vision. This damage is often caused by abnormally high pressure in your eye. It's one of the leading causes of blindness for people over 60 years old.",
    symptoms: [
      "Gradual loss of peripheral vision",
      "Tunnel vision in advanced stages",
      "Severe eye pain (acute angle-closure)",
      "Nausea and vomiting (acute type)",
      "Sudden onset of visual disturbance",
      "Halos around lights",
      "Red eyes (acute type)",
    ],
    healthTips: [
      "Have regular comprehensive eye exams",
      "Know your family's eye health history",
      "Exercise safely and regularly",
      "Take prescribed eye drops regularly",
      "Wear eye protection during sports",
      "Avoid head-down positions for extended periods",
      "Limit caffeine intake",
    ],
    severity: "high" as const,
    imageQuery: "medical illustration of glaucoma showing optic nerve damage and vision loss",
  },
]

export default function HomePage() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }

  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 w-full glass-card z-50 border-b border-white/10">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3 fade-in">
            <div className="p-2 bg-primary/10 rounded-full">
              <Eye className="h-6 w-6 text-primary" />
            </div>
            <span className="text-xl font-bold heading-modern">EyeCare AI</span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection("about")} className="nav-link">
              About
            </button>
            <button onClick={() => scrollToSection("diseases")} className="nav-link">
              Diseases
            </button>
            <Link href="/clinic-locator" className="nav-link">
              Clinic Locator
            </Link>
            <button onClick={() => scrollToSection("contact")} className="nav-link">
              Contact
            </button>
          </div>
          <Link href="/detection" className="fade-in fade-in-delay-1">
            <Button className="btn-modern bg-primary hover:bg-primary/90">Start Detection</Button>
          </Link>
        </div>
      </nav>

      <section className="hero-gradient text-white hero-centered">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="fade-in">
              <h1 className="text-5xl md:text-7xl font-bold heading-modern mb-6">AI-Powered Eye Disease Detection</h1>
              <p className="text-xl md:text-2xl text-white/90 text-modern max-w-3xl mx-auto mb-8">
                Upload your eye image to get instant AI predictions for common eye conditions. Early detection can save
                your vision.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in fade-in-delay-1">
              <Link href="/detection">
                <Button size="lg" variant="secondary" className="btn-modern hover-lift">
                  Start Eye Detection
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="btn-modern border-white text-white hover:bg-white hover:text-primary bg-transparent hover-glow"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 bg-gradient-to-b from-white to-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="fade-in mb-16">
              <h2 className="text-4xl md:text-5xl font-bold heading-modern mb-6">Advanced AI for Eye Health</h2>
              <p className="text-lg text-muted-foreground text-modern max-w-3xl mx-auto">
                Our platform uses cutting-edge artificial intelligence to analyze eye images and provide educational
                insights about common eye conditions. We help you understand potential issues and guide you toward
                professional care when needed.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="glass-card p-8 hover-lift fade-in">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold heading-modern mb-4">Instant Analysis</h3>
                <p className="text-muted-foreground text-modern">
                  Get results in seconds with our advanced AI technology
                </p>
              </div>

              <div className="glass-card p-8 hover-lift fade-in fade-in-delay-1">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Shield className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold heading-modern mb-4">Privacy First</h3>
                <p className="text-muted-foreground text-modern">Your images are processed securely and never stored</p>
              </div>

              <div className="glass-card p-8 hover-lift fade-in fade-in-delay-2">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold heading-modern mb-4">Expert Backed</h3>
                <p className="text-muted-foreground text-modern">Developed with input from ophthalmologists</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="diseases" className="bg-background">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold heading-modern mb-6">Comprehensive Eye Disease Guide</h2>
            <p className="text-lg text-muted-foreground text-modern max-w-3xl mx-auto">
              Learn about common eye diseases, their symptoms, and prevention tips. Early detection and proper care can
              help preserve your vision and maintain eye health throughout your life.
            </p>
          </div>
        </div>

        {diseases.map((disease, index) => (
          <DiseaseSection
            key={disease.id}
            id={disease.id}
            title={disease.title}
            description={disease.description}
            symptoms={disease.symptoms}
            healthTips={disease.healthTips}
            severity={disease.severity}
            imageQuery={disease.imageQuery}
          />
        ))}
      </section>

      <section className="py-20 bg-gradient-to-r from-primary via-secondary to-accent text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto fade-in">
            <h2 className="text-4xl md:text-5xl font-bold heading-modern mb-6">Ready to Check Your Eye Health?</h2>
            <p className="text-xl text-white/90 text-modern mb-8">
              Take the first step toward better eye health with our AI-powered detection tool.
            </p>
            <Link href="/detection">
              <Button size="lg" variant="secondary" className="btn-modern hover-lift">
                Start Free Analysis
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <footer id="contact" className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="fade-in">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-primary/10 rounded-full">
                  <Eye className="h-5 w-5 text-primary" />
                </div>
                <span className="text-lg font-bold heading-modern">EyeCare AI</span>
              </div>
              <p className="text-muted-foreground text-modern">
                Advanced AI technology for eye health education and awareness.
              </p>
            </div>

            <div className="fade-in fade-in-delay-1">
              <h3 className="font-semibold heading-modern mb-4">Contact</h3>
              <p className="text-muted-foreground mb-2">Email: info@eyecareai.com</p>
              <p className="text-muted-foreground">Phone: (555) 123-4567</p>
            </div>

            <div className="fade-in fade-in-delay-2">
              <h3 className="font-semibold heading-modern mb-4">Important Notice</h3>
              <p className="text-sm text-muted-foreground text-modern">
                This website provides educational content only. Please consult an eye specialist for proper diagnosis
                and treatment.
              </p>
            </div>
          </div>

          <div className="border-t pt-8 text-center text-muted-foreground">
            <p className="text-sm">&copy; 2025 EyeCare AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
