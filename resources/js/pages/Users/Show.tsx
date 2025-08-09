import React from 'react';
import { Head, Link } from '@inertiajs/react';
import SimpleLayout from '@/Layouts/SimpleLayout';

interface User {
    id: number;
    username: string;
    email: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
}

interface Props {
    user: User;
}

export default function Show({ user }: Props) {
    return (
        <SimpleLayout title="User Details">
            <Head title={`User: ${user.username}`} />

            <div className="py-12">
                <div className="max-w-2xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h1 className="text-2xl font-bold">User Details</h1>
                                <div className="space-x-2">
                                    <Link
                                        href={route('users.edit', user.id)}
                                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                                    >
                                        Edit
                                    </Link>
                                    <Link
                                        href={route('users.index')}
                                        className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
                                    >
                                        Back to List
                                    </Link>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">ID</label>
                                    <p className="mt-1 text-sm text-gray-900">{user.id}</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Username</label>
                                    <p className="mt-1 text-sm text-gray-900">{user.username}</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Email</label>
                                    <p className="mt-1 text-sm text-gray-900">{user.email}</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Email Verified</label>
                                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                        user.email_verified_at 
                                            ? 'bg-green-100 text-green-800' 
                                            : 'bg-red-100 text-red-800'
                                    }`}>
                                        {user.email_verified_at ? 'Verified' : 'Unverified'}
                                    </span>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Created At</label>
                                    <p className="mt-1 text-sm text-gray-900">
                                        {new Date(user.created_at).toLocaleDateString()}
                                    </p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Updated At</label>
                                    <p className="mt-1 text-sm text-gray-900">
                                        {new Date(user.updated_at).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </SimpleLayout>
    );
}