import { TestCase, TestCaseSet, ProjectInfo } from '../types/testCase';

export const mockProjectInfo: ProjectInfo = {
    projectName: 'Gmail Application',
    moduleName: 'Login Module',
    createdBy: 'QA Tester',
    date: new Date().toISOString().split('T')[0],
    version: '1.0'
};

export const mockTestCases: TestCase[] = [
    {
        id: '1',
        testCaseId: 'TC_LOGIN_001',
        testScenario: 'Verify login with valid credentials',
        testCase: 'Enter valid username and password and verify successful login',
        preCondition: 'User should have a valid Gmail account',
        testSteps: [
            'Navigate to Gmail login page',
            'Enter valid username in email field',
            'Enter valid password in password field',
            'Click on Sign In button'
        ],
        testData: 'Valid Username: test@gmail.com, Valid Password: Test@123',
        expectedResult: 'User should be logged in successfully and redirected to Gmail inbox',
        postCondition: 'User is logged in and Gmail inbox is displayed',
        actualResult: '',
        status: ''
    },
    {
        id: '2',
        testCaseId: 'TC_LOGIN_002',
        testScenario: 'Verify login with invalid username',
        testCase: 'Enter invalid username and valid password',
        preCondition: 'Gmail login page should be accessible',
        testSteps: [
            'Navigate to Gmail login page',
            'Enter invalid username in email field',
            'Enter valid password in password field',
            'Click on Sign In button'
        ],
        testData: 'Invalid Username: invalid@test.com, Valid Password: Test@123',
        expectedResult: 'Error message should be displayed: "Couldn\'t find your Google Account"',
        postCondition: 'User remains on login page with error message',
        actualResult: '',
        status: ''
    },
    {
        id: '3',
        testCaseId: 'TC_LOGIN_003',
        testScenario: 'Verify login with invalid password',
        testCase: 'Enter valid username and invalid password',
        preCondition: 'User should have a valid Gmail account',
        testSteps: [
            'Navigate to Gmail login page',
            'Enter valid username in email field',
            'Enter invalid password in password field',
            'Click on Sign In button'
        ],
        testData: 'Valid Username: test@gmail.com, Invalid Password: WrongPass123',
        expectedResult:
            'Error message should be displayed: "Wrong password. Try again or click Forgot password to reset it"',
        postCondition: 'User remains on password page with error message',
        actualResult: '',
        status: ''
    },
    {
        id: '4',
        testCaseId: 'TC_LOGIN_004',
        testScenario: 'Verify login with empty credentials',
        testCase: 'Leave username and password fields empty',
        preCondition: 'Gmail login page should be accessible',
        testSteps: ['Navigate to Gmail login page', 'Leave email field empty', 'Click on Next button'],
        testData: 'Empty Username and Password',
        expectedResult: 'Error message should be displayed: "Enter an email or phone number"',
        postCondition: 'User remains on login page with validation error',
        actualResult: '',
        status: ''
    }
];

export const mockTestCaseSet: TestCaseSet = {
    id: 'set-001',
    projectInfo: mockProjectInfo,
    testCases: mockTestCases,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
};
