import React, { useState } from 'react';
import Button from './Button';

interface LoginProps {
    onLoginSuccess: (userData: any) => void;
    onGoToSignup: () => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess, onGoToSignup }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const tokenUrl = 'http://127.0.0.1:8000/api/token/';

        try {
            const response = await fetch(tokenUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.detail || 'Invalid credentials. Please try again.');
            }

            const userData = await response.json();
            onLoginSuccess(userData);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-center text-red-600 mb-6">
                    Log in to Plan a Trip
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                        />
                    </div>
                    <Button type="submit" loading={loading}>
                        {loading ? 'Logging in...' : 'Log In'}
                    </Button>
                    {error && <p className="mt-4 text-center text-red-500">{error}</p>}
                </form>
                <div className="mt-6 text-center text-sm text-gray-600">
                    Don't have an account?{' '}
                    <button
                        type="button"
                        onClick={onGoToSignup}
                        className="text-indigo-600 hover:text-indigo-500 font-medium"
                    >
                        Sign up here
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;