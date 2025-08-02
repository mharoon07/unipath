'use client';

import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useRouter } from 'next/navigation';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FaEye, FaEyeSlash, FaUserPlus } from 'react-icons/fa';

const schema = yup.object().shape({
    name: yup.string().required('Name is required'),
    email: yup.string().email('Invalid email').required('Email is required'),
    phone: yup
        .string()
        .required('Phone number is required')
        .matches(/^[0-9]{10,15}$/, 'Invalid phone number'),
    password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
    confirmPassword: yup
        .string()
        .oneOf([yup.ref('password'), null], 'Passwords must match')
        .required('Confirm Password is required'),
});

const Register = () => {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    });

    useEffect(() => {
        AOS.init({ duration: 1000 });
    }, []);

    const onSubmit = async (data) => {
        try {
            const response = await fetch('/api/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: data.name,
                    email: data.email,
                    phone: data.phone,
                    password: data.password,
                    confirmPassword: data.confirmPassword,
                }),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || 'Registration failed');
            }

            setSuccess(result.message);
            setError('');
            setTimeout(() => router.push('/Signin'), 2000);
        } catch (err) {
            setError(err.message || 'An error occurred during registration');
            setSuccess('');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-300 p-4">
            <div className="max-w-md w-full bg-white rounded-xl shadow-md p-6 space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-800">Create Account</h2>
                    <FaUserPlus className="text-blue-600 text-2xl" />
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

                    <div data-aos="fade-up">
                        <label className="block text-gray-700 text-sm mb-1">Name</label>
                        <input
                            type="text"
                            {...register('name')}
                            className="w-full px-3 py-2 text-sm bg-gray-100 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
                    </div>
                    <div data-aos="fade-up">
                        <label className="block text-gray-700 text-sm mb-1">Email</label>
                        <input
                            type="email"
                            {...register('email')}
                            className="w-full px-3 py-2 text-sm bg-gray-100 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
                    </div>

                    {/* Phone */}
                    <div data-aos="fade-up">
                        <label className="block text-gray-700 text-sm mb-1">Phone Number</label>
                        <input
                            type="text"
                            {...register('phone')}
                            className="w-full px-3 py-2 text-sm bg-gray-100 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {errors.phone && <p className="text-red-500 text-xs">{errors.phone.message}</p>}
                    </div>

                    {/* Password */}
                    <div data-aos="fade-up">
                        <label className="block text-gray-700 text-sm mb-1">Password</label>
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                {...register('password')}
                                className="w-full px-3 py-2 text-sm bg-gray-100 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <div
                                className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </div>
                        </div>
                        {errors.password && <p className="text-red-500 text-xs">{errors.password.message}</p>}
                    </div>

                    {/* Confirm Password */}
                    <div data-aos="fade-up">
                        <label className="block text-gray-700 text-sm mb-1">Confirm Password</label>
                        <input
                            type="password"
                            {...register('confirmPassword')}
                            className="w-full px-3 py-2 text-sm bg-gray-100 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {errors.confirmPassword && <p className="text-red-500 text-xs">{errors.confirmPassword.message}</p>}
                    </div>

                    {/* Success/Error */}
                    {success && <p className="text-green-600 text-sm">{success}</p>}
                    {error && <p className="text-red-600 text-sm">{error}</p>}

                    {/* Submit */}
                    <div data-aos="fade-up">
                        <button
                            type="submit"
                            className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition duration-200"
                        >
                            Register
                        </button>
                    </div>
                </form>

                <p className="text-center text-sm text-gray-600">
                    Already have an account?{' '}
                    <span
                        className="text-blue-600 hover:underline cursor-pointer"
                        onClick={() => router.push('/Signin')}
                    >
                        Sign In
                    </span>
                </p>
            </div>
        </div>
    );
};

export default Register;
