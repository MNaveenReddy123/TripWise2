"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import TripPlanner from "@/components/trip/TripPlanner"
import Itinerary from "@/components/trip/Itinerary"
import { Plane } from "lucide-react"
import { TripPlan, MapMarker, TripFormData, DayPlan, Activity } from "@/types"

// Dynamically import Map to avoid SSR issues with Leaflet
const Map = dynamic(() => import("@/components/map/Map"), {
    ssr: false,
    loading: () => (
        <div className="h-full w-full flex items-center justify-center bg-gray-100 rounded-lg">
            <p className="text-muted-foreground">Loading Map...</p>
        </div>
    ),
})

export default function Home() {
    const [plan, setPlan] = useState<TripPlan | null>(null)
    const [isLoading, setIsLoading] = useState(false)
    const [markers, setMarkers] = useState<MapMarker[]>([])
    const [error, setError] = useState<string | null>(null)

    const handlePlanTrip = async (data: TripFormData) => {
        setIsLoading(true)
        setPlan(null)
        setMarkers([])
        setError(null)

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            })

            if (!response.ok) {
                const errData = await response.json().catch(() => ({}))
                throw new Error(errData.error || "Failed to generate trip")
            }

            const result = await response.json()
            setPlan(result)

            // Extract markers from the plan
            const newMarkers = result.days.flatMap((day: DayPlan) =>
                day.activities.map((activity: Activity) => ({
                    position: activity.coordinates as [number, number],
                    title: activity.place,
                    description: activity.description,
                }))
            )
            setMarkers(newMarkers)
        } catch (error: any) {
            console.error("Error:", error)
            setError(error.message || "An error occurred")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <main className="flex min-h-screen flex-col lg:flex-row">
            {/* Left Panel - Planner & Itinerary */}
            <div className="w-full lg:w-1/2 p-4 lg:p-8 overflow-y-auto h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
                <div className="max-w-2xl mx-auto space-y-8">
                    <header className="text-center space-y-4 mb-12">
                        <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
                            <Plane className="h-8 w-8 text-primary" />
                        </div>
                        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
                            TripWiseAI
                        </h1>
                        <p className="text-lg text-gray-600">
                            Your AI-powered travel companion. Plan your perfect trip in seconds.
                        </p>
                    </header>

                    <TripPlanner onPlanTrip={handlePlanTrip} isLoading={isLoading} />

                    {error && (
                        <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-md">
                            {error}
                        </div>
                    )}

                    {plan && <Itinerary plan={plan} />}
                </div>
            </div>

            {/* Right Panel - Map */}
            <div className="w-full lg:w-1/2 h-[50vh] lg:h-screen sticky top-0">
                <Map
                    markers={markers as any} // Cast to any to avoid strict tuple check issues with Leaflet types
                    center={markers.length > 0 ? (markers[0].position as [number, number]) : [20, 0]}
                    zoom={markers.length > 0 ? 12 : 2}
                />
            </div>
        </main>
    )
}
