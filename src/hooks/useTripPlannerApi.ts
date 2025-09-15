import { useState } from 'react';

// Define the types for the API response and logs
interface TripLogData {
    log_date: string;
    driving_hrs: number;
    on_duty_hrs: number;
    off_duty_hrs: number;
    duty_status_changes: any[];
}

interface TripResponseData {
    id: number;
    current_location: string;
    pickup_location: string;
    dropoff_location: string;
    current_cycle_used_hrs: number;
    logs: TripLogData[];
}

interface ApiResult {
    loading: boolean;
    error: string | null;
    tripData: TripResponseData | null;
    planTrip: (formData: any, token: string) => Promise<void>;
}

export const useTripPlannerApi = (): ApiResult => {
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [tripData, setTripData] = useState<TripResponseData | null>(null);

    const apiUrl = import.meta.env.VITE_DJANGO_API_URL as string;

    const planTrip = async (formData: any, token: string) => {
        setLoading(true);
        setError(null);
        setTripData(null);

        try {
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`, // Use the dynamic token
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to fetch data from the server.');
            }

            const data: TripResponseData = await response.json();
            setTripData(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return { loading, error, tripData, planTrip };
};