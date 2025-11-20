"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Loader2, MapPin, Calendar, Search } from "lucide-react"
import { TripFormData, Suggestion } from "@/types"

interface TripPlannerProps {
    onPlanTrip: (data: TripFormData) => void
    isLoading: boolean
}

export default function TripPlanner({ onPlanTrip, isLoading }: TripPlannerProps) {
    const [destination, setDestination] = useState("")
    const [days, setDays] = useState("")
    const [budget, setBudget] = useState("medium")
    const [suggestions, setSuggestions] = useState<Suggestion[]>([])
    const [showSuggestions, setShowSuggestions] = useState(false)

    const handleSearch = async (query: string) => {
        setDestination(query)
        if (query.length > 2) {
            try {
                const res = await fetch(
                    `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
                        query
                    )}`
                )
                const data = await res.json()
                setSuggestions(data)
                setShowSuggestions(true)
            } catch (error) {
                console.error("Error fetching suggestions:", error)
            }
        } else {
            setSuggestions([])
            setShowSuggestions(false)
        }
    }

    const handleSelectSuggestion = (suggestion: Suggestion) => {
        setDestination(suggestion.display_name)
        setShowSuggestions(false)
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        onPlanTrip({ destination, days, budget })
    }

    return (
        <Card className="w-full max-w-md mx-auto bg-white/90 backdrop-blur-sm shadow-xl border-0">
            <CardHeader>
                <CardTitle className="text-2xl font-bold text-primary">Plan Your Trip</CardTitle>
                <CardDescription>Enter your details to generate an AI itinerary</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2 relative">
                        <label className="text-sm font-medium">Destination</label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Where to?"
                                value={destination}
                                onChange={(e) => handleSearch(e.target.value)}
                                className="pl-9"
                                required
                            />
                        </div>
                        {showSuggestions && suggestions.length > 0 && (
                            <ul className="absolute z-50 w-full bg-white border rounded-md shadow-lg max-h-60 overflow-auto mt-1">
                                {suggestions.map((item: Suggestion, index: number) => (
                                    <li
                                        key={index}
                                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                                        onClick={() => handleSelectSuggestion(item)}
                                    >
                                        {item.display_name}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Duration (Days)</label>
                        <div className="relative">
                            <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="number"
                                placeholder="How many days?"
                                value={days}
                                onChange={(e) => setDays(e.target.value)}
                                className="pl-9"
                                min="1"
                                max="30"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Budget</label>
                        <select
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            value={budget}
                            onChange={(e) => setBudget(e.target.value)}
                        >
                            <option value="low">Budget-Friendly</option>
                            <option value="medium">Moderate</option>
                            <option value="high">Luxury</option>
                        </select>
                    </div>

                    <Button type="submit" className="w-full" disabled={isLoading}>
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Generating Plan...
                            </>
                        ) : (
                            <>
                                <Search className="mr-2 h-4 w-4" />
                                Plan Trip
                            </>
                        )}
                    </Button>
                </form>
            </CardContent>
        </Card>
    )
}
