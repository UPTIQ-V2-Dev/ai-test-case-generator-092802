import prisma from '../client.ts';
import { TestCase, TestCaseSet } from '../generated/prisma/index.js';
import ApiError from '../utils/ApiError.ts';
import httpStatus from 'http-status';

/**
 * Create a test case set
 * @param {Object} testCaseSetData
 * @returns {Promise<TestCaseSet>}
 */
const createTestCaseSet = async (testCaseSetData: {
    projectName: string;
    moduleName: string;
    createdBy: string;
    date: string;
    version?: string;
    userId: number;
    testCases: {
        id: string;
        testCaseId: string;
        testScenario: string;
        testCase: string;
        preCondition: string;
        testSteps: string[];
        testData: string;
        expectedResult: string;
        postCondition: string;
        actualResult?: string;
        status?: string;
    }[];
}): Promise<TestCaseSet & { testCases: TestCase[] }> => {
    const { testCases, ...testCaseSetInfo } = testCaseSetData;

    // Convert testSteps array to JSON string for SQLite storage
    const testCasesForDb = testCases.map(tc => ({
        ...tc,
        testSteps: JSON.stringify(tc.testSteps)
    }));

    const result = await prisma.testCaseSet.create({
        data: {
            ...testCaseSetInfo,
            testCases: {
                create: testCasesForDb
            }
        },
        include: {
            testCases: true
        }
    });

    // Convert testSteps back to array for response
    return {
        ...result,
        testCases: result.testCases.map(tc => ({
            ...tc,
            testSteps: JSON.parse(tc.testSteps) as string[]
        }))
    } as any;
};

/**
 * Query test case sets
 * @param {Object} filter - Prisma filter
 * @param {Object} options - Query options
 * @param {string} [options.sortBy] - Sort option in the format: sortField:(desc|asc)
 * @param {number} [options.limit] - Maximum number of results per page (default = 10)
 * @param {number} [options.page] - Current page (default = 1)
 * @returns {Promise<TestCaseSet[]>}
 */
const queryTestCaseSets = async (
    filter: object,
    options: {
        limit?: number;
        page?: number;
        sortBy?: string;
        sortType?: 'asc' | 'desc';
    }
): Promise<(TestCaseSet & { testCases: TestCase[] })[]> => {
    const page = options.page ?? 1;
    const limit = options.limit ?? 10;
    const sortBy = options.sortBy;
    const sortType = options.sortType ?? 'desc';

    const testCaseSets = await prisma.testCaseSet.findMany({
        where: filter,
        include: {
            testCases: true
        },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: sortBy ? { [sortBy]: sortType } : { createdAt: 'desc' }
    });

    // Convert testSteps back to array for response
    return testCaseSets.map(set => ({
        ...set,
        testCases: set.testCases.map(tc => ({
            ...tc,
            testSteps: JSON.parse(tc.testSteps) as string[]
        }))
    })) as any;
};

/**
 * Get test case set by id
 * @param {string} id
 * @param {number} userId
 * @returns {Promise<TestCaseSet | null>}
 */
const getTestCaseSetById = async (
    id: string,
    userId?: number
): Promise<(TestCaseSet & { testCases: TestCase[] }) | null> => {
    const whereClause: any = { id };
    if (userId) {
        whereClause.userId = userId;
    }

    const result = await prisma.testCaseSet.findUnique({
        where: whereClause,
        include: {
            testCases: true
        }
    });

    if (!result) return null;

    // Convert testSteps back to array for response
    return {
        ...result,
        testCases: result.testCases.map(tc => ({
            ...tc,
            testSteps: JSON.parse(tc.testSteps) as string[]
        }))
    } as any;
};

/**
 * Update test case set by id
 * @param {string} testCaseSetId
 * @param {number} userId
 * @param {Object} updateBody
 * @returns {Promise<TestCaseSet>}
 */
