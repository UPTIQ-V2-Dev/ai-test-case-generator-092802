import { useMutation } from '@tanstack/react-query';
import { generateTestCases } from '../services/testCaseService';
import { GenerateTestCaseRequest } from '../types/testCase';
import { toast } from 'sonner';

export const useTestCaseGeneration = () => {
    return useMutation({
        mutationFn: async (request: GenerateTestCaseRequest) => {
            try {
                console.log('Generating test cases with request:', request);
                const result = await generateTestCases(request);
                console.log('Test case generation result:', result);
                return result;
            } catch (error) {
                console.error('Error in mutationFn:', error);
                throw error;
            }
        },
        onSuccess: data => {
            console.log('Success callback called with:', data);
            if (data.success) {
                toast.success(`Generated ${data.testCases.length} test cases successfully`);
            } else {
                console.error('Service returned success=false:', data.message);
                toast.error(data.message || 'Failed to generate test cases');
            }
        },
        onError: (error: any) => {
            console.error('Test case generation error:', error);

            // More detailed error handling
            let errorMessage = 'Failed to generate test cases. Please try again.';

            if (error?.response?.data?.message) {
                errorMessage = error.response.data.message;
            } else if (error?.message) {
                errorMessage = error.message;
            } else if (typeof error === 'string') {
                errorMessage = error;
            }

            toast.error(errorMessage);
        }
    });
};
