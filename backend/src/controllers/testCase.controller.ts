import { testCaseService } from '../services/index.ts';
import ApiError from '../utils/ApiError.ts';
import catchAsyncWithAuth from '../utils/catchAsyncWithAuth.ts';
import pick from '../utils/pick.ts';
import httpStatus from 'http-status';

const generateTestCases = catchAsyncWithAuth(async (req, res) => {
    const { projectInfo, scenario } = req.body;
    const result = await testCaseService.generateTestCases(projectInfo, scenario);
    res.status(httpStatus.OK).send(result);
});

const createTestCaseSet = catchAsyncWithAuth(async (req, res) => {
    const { projectInfo, testCases } = req.body;
    const testCaseSetData = {
        ...projectInfo,
        userId: req.user.id,
        testCases
    };
    const testCaseSet = await testCaseService.createTestCaseSet(testCaseSetData);

    // Transform response to match API specification
    const response = {
        id: testCaseSet.id,
        projectInfo: {
            projectName: testCaseSet.projectName,
            moduleName: testCaseSet.moduleName,
            createdBy: testCaseSet.createdBy,
            date: testCaseSet.date,
            version: testCaseSet.version
        },
        testCases: testCaseSet.testCases,
        createdAt: testCaseSet.createdAt,
        updatedAt: testCaseSet.updatedAt
    };

    res.status(httpStatus.CREATED).send(response);
});

const getTestCaseSets = catchAsyncWithAuth(async (req, res) => {
    const filter = pick(req.validatedQuery, ['projectName', 'moduleName', 'createdBy']);
    // Add userId to filter to ensure users only see their own test case sets
    const filterWithUserId = { ...filter, userId: req.user.id };
    const options = pick(req.validatedQuery, ['sortBy', 'limit', 'page']);
    const result = await testCaseService.queryTestCaseSets(filterWithUserId, options);

    // Transform response to match API specification
    const transformedResult = result.map(testCaseSet => ({
        id: testCaseSet.id,
        projectInfo: {
            projectName: testCaseSet.projectName,
            moduleName: testCaseSet.moduleName,
            createdBy: testCaseSet.createdBy,
            date: testCaseSet.date,
            version: testCaseSet.version
        },
        testCases: testCaseSet.testCases,
        createdAt: testCaseSet.createdAt,
        updatedAt: testCaseSet.updatedAt
    }));

    res.send(transformedResult);
});

const getTestCaseSet = catchAsyncWithAuth(async (req, res) => {
    const testCaseSet = await testCaseService.getTestCaseSetById(req.params.id, req.user.id);
    if (!testCaseSet) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Test case set not found');
    }

    // Transform response to match API specification
    const response = {
        id: testCaseSet.id,
        projectInfo: {
            projectName: testCaseSet.projectName,
            moduleName: testCaseSet.moduleName,
            createdBy: testCaseSet.createdBy,
            date: testCaseSet.date,
            version: testCaseSet.version
        },
        testCases: testCaseSet.testCases,
        createdAt: testCaseSet.createdAt,
        updatedAt: testCaseSet.updatedAt
    };

    res.send(response);
});

const updateTestCaseSet = catchAsyncWithAuth(async (req, res) => {
    const { projectInfo, testCases } = req.body;
    const updateData = {
        ...projectInfo,
        testCases
    };
    const testCaseSet = await testCaseService.updateTestCaseSetById(req.params.id, req.user.id, updateData);

    if (!testCaseSet) {
        throw new ApiError(httpStatus.NOT_FOUND, 'Test case set not found');
    }

    // Transform response to match API specification
    const response = {
        id: testCaseSet.id,
        projectInfo: {
            projectName: testCaseSet.projectName,
            moduleName: testCaseSet.moduleName,
            createdBy: testCaseSet.createdBy,
            date: testCaseSet.date,
            version: testCaseSet.version
        },
        testCases: testCaseSet.testCases,
        createdAt: testCaseSet.createdAt,
        updatedAt: testCaseSet.updatedAt
    };

    res.send(response);
});

const deleteTestCaseSet = catchAsyncWithAuth(async (req, res) => {
    await testCaseService.deleteTestCaseSetById(req.params.id, req.user.id);
    res.status(httpStatus.NO_CONTENT).send();
});

export default {
    generateTestCases,
    createTestCaseSet,
    getTestCaseSets,
    getTestCaseSet,
    updateTestCaseSet,
    deleteTestCaseSet
};
