import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    loading?: boolean;
    children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ loading, children, ...props }) => {
    return (
        <button
            {...props}
            disabled={loading}
            className={`w-full md:w-auto px-6 py-3 border border-transparent text-base font-medium rounded-md text-white ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'
                }`}
        >
            {children}
        </button>
    );
};

export default Button;