const updateTestCaseSetById = async (
    testCaseSetId: string,
    userId: number,
    updateBody: {
        projectName?: string;
        moduleName?: string;
        createdBy?: string;
        date?: string;
        version?: string;
        testCases?: {
            id: string;
            testCaseId: string;
            testScenario: string;
            testCase: string;
            preCondition: string;
            testSteps: string[];
            testData: string;
            expectedResult: string;
            postCondition: string;
            actualResult?: string;
            status?: string;
        }[];
    }
): Promise<(TestCaseSet & { testCases: TestCase[] }) | null> => {
    const testCaseSet = await getTestCaseSetById(testCaseSetId, userId);
    if (!testCaseSet) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Test case set not found');
    }

    const { testCases, ...testCaseSetUpdate } = updateBody;

    // If testCases are provided, delete existing ones and create new ones
    if (testCases) {
        // Convert testSteps array to JSON string for SQLite storage
        const testCasesForDb = testCases.map(tc => ({
            ...tc,
            testSteps: JSON.stringify(tc.testSteps)
        }));

        const updatedTestCaseSet = await prisma.testCaseSet.update({
            where: { id: testCaseSetId },
            data: {
                ...testCaseSetUpdate,
                testCases: {
                    deleteMany: {},
                    create: testCasesForDb
                }
            },
            include: {
                testCases: true
            }
        });

        // Convert testSteps back to array for response
        return {
            ...updatedTestCaseSet,
            testCases: updatedTestCaseSet.testCases.map(tc => ({
                ...tc,
                testSteps: JSON.parse(tc.testSteps) as string[]
            }))
        } as any;
    } else {
        // Only update test case set info without touching test cases
        const updatedTestCaseSet = await prisma.testCaseSet.update({
            where: { id: testCaseSetId },
            data: testCaseSetUpdate,
            include: {
                testCases: true
            }
        });

        // Convert testSteps back to array for response
        return {
            ...updatedTestCaseSet,
            testCases: updatedTestCaseSet.testCases.map(tc => ({
                ...tc,
                testSteps: JSON.parse(tc.testSteps) as string[]
            }))
        } as any;
    }
};

/**
 * Delete test case set by id
 * @param {string} testCaseSetId
 * @param {number} userId
 * @returns {Promise<TestCaseSet>}
 */
const deleteTestCaseSetById = async (testCaseSetId: string, userId: number): Promise<TestCaseSet> => {
    const testCaseSet = await getTestCaseSetById(testCaseSetId, userId);
    if (!testCaseSet) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Test case set not found');
    }

    await prisma.testCaseSet.delete({
        where: {
            id: testCaseSetId,
            userId: userId
        }
    });
    return testCaseSet;
};

/**
 * Generate test cases using AI (mock implementation)
 * @param {Object} projectInfo
 * @param {string} scenario
 * @returns {Promise<Object>}
 */
const generateTestCases = async (
    projectInfo: {
        projectName: string;
        moduleName: string;
        createdBy: string;
        date: string;
        version?: string;
    },
    scenario: string
): Promise<{
    testCases: {
        id: string;
        testCaseId: string;
        testScenario: string;
        testCase: string;
        preCondition: string;
        testSteps: string[];
        testData: string;
        expectedResult: string;
        postCondition: string;
        actualResult: string;
        status: string;
    }[];
    success: boolean;
    message: string;
}> => {
    // Mock AI-generated test cases
    // In a real implementation, this would call an AI service
    await new Promise(resolve => setTimeout(resolve, 1)); // Simulate async operation
    const mockTestCases = [
        {
            id: '1',
            testCaseId: `TC_${projectInfo.moduleName.toUpperCase()}_001`,
            testScenario: `Verify ${scenario} with valid inputs`,
            testCase: `Test ${scenario} functionality with valid data`,
            preCondition: `${projectInfo.projectName} should be accessible and user should have appropriate permissions`,
            testSteps: [
                `Navigate to ${projectInfo.moduleName} section`,
                'Enter valid test data',
                'Perform the required action',
                'Verify the result'
            ],
            testData: 'Valid test data as per requirements',
            expectedResult: `${scenario} should work correctly and display expected results`,
            postCondition: `System should be in stable state after ${scenario}`,
            actualResult: '',
            status: ''
        },
        {
            id: '2',
            testCaseId: `TC_${projectInfo.moduleName.toUpperCase()}_002`,
            testScenario: `Verify ${scenario} with invalid inputs`,
            testCase: `Test ${scenario} functionality with invalid data`,
            preCondition: `${projectInfo.projectName} should be accessible`,
            testSteps: [
                `Navigate to ${projectInfo.moduleName} section`,
                'Enter invalid test data',
                'Attempt the required action',
                'Verify error handling'
            ],
            testData: 'Invalid test data to trigger error scenarios',
            expectedResult: 'Appropriate error messages should be displayed',
            postCondition: 'System should handle errors gracefully',
            actualResult: '',
            status: ''
        }
    ];

    return {
        testCases: mockTestCases,
        success: true,
        message: 'Test cases generated successfully'
    };
};

export default {
    createTestCaseSet,
    queryTestCaseSets,
    getTestCaseSetById,
    updateTestCaseSetById,
    deleteTestCaseSetById,
    generateTestCases
};
