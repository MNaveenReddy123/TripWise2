"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TripPlan } from "@/types"

interface ItineraryProps {
    plan: TripPlan
}

export default function Itinerary({ plan }: ItineraryProps) {
    if (!plan) return null

    return (
        <div className="space-y-6 w-full max-w-2xl mx-auto mt-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Your Trip to {plan.destination}</h2>

            {plan.days.map((day, index) => (
                <Card key={index} className="bg-white/90 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm">
                                Day {day.day}
                            </span>
                            {day.theme}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {day.activities.map((activity, actIndex) => (
                                <div key={actIndex} className="flex gap-4 border-l-2 border-primary/20 pl-4 pb-4 last:pb-0">
                                    <div className="flex-1">
                                        <h4 className="font-semibold text-lg">{activity.place}</h4>
                                        <p className="text-sm text-muted-foreground mb-1">{activity.time}</p>
                                        <p className="text-gray-700">{activity.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}
