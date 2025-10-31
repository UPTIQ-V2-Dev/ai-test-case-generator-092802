import { exportService } from '../services/index.ts';
import { MCPTool } from '../types/mcp.ts';
import { z } from 'zod';

// Shared schemas for test case data structures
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
    status: z.string().optional()
});

const testCaseSetSchema = z.object({
    id: z.string(),
    projectInfo: projectInfoSchema,
    testCases: z.array(testCaseSchema)
});

const exportExcelTool: MCPTool = {
    id: 'export_excel',
    name: 'Export Test Cases to Excel',
    description: 'Export a test case set to Excel (.xlsx) format',
    inputSchema: z.object({
        testCaseSet: testCaseSetSchema
    }),
    outputSchema: z.object({
        success: z.boolean(),
        fileSize: z.number(),
        filename: z.string(),
        message: z.string()
    }),
    fn: async (inputs: { testCaseSet: any }) => {
        const buffer = await exportService.generateExcel(inputs.testCaseSet);
        return {
            success: true,
            fileSize: buffer.length,
            filename: `test-cases-${inputs.testCaseSet.id}.xlsx`,
            message: 'Excel file generated successfully'
        };
    }
};

const exportPdfTool: MCPTool = {
    id: 'export_pdf',
    name: 'Export Test Cases to PDF',
    description: 'Export a test case set to PDF format',
    inputSchema: z.object({
        testCaseSet: testCaseSetSchema
    }),
    outputSchema: z.object({
        success: z.boolean(),
        fileSize: z.number(),
        filename: z.string(),
        message: z.string()
    }),
    fn: async (inputs: { testCaseSet: any }) => {
        const buffer = await exportService.generatePDF(inputs.testCaseSet);
        return {
            success: true,
            fileSize: buffer.length,
            filename: `test-cases-${inputs.testCaseSet.id}.pdf`,
            message: 'PDF file generated successfully'
        };
    }
};

export const exportTools: MCPTool[] = [exportExcelTool, exportPdfTool];
