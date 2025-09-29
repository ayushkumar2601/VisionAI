import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()

    if (!message) {
      return NextResponse.json({ error: "No message provided" }, { status: 400 })
    }

    // Create a specialized prompt for eye health assistance
    const systemPrompt = `You are an AI eye health assistant for EyeCare AI, a medical platform specializing in eye disease detection. Your role is to:

1. Provide general information about eye health, common conditions, and preventive care
2. Guide users on how to use the eye disease detection tool
3. Explain symptoms and when to seek professional medical care
4. Offer lifestyle tips for maintaining good eye health
5. Answer questions about the platform's features

Important guidelines:
- Always emphasize that you provide general information, not medical diagnosis
- Recommend consulting healthcare professionals for medical concerns
- Be supportive and informative while maintaining medical accuracy
- Keep responses concise but helpful (2-3 sentences typically)
- If asked about serious symptoms, always recommend immediate medical attention
- Guide users to use the detection tool for image analysis when appropriate

Common topics you can help with:
- Eye strain and digital eye fatigue
- Common eye conditions (dry eyes, conjunctivitis, etc.)
- Eye care tips and hygiene
- When to see an eye doctor
- How to use the detection tool
- Understanding detection results
- Preventive eye care measures

User message: "${message}"`

    const { text } = await generateText({
      model: "google/gemini-1.5-flash",
      prompt: systemPrompt,
      temperature: 0.7,
      maxTokens: 200,
    })

    return NextResponse.json({ response: text })
  } catch (error) {
    console.error("Chat API error:", error)
    return NextResponse.json(
      {
        response:
          "I'm experiencing technical difficulties right now. For immediate eye health concerns, please consult with a healthcare professional. You can also try using our eye detection tool or ask me again in a moment.",
      },
      { status: 200 },
    )
  }
}
