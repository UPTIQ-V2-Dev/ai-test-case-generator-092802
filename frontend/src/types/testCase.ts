export interface ProjectInfo {
    projectName: string;
    moduleName: string;
    createdBy: string;
    date: string;
    version?: string;
}

export interface TestCase {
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
    status?: 'PASS' | 'FAIL' | '';
}

export interface TestCaseSet {
    id: string;
    projectInfo: ProjectInfo;
    testCases: TestCase[];
    createdAt: string;
    updatedAt: string;
}

export interface GenerateTestCaseRequest {
    projectInfo: ProjectInfo;
    scenario: string;
}

export interface GenerateTestCaseResponse {
    testCases: TestCase[];
    success: boolean;
    message?: string;
}

export type ExportFormat = 'excel' | 'pdf';

export interface ExportRequest {
    testCaseSet: TestCaseSet;
    format: ExportFormat;
}
