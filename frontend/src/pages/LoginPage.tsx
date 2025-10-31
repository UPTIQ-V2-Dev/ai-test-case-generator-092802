import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert } from '@/components/ui/alert';

import { authService } from '@/services/auth';
import type { LoginRequest } from '@/types/user';

export const LoginPage = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState<LoginRequest>({
        email: '',
        password: ''
    });
    const [formErrors, setFormErrors] = useState<Partial<LoginRequest>>({});

    const loginMutation = useMutation({
        mutationFn: authService.login,
        onSuccess: data => {
            toast.success('Login successful!');
            console.log('Login successful:', data);
            navigate('/');
        },
        onError: (error: any) => {
            console.error('Login error:', error);
            const errorMessage = error?.response?.data?.message || 'Invalid credentials. Please try again.';
            toast.error(errorMessage);
        }
    });

    const validateForm = (): boolean => {
        const errors: Partial<LoginRequest> = {};

        if (!formData.email) {
            errors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            errors.email = 'Please enter a valid email address';
        }

        if (!formData.password) {
            errors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            errors.password = 'Password must be at least 6 characters';
        }

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleInputChange = (field: keyof LoginRequest, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (formErrors[field]) {
            setFormErrors(prev => ({ ...prev, [field]: undefined }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        loginMutation.mutate(formData);
    };

    return (
        <div className='min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8'>
            <div className='max-w-md w-full space-y-8'>
                <Card>
                    <CardHeader className='text-center'>
                        <CardTitle className='text-2xl font-bold text-gray-900'>Sign in to your account</CardTitle>
                        <CardDescription>
                            Enter your email and password to access the AI Test Case Generator
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <form
                            onSubmit={handleSubmit}
                            className='space-y-6'
                        >
                            <div className='space-y-4'>
                                <div>
                                    <Label htmlFor='email'>Email address</Label>
                                    <Input
                                        id='email'
                                        name='email'
                                        type='email'
                                        autoComplete='email'
                                        required
                                        placeholder='Enter your email'
                                        value={formData.email}
                                        onChange={e => handleInputChange('email', e.target.value)}
                                        className={formErrors.email ? 'border-red-500' : ''}
                                    />
                                    {formErrors.email && (
                                        <p className='mt-1 text-sm text-red-600'>{formErrors.email}</p>
                                    )}
                                </div>

                                <div>
                                    <Label htmlFor='password'>Password</Label>
                                    <Input
                                        id='password'
                                        name='password'
                                        type='password'
                                        autoComplete='current-password'
                                        required
                                        placeholder='Enter your password'
                                        value={formData.password}
                                        onChange={e => handleInputChange('password', e.target.value)}
                                        className={formErrors.password ? 'border-red-500' : ''}
                                    />
                                    {formErrors.password && (
                                        <p className='mt-1 text-sm text-red-600'>{formErrors.password}</p>
                                    )}
                                </div>
                            </div>

                            {loginMutation.isError && (
                                <Alert className='border-red-200 bg-red-50'>
                                    <div className='text-red-800'>
                                        Failed to sign in. Please check your credentials and try again.
                                    </div>
                                </Alert>
                            )}

                            <Button
                                type='submit'
                                disabled={loginMutation.isPending}
                                className='w-full'
                                size='lg'
                            >
                                {loginMutation.isPending ? (
                                    <>
                                        <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                                        Signing in...
                                    </>
                                ) : (
                                    'Sign in'
                                )}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
