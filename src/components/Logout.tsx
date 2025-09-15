import React from 'react';
import Button from './Button';

interface LogoutProps {
    onLogout: () => void;
}

const Logout: React.FC<LogoutProps> = ({ onLogout }) => {
    return (
        <Button onClick={onLogout} type="button">
            Log Out
        </Button>
    );
};

export default Logout;