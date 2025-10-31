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

const testCaseSetSchema = Joi.object().keys({
    id: Joi.string().required(),
    projectInfo: projectInfoSchema.required(),
    testCases: Joi.array().items(testCaseSchema).required()
});

const exportExcel = {
    body: Joi.object().keys({
        testCaseSet: testCaseSetSchema.required(),
        format: Joi.string().valid('excel').required()
    })
};

const exportPdf = {
    body: Joi.object().keys({
        testCaseSet: testCaseSetSchema.required(),
        format: Joi.string().valid('pdf').required()
    })
};

export default {
    exportExcel,
    exportPdf
};
