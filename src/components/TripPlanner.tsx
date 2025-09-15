import React, { useState } from 'react';
import { useTripPlannerApi } from '../hooks/useTripPlannerApi';
import Button from './Button';

interface TripFormData {
    currentLocation: string;
    pickupLocation: string;
    dropoffLocation: string;
    currentCycleUsedHrs: number;
}

interface TripPlannerProps {
    authToken: string;
}

const TripPlanner: React.FC<TripPlannerProps> = ({ authToken }) => {
    const [formData, setFormData] = useState<TripFormData>({
        currentLocation: '',
        pickupLocation: '',
        dropoffLocation: '',
        currentCycleUsedHrs: 0,
    });

    const { loading, error, tripData, planTrip } = useTripPlannerApi();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: name === 'currentCycleUsedHrs' ? parseFloat(value) : value,
        }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        planTrip(formData, authToken); // Pass the token here
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">
                <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
                    Truck Trip Planner
                </h1>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Current Location</label>
                            <input
                                type="text"
                                name="currentLocation"
                                value={formData.currentLocation}
                                onChange={handleChange}
                                required
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Pickup Location</label>
                            <input
                                type="text"
                                name="pickupLocation"
                                value={formData.pickupLocation}
                                onChange={handleChange}
                                required
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Dropoff Location</label>
                            <input
                                type="text"
                                name="dropoffLocation"
                                value={formData.dropoffLocation}
                                onChange={handleChange}
                                required
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Current Cycle Used (Hrs)</label>
                            <input
                                type="number"
                                name="currentCycleUsedHrs"
                                value={formData.currentCycleUsedHrs}
                                onChange={handleChange}
                                required
                                min="0"
                                max="70"
                                step="0.5"
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            />
                        </div>
                    </div>

                    <div className="flex justify-center">
                        <Button type="submit" loading={loading}>
                            {loading ? 'Planning Trip...' : 'Plan Trip'}
                        </Button>
                    </div>
                </form>

                {loading && <p className="mt-6 text-center text-gray-500">Loading...</p>}
                {error && <p className="mt-6 text-center text-red-500">Error: {error}</p>}

                {tripData && (
                    <div className="mt-8 p-6 bg-gray-50 rounded-lg">
                        <h2 className="text-xl font-bold text-gray-800 mb-4">Trip Details</h2>
                        <pre className="text-sm bg-gray-200 p-4 rounded-md overflow-auto">
                            {JSON.stringify(tripData, null, 2)}
                        </pre>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TripPlanner;