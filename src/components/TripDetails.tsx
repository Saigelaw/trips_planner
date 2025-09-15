import React from 'react';

interface TripLog {
    log_date: string;
    driving_hrs: number;
    on_duty_hrs: number;
    off_duty_hrs: number;
    duty_status_changes: { time: string; status: string }[];
}

interface TripDetailsProps {
    trip: {
        current_location: string;
        pickup_location: string;
        dropoff_location: string;
        current_cycle_used_hrs: number;
        created_at: string;
        logs: TripLog[];
    };
}

const TripDetails: React.FC<TripDetailsProps> = ({ trip }) => {
    return (
        <div className="mt-8 p-6 bg-gray-50 rounded-lg shadow-inner">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Trip Details</h3>
            <div className="space-y-2 text-gray-700">
                <p><strong>From:</strong> {trip.pickup_location}</p>
                <p><strong>To:</strong> {trip.dropoff_location}</p>
                <p><strong>Initial Location:</strong> {trip.current_location}</p>
                <p><strong>Cycle Used Hours:</strong> {trip.current_cycle_used_hrs}</p>
                <p><strong>Planned On:</strong> {new Date(trip.created_at).toLocaleDateString()}</p>
            </div>

            <h4 className="text-lg font-semibold text-gray-800 mt-6 mb-3">Simulated Logs</h4>
            <div className="space-y-4">
                {trip.logs.map((log, index) => (
                    <div key={index} className="p-4 border border-gray-200 rounded-md bg-white">
                        <p className="font-medium text-gray-900">Log Date: {new Date(log.log_date).toLocaleDateString()}</p>
                        <ul className="list-disc list-inside mt-2 text-sm text-gray-600">
                            <li>Driving Hours: {log.driving_hrs}</li>
                            <li>On-Duty Hours: {log.on_duty_hrs}</li>
                            <li>Off-Duty Hours: {log.off_duty_hrs}</li>
                        </ul>
                        <p className="mt-2 text-xs text-gray-500">
                            Status Changes: {log.duty_status_changes.map(s => `${s.time} ${s.status}`).join(' | ')}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TripDetails;