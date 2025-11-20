import { google } from "@ai-sdk/google"
import { generateObject } from "ai"
import { z } from "zod"

export const maxDuration = 60

export async function POST(req: Request) {
    const { destination, days, budget } = await req.json()

    const schema = z.object({
        destination: z.string(),
        days: z.array(
            z.object({
                day: z.number(),
                theme: z.string(),
                activities: z.array(
                    z.object({
                        place: z.string(),
                        coordinates: z.array(z.number()).describe("Latitude and Longitude of the place"),
                        time: z.string(),
                        description: z.string(),
                    })
                ),
            })
        ),
    })

    try {
        console.log("Starting generation with model: gemini-2.0-flash")
        const result = await generateObject({
            model: google("gemini-2.0-flash"),
            schema,
            prompt: `Plan a ${days}-day trip to ${destination} with a ${budget} budget. 
      Provide a detailed itinerary with daily themes and activities. 
      For each activity, provide the exact coordinates as an array of 2 numbers [latitude, longitude] for mapping.
      Ensure the coordinates are accurate for the specific place.`,
        })
        console.log("Generation complete")

        return result.toJsonResponse()
    } catch (error: any) {
        console.error("Error generating trip:", error)
        return new Response(JSON.stringify({ error: error.message || "Failed to generate trip" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
        })
    }
}
