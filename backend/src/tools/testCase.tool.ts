import { testCaseService } from '../services/index.ts';
import { MCPTool } from '../types/mcp.ts';
import pick from '../utils/pick.ts';
import { z } from 'zod';

const projectInfoSchema = z.object({
    projectName: z.string(),
    moduleName: z.string(),
    createdBy: z.string(),
    date: z.string(),
    version: z.string().optional()
});

const testCaseSchema = z.object({
    id: z.string(),
    testCaseId: z.string(),
    testScenario: z.string(),
    testCase: z.string(),
    preCondition: z.string(),
    testSteps: z.array(z.string()),
    testData: z.string(),
    expectedResult: z.string(),
    postCondition: z.string(),
    actualResult: z.string().optional(),
    status: z.string().optional(),
    createdAt: z.string(),
    updatedAt: z.string()
});

const testCaseSetSchema = z.object({
    id: z.string(),
    projectName: z.string(),
    moduleName: z.string(),
    createdBy: z.string(),
    date: z.string(),
    version: z.string().nullable(),
    createdAt: z.string(),
    updatedAt: z.string(),
    testCases: z.array(testCaseSchema)
});

const generateTestCasesTool: MCPTool = {
    id: 'testcase_generate',
    name: 'Generate Test Cases',
    description: 'Generate test cases using AI based on project info and scenario',
    inputSchema: z.object({
        projectInfo: projectInfoSchema,
        scenario: z.string().min(1)
    }),
    outputSchema: z.object({
        testCases: z.array(testCaseSchema),
        success: z.boolean(),
        message: z.string()
    }),
    fn: async (inputs: {
        projectInfo: {
            projectName: string;
            moduleName: string;
            createdBy: string;
            date: string;
            version?: string;
        };
        scenario: string;
    }) => {
        const result = await testCaseService.generateTestCases(inputs.projectInfo, inputs.scenario);
        return result;
    }
};

const createTestCaseSetTool: MCPTool = {
    id: 'testcase_create_set',
    name: 'Create Test Case Set',
    description: 'Create a new test case set with project info and test cases',
    inputSchema: z.object({
        projectName: z.string().min(1),
        moduleName: z.string().min(1),
        createdBy: z.string().min(1),
        date: z.string().min(1),
        version: z.string().optional(),
        userId: z.number().int(),
        testCases: z.array(
            z.object({
                id: z.string(),
                testCaseId: z.string(),
                testScenario: z.string(),
                testCase: z.string(),
                preCondition: z.string(),
                testSteps: z.array(z.string()),
                testData: z.string(),
                expectedResult: z.string(),
                postCondition: z.string(),
                actualResult: z.string().optional(),
                status: z.string().optional()
            })
        )
    }),
    outputSchema: testCaseSetSchema,
    fn: async (inputs: {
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
    }) => {
        const testCaseSet = await testCaseService.createTestCaseSet(inputs);
        return testCaseSet;
    }
};

const getTestCaseSetsTool: MCPTool = {
    id: 'testcase_get_all_sets',
    name: 'Get All Test Case Sets',
    description: 'Get all test case sets for a user with optional filters and pagination',
    inputSchema: z.object({
        userId: z.number().int(),
        projectName: z.string().optional(),
        moduleName: z.string().optional(),
        createdBy: z.string().optional(),
        sortBy: z.string().optional(),
        limit: z.number().int().optional(),
        page: z.number().int().optional()
    }),
    outputSchema: z.object({
        testCaseSets: z.array(testCaseSetSchema)
    }),
    fn: async (inputs: {
        userId: number;
        projectName?: string;
        moduleName?: string;
        createdBy?: string;
        sortBy?: string;
        limit?: number;
        page?: number;
    }) => {
        const { userId, ...filterOptions } = inputs;
        const filter = pick(filterOptions, ['projectName', 'moduleName', 'createdBy']);
        const filterWithUserId = { ...filter, userId };
        const options = pick(filterOptions, ['sortBy', 'limit', 'page']);
        const result = await testCaseService.queryTestCaseSets(filterWithUserId, options);
        return { testCaseSets: result };
    }
};

const getTestCaseSetTool: MCPTool = {
    id: 'testcase_get_set_by_id',
    name: 'Get Test Case Set By ID',
    description: 'Get a specific test case set by its ID',
    inputSchema: z.object({
        id: z.string().min(1),
        userId: z.number().int()
    }),
    outputSchema: testCaseSetSchema,
    fn: async (inputs: { id: string; userId: number }) => {
        const testCaseSet = await testCaseService.getTestCaseSetById(inputs.id, inputs.userId);
        if (!testCaseSet) {
            throw new Error('Test case set not found');
        }
        return testCaseSet;
    }
};

const updateTestCaseSetTool: MCPTool = {
    id: 'testcase_update_set',
    name: 'Update Test Case Set',
    description: 'Update a test case set by its ID',
    inputSchema: z.object({
        id: z.string().min(1),
        userId: z.number().int(),
        projectName: z.string().optional(),
        moduleName: z.string().optional(),
        createdBy: z.string().optional(),
        date: z.string().optional(),
        version: z.string().optional(),
        testCases: z
            .array(
                z.object({
                    id: z.string(),
                    testCaseId: z.string(),
                    testScenario: z.string(),
                    testCase: z.string(),
                    preCondition: z.string(),
                    testSteps: z.array(z.string()),
                    testData: z.string(),
                    expectedResult: z.string(),
                    postCondition: z.string(),
                    actualResult: z.string().optional(),
                    status: z.string().optional()
                })
            )
            .optional()
    }),
    outputSchema: testCaseSetSchema,
    fn: async (inputs: {
        id: string;
        userId: number;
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
    }) => {
        const { id, userId, ...updateData } = inputs;
        const testCaseSet = await testCaseService.updateTestCaseSetById(id, userId, updateData);
        if (!testCaseSet) {
            throw new Error('Test case set not found');
        }
        return testCaseSet;
    }
};

const deleteTestCaseSetTool: MCPTool = {
    id: 'testcase_delete_set',
    name: 'Delete Test Case Set',
    description: 'Delete a test case set by its ID',
    inputSchema: z.object({
        id: z.string().min(1),
        userId: z.number().int()
    }),
    outputSchema: z.object({
        success: z.boolean()
    }),
    fn: async (inputs: { id: string; userId: number }) => {
        await testCaseService.deleteTestCaseSetById(inputs.id, inputs.userId);
        return { success: true };
    }
};

export const testCaseTools: MCPTool[] = [
    generateTestCasesTool,
    createTestCaseSetTool,
    getTestCaseSetsTool,
    getTestCaseSetTool,
    updateTestCaseSetTool,
    deleteTestCaseSetTool
];
