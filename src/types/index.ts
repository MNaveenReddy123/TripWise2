export interface Activity {
    place: string
    coordinates: number[]
    time: string
    description: string
}

export interface DayPlan {
    day: number
    theme: string
    activities: Activity[]
}

export interface TripPlan {
    destination: string
    days: DayPlan[]
}

export interface TripFormData {
    destination: string
    days: string
    budget: string
}

export interface MapMarker {
    position: number[] | [number, number]
    title: string
    description?: string
}

export interface Suggestion {
    display_name: string
    lat: string
    lon: string
}
