import { api } from '../lib/api';
import { GenerateTestCaseRequest, GenerateTestCaseResponse, TestCaseSet, ExportRequest } from '../types/testCase';
import { mockTestCases, mockProjectInfo } from '../data/mockTestCases';

export const generateTestCases = async (request: GenerateTestCaseRequest): Promise<GenerateTestCaseResponse> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Generate mock test cases based on scenario
        const mockResponse: GenerateTestCaseResponse = {
            testCases: mockTestCases.map(tc => ({
                ...tc,
                testCaseId: tc.testCaseId.replace(
                    'LOGIN',
                    request.projectInfo.moduleName.toUpperCase().replace(' ', '_')
                )
            })),
            success: true,
            message: 'Test cases generated successfully'
        };

        return mockResponse;
    }

    const response = await api.post<GenerateTestCaseResponse>('/api/generate-test-cases', request);
    return response.data;
};

export const saveTestCaseSet = async (
    testCaseSet: Omit<TestCaseSet, 'id' | 'createdAt' | 'updatedAt'>
): Promise<TestCaseSet> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        const savedSet: TestCaseSet = {
            id: `set-${Date.now()}`,
            ...testCaseSet,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        return savedSet;
    }

    const response = await api.post<TestCaseSet>('/api/test-cases', testCaseSet);
    return response.data;
};

export const getTestCaseSets = async (): Promise<TestCaseSet[]> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        return [
            {
                id: 'set-001',
                projectInfo: mockProjectInfo,
                testCases: mockTestCases,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            }
        ];
    }

    const response = await api.get<TestCaseSet[]>('/api/test-cases');
    return response.data;
};

export const getTestCaseSetById = async (id: string): Promise<TestCaseSet> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        return {
            id,
            projectInfo: mockProjectInfo,
            testCases: mockTestCases,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
    }

    const response = await api.get<TestCaseSet>(`/api/test-cases/${id}`);
    return response.data;
};

export const updateTestCaseSet = async (id: string, testCaseSet: Partial<TestCaseSet>): Promise<TestCaseSet> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        return {
            id,
            projectInfo: mockProjectInfo,
            testCases: mockTestCases,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            ...testCaseSet
        };
    }

    const response = await api.put<TestCaseSet>(`/api/test-cases/${id}`, testCaseSet);
    return response.data;
};

export const deleteTestCaseSet = async (id: string): Promise<void> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));
        return;
    }

    await api.delete(`/api/test-cases/${id}`);
};

export const exportTestCases = async (request: ExportRequest): Promise<Blob> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        // Create mock blob for download
        const mockData = `Test Case Export - ${request.testCaseSet.projectInfo.projectName}`;
        return new Blob([mockData], {
            type:
                request.format === 'excel'
                    ? 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
                    : 'application/pdf'
        });
    }

    const response = await api.post(`/api/export/${request.format}`, request, {
        responseType: 'blob'
    });
    return response.data;
};
