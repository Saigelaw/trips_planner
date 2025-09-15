import React, { useState } from 'react';
import Button from './Button';
import TripPlannerForm from './TripPlannerForm';

interface DashboardProps {
    user: any;
    onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <header className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900">
                    Hello, {user.first_name}! 👋
                </h1>
                <Button onClick={onLogout}>Log Out</Button>
            </header>
            <TripPlannerForm />
        </div>
    );
};

export default Dashboard;