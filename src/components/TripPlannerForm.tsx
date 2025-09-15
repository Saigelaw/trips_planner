import React, { useState } from 'react';
import Button from './Button';
import TripDetails from './TripDetails';

const TripPlannerForm: React.FC = () => {
    const [currentLocation, setCurrentLocation] = useState('');
    const [pickupLocation, setPickupLocation] = useState('');
    const [dropoffLocation, setDropoffLocation] = useState('');
    const [currentCycleUsedHrs, setCurrentCycleUsedHrs] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [tripData, setTripData] = useState<any>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setTripData(null);

        const tripPlannerUrl = 'http://127.0.0.1:8000/api/plan-trip/';
        const tokens = localStorage.getItem('tokens');
        const parsedTokens = tokens ? JSON.parse(tokens) : null;

        if (!parsedTokens || !parsedTokens.access) {
            setError('Authentication token not found. Please log in again.');
            setLoading(false);
            return;
        }

        const data = {
            current_location: currentLocation,
            pickup_location: pickupLocation,
            dropoff_location: dropoffLocation,
            current_cycle_used_hrs: parseFloat(currentCycleUsedHrs),
        };

        try {
            const response = await fetch(tripPlannerUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${parsedTokens.access}`,
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                const errorData = await response.json();
                const errorMessage = Object.values(errorData).flat().join(' ');
                throw new Error(errorMessage || 'Trip planning failed. Please check your data.');
            }

            const newTrip = await response.json();
            setTripData(newTrip);

        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Plan a New Trip</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Current Location</label>
                    <input
                        type="text"
                        value={currentLocation}
                        onChange={(e) => setCurrentLocation(e.target.value)}
                        required
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Pickup Location</label>
                    <input
                        type="text"
                        value={pickupLocation}
                        onChange={(e) => setPickupLocation(e.target.value)}
                        required
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Dropoff Location</label>
                    <input
                        type="text"
                        value={dropoffLocation}
                        onChange={(e) => setDropoffLocation(e.target.value)}
                        required
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Current Cycle Used Hours</label>
                    <input
                        type="number"
                        step="0.01"
                        value={currentCycleUsedHrs}
                        onChange={(e) => setCurrentCycleUsedHrs(e.target.value)}
                        required
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                    />
                </div>
                <Button type="submit" loading={loading}>
                    {loading ? 'Planning Trip...' : 'Plan Trip'}
                </Button>
                {error && <p className="mt-4 text-center text-red-500">{error}</p>}
            </form>
            {tripData && <TripDetails trip={tripData} />}
        </div>
    );
};

export default TripPlannerForm;