import { useMutation } from '@tanstack/react-query';
import { generateTestCases } from '../services/testCaseService';
import { GenerateTestCaseRequest } from '../types/testCase';
import { toast } from 'sonner';

export const useTestCaseGeneration = () => {
    return useMutation({
        mutationFn: (request: GenerateTestCaseRequest) => generateTestCases(request),
        onSuccess: data => {
            if (data.success) {
                toast.success(`Generated ${data.testCases.length} test cases successfully`);
            } else {
                toast.error(data.message || 'Failed to generate test cases');
            }
        },
        onError: (error: Error) => {
            console.error('Test case generation error:', error);
            toast.error('Failed to generate test cases. Please try again.');
        }
    });
};
