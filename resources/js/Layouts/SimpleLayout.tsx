import React from 'react';
import { Head } from '@inertiajs/react';

interface Props {
    children: React.ReactNode;
    title?: string;
}

export default function SimpleLayout({ children, title }: Props) {
    return (
        <div className="min-h-screen bg-gray-100">
            {title && <Head title={title} />}
            
            {/* Simple Header */}
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <h1 className="text-xl font-semibold">User Management System</h1>
                        </div>
                        <div className="flex items-center space-x-4">
                            <a href="/" className="text-gray-500 hover:text-gray-700">Home</a>
                            <a href="/users" className="text-gray-500 hover:text-gray-700">Users</a>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main>
                {children}
            </main>
        </div>
    );
}