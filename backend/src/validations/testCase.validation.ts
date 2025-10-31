import Joi from 'joi';

const projectInfoSchema = Joi.object().keys({
    projectName: Joi.string().required(),
    moduleName: Joi.string().required(),
    createdBy: Joi.string().required(),
    date: Joi.string().required(),
    version: Joi.string()
});

const testCaseSchema = Joi.object().keys({
    id: Joi.string().required(),
    testCaseId: Joi.string().required(),
    testScenario: Joi.string().required(),
    testCase: Joi.string().required(),
    preCondition: Joi.string().required(),
    testSteps: Joi.array().items(Joi.string()).required(),
    testData: Joi.string().required(),
    expectedResult: Joi.string().required(),
    postCondition: Joi.string().required(),
    actualResult: Joi.string().allow(''),
    status: Joi.string().allow('')
});

const generateTestCases = {
    body: Joi.object().keys({
        projectInfo: projectInfoSchema.required(),
        scenario: Joi.string().required()
    })
};

const createTestCaseSet = {
    body: Joi.object().keys({
        projectInfo: projectInfoSchema.required(),
        testCases: Joi.array().items(testCaseSchema).required()
    })
};

const getTestCaseSets = {
    query: Joi.object().keys({
        projectName: Joi.string(),
        moduleName: Joi.string(),
        createdBy: Joi.string(),
        sortBy: Joi.string(),
        limit: Joi.number().integer(),
        page: Joi.number().integer()
    })
};

const getTestCaseSet = {
    params: Joi.object().keys({
        id: Joi.string().required()
    })
};

const updateTestCaseSet = {
    params: Joi.object().keys({
        id: Joi.string().required()
    }),
    body: Joi.object()
        .keys({
            projectInfo: projectInfoSchema,
            testCases: Joi.array().items(testCaseSchema)
        })
        .min(1)
};

const deleteTestCaseSet = {
    params: Joi.object().keys({
        id: Joi.string().required()
    })
};

export default {
    generateTestCases,
    createTestCaseSet,
    getTestCaseSets,
    getTestCaseSet,
    updateTestCaseSet,
    deleteTestCaseSet
};
