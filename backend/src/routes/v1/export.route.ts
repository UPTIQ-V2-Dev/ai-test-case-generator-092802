import { exportController } from '../../controllers/index.ts';
import auth from '../../middlewares/auth.ts';
import validate from '../../middlewares/validate.ts';
import { exportValidation } from '../../validations/index.ts';
import express from 'express';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Export
 *   description: Export management
 */

/**
 * @swagger
 * /api/export/excel:
 *   post:
 *     summary: Export test case set to Excel format
 *     description: Export a test case set to Excel (.xlsx) format with binary file response
 *     tags: [Export]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - testCaseSet
 *               - format
 *             properties:
 *               testCaseSet:
 *                 type: object
 *                 required:
 *                   - id
 *                   - projectInfo
 *                   - testCases
 *                 properties:
 *                   id:
 *                     type: string
 *                     description: Test case set ID
 *                   projectInfo:
 *                     type: object
 *                     required:
 *                       - projectName
 *                       - moduleName
 *                       - createdBy
 *                       - date
 *                     properties:
 *                       projectName:
 *                         type: string
 *                       moduleName:
 *                         type: string
 *                       createdBy:
 *                         type: string
 *                       date:
 *                         type: string
 *                       version:
 *                         type: string
 *                   testCases:
 *                     type: array
 *                     items:
 *                       type: object
 *                       properties:
 *                         id:
 *                           type: string
 *                         testCaseId:
 *                           type: string
 *                         testScenario:
 *                           type: string
 *                         testCase:
 *                           type: string
 *                         preCondition:
 *                           type: string
 *                         testSteps:
 *                           type: array
 *                           items:
 *                             type: string
 *                         testData:
 *                           type: string
 *                         expectedResult:
 *                           type: string
 *                         postCondition:
 *                           type: string
 *                         actualResult:
 *                           type: string
 *                         status:
 *                           type: string
 *               format:
 *                 type: string
 *                 enum: [excel]
 *                 description: Export format
 *           example:
 *             testCaseSet:
 *               id: "set-123"
 *               projectInfo:
 *                 projectName: "Gmail Application"
 *                 moduleName: "Login Module"
 *                 createdBy: "QA Tester"
 *                 date: "2025-10-31"
 *                 version: "1.0"
 *               testCases:
 *                 - id: "1"
 *                   testCaseId: "TC_LOGIN_001"
 *                   testScenario: "Verify login with valid credentials"
 *                   testCase: "Enter valid username and password"
 *                   preCondition: "User should have a valid Gmail account"
 *                   testSteps: ["Navigate to login page"]
 *                   testData: "Valid credentials"
 *                   expectedResult: "Successful login"
 *                   postCondition: "User logged in"
 *                   actualResult: ""
 *                   status: ""
 *             format: "excel"
 *     responses:
 *       "200":
 *         description: Excel file generated successfully
 *         content:
 *           application/vnd.openxmlformats-officedocument.spreadsheetml.sheet:
 *             schema:
 *               type: string
 *               format: binary
 *         headers:
 *           Content-Disposition:
 *             description: Attachment filename
 *             schema:
 *               type: string
 *       "400":
 *         $ref: '#/components/responses/BadRequest'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "500":
 *         $ref: '#/components/responses/InternalError'
 */
router.post('/excel', auth('exportTestCases'), validate(exportValidation.exportExcel), exportController.exportToExcel);

/**
 * @swagger
 * /api/export/pdf:
 *   post:
 *     summary: Export test case set to PDF format
 *     description: Export a test case set to PDF format with binary file response
 *     tags: [Export]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - testCaseSet
 *               - format
 *             properties:
 *               testCaseSet:
 *                 type: object
 *                 required:
 *                   - id
 *                   - projectInfo
 *                   - testCases
 *                 properties:
 *                   id:
 *                     type: string
 *                     description: Test case set ID
 *                   projectInfo:
 *                     type: object
 *                     required:
 *                       - projectName
 *                       - moduleName
 *                       - createdBy
 *                       - date
 *                     properties:
 *                       projectName:
 *                         type: string
 *                       moduleName:
 *                         type: string
 *                       createdBy:
 *                         type: string
 *                       date:
 *                         type: string
 *                       version:
 *                         type: string
 *                   testCases:
 *                     type: array
 *                     items:
 *                       type: object
 *                       properties:
 *                         id:
 *                           type: string
 *                         testCaseId:
 *                           type: string
 *                         testScenario:
 *                           type: string
 *                         testCase:
 *                           type: string
 *                         preCondition:
 *                           type: string
 *                         testSteps:
 *                           type: array
 *                           items:
 *                             type: string
 *                         testData:
 *                           type: string
 *                         expectedResult:
 *                           type: string
 *                         postCondition:
 *                           type: string
 *                         actualResult:
 *                           type: string
 *                         status:
 *                           type: string
 *               format:
 *                 type: string
 *                 enum: [pdf]
 *                 description: Export format
 *           example:
 *             testCaseSet:
 *               id: "set-123"
 *               projectInfo:
 *                 projectName: "Gmail Application"
 *                 moduleName: "Login Module"
 *                 createdBy: "QA Tester"
 *                 date: "2025-10-31"
 *                 version: "1.0"
 *               testCases:
 *                 - id: "1"
 *                   testCaseId: "TC_LOGIN_001"
 *                   testScenario: "Verify login with valid credentials"
 *                   testCase: "Enter valid username and password"
 *                   preCondition: "User should have a valid Gmail account"
 *                   testSteps: ["Navigate to login page"]
 *                   testData: "Valid credentials"
 *                   expectedResult: "Successful login"
 *                   postCondition: "User logged in"
 *                   actualResult: ""
 *                   status: ""
 *             format: "pdf"
 *     responses:
 *       "200":
 *         description: PDF file generated successfully
 *         content:
 *           application/pdf:
 *             schema:
 *               type: string
 *               format: binary
 *         headers:
 *           Content-Disposition:
 *             description: Attachment filename
 *             schema:
 *               type: string
 *       "400":
 *         $ref: '#/components/responses/BadRequest'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "500":
 *         $ref: '#/components/responses/InternalError'
 */
router.post('/pdf', auth('exportTestCases'), validate(exportValidation.exportPdf), exportController.exportToPdf);

export default router;
