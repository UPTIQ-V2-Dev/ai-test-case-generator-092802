import { testCaseController } from '../../controllers/index.ts';
import auth from '../../middlewares/auth.ts';
import validate from '../../middlewares/validate.ts';
import { testCaseValidation } from '../../validations/index.ts';
import express from 'express';

const router = express.Router();

// AI test case generation endpoint
router
    .route('/generate-test-cases')
    .post(
        auth('manageTestCases'),
        validate(testCaseValidation.generateTestCases),
        testCaseController.generateTestCases
    );

// CRUD operations for test case sets
router
    .route('/test-cases')
    .post(auth('manageTestCases'), validate(testCaseValidation.createTestCaseSet), testCaseController.createTestCaseSet)
    .get(auth('getTestCases'), validate(testCaseValidation.getTestCaseSets), testCaseController.getTestCaseSets);

router
    .route('/test-cases/:id')
    .get(auth('getTestCases'), validate(testCaseValidation.getTestCaseSet), testCaseController.getTestCaseSet)
    .put(auth('manageTestCases'), validate(testCaseValidation.updateTestCaseSet), testCaseController.updateTestCaseSet)
    .delete(
        auth('manageTestCases'),
        validate(testCaseValidation.deleteTestCaseSet),
        testCaseController.deleteTestCaseSet
    );

export default router;

/**
 * @swagger
 * tags:
 *   name: Test Cases
 *   description: Test case management and AI generation
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     ProjectInfo:
 *       type: object
 *       required:
 *         - projectName
 *         - moduleName
 *         - createdBy
 *         - date
 *       properties:
 *         projectName:
 *           type: string
 *         moduleName:
 *           type: string
 *         createdBy:
 *           type: string
 *         date:
 *           type: string
 *         version:
 *           type: string
 *       example:
 *         projectName: "Gmail Application"
 *         moduleName: "Login Module"
 *         createdBy: "QA Tester"
 *         date: "2025-10-31"
 *         version: "1.0"
 *     TestCase:
 *       type: object
 *       required:
 *         - id
 *         - testCaseId
 *         - testScenario
 *         - testCase
 *         - preCondition
 *         - testSteps
 *         - testData
 *         - expectedResult
 *         - postCondition
 *       properties:
 *         id:
 *           type: string
 *         testCaseId:
 *           type: string
 *         testScenario:
 *           type: string
 *         testCase:
 *           type: string
 *         preCondition:
 *           type: string
 *         testSteps:
 *           type: array
 *           items:
 *             type: string
 *         testData:
 *           type: string
 *         expectedResult:
 *           type: string
 *         postCondition:
 *           type: string
 *         actualResult:
 *           type: string
 *         status:
 *           type: string
 *       example:
 *         id: "1"
 *         testCaseId: "TC_LOGIN_001"
 *         testScenario: "Verify login with valid credentials"
 *         testCase: "Enter valid username and password"
 *         preCondition: "User should have a valid Gmail account"
 *         testSteps: ["Navigate to login page", "Enter credentials", "Click login"]
 *         testData: "Valid credentials"
 *         expectedResult: "Successful login"
 *         postCondition: "User logged in"
 *         actualResult: ""
 *         status: ""
 *     TestCaseSet:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         projectInfo:
 *           $ref: '#/components/schemas/ProjectInfo'
 *         testCases:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/TestCase'
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /test-cases/generate-test-cases:
 *   post:
 *     summary: Generate test cases using AI
 *     description: Generate test cases based on project info and scenario using AI
 *     tags: [Test Cases]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - projectInfo
 *               - scenario
 *             properties:
 *               projectInfo:
 *                 $ref: '#/components/schemas/ProjectInfo'
 *               scenario:
 *                 type: string
 *                 description: Test scenario description
 *             example:
 *               projectInfo:
 *                 projectName: "Gmail Application"
 *                 moduleName: "Login Module"
 *                 createdBy: "QA Tester"
 *                 date: "2025-10-31"
 *                 version: "1.0"
 *               scenario: "User login functionality testing"
 *     responses:
 *       "200":
 *         description: Test cases generated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 testCases:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/TestCase'
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       "400":
 *         $ref: '#/components/responses/ValidationError'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 */

/**
 * @swagger
 * /test-cases:
 *   post:
 *     summary: Create a test case set
 *     description: Save a new test case set with project info and test cases
 *     tags: [Test Cases]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - projectInfo
 *               - testCases
 *             properties:
 *               projectInfo:
 *                 $ref: '#/components/schemas/ProjectInfo'
 *               testCases:
 *                 type: array
 *                 items:
 *                   $ref: '#/components/schemas/TestCase'
 *     responses:
 *       "201":
 *         description: Created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TestCaseSet'
 *       "400":
 *         $ref: '#/components/responses/ValidationError'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *
 *   get:
 *     summary: Get all test case sets
 *     description: Retrieve all test case sets for the authenticated user
 *     tags: [Test Cases]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: projectName
 *         schema:
 *           type: string
 *         description: Filter by project name
 *       - in: query
 *         name: moduleName
 *         schema:
 *           type: string
 *         description: Filter by module name
 *       - in: query
 *         name: createdBy
 *         schema:
 *           type: string
 *         description: Filter by creator
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *         description: Sort by field
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *         default: 10
 *         description: Maximum number of results
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/TestCaseSet'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 */

/**
 * @swagger
 * /test-cases/{id}:
 *   get:
 *     summary: Get a test case set by ID
 *     description: Retrieve a specific test case set by its ID
 *     tags: [Test Cases]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Test case set ID
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TestCaseSet'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "404":
 *         $ref: '#/components/responses/NotFound'
 *
 *   put:
 *     summary: Update a test case set
 *     description: Update a specific test case set by its ID
 *     tags: [Test Cases]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Test case set ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               projectInfo:
 *                 $ref: '#/components/schemas/ProjectInfo'
 *               testCases:
 *                 type: array
 *                 items:
 *                   $ref: '#/components/schemas/TestCase'
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TestCaseSet'
 *       "400":
 *         $ref: '#/components/responses/ValidationError'
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "404":
 *         $ref: '#/components/responses/NotFound'
 *
 *   delete:
 *     summary: Delete a test case set
 *     description: Delete a specific test case set by its ID
 *     tags: [Test Cases]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Test case set ID
 *     responses:
 *       "204":
 *         description: No Content
 *       "401":
 *         $ref: '#/components/responses/Unauthorized'
 *       "404":
 *         $ref: '#/components/responses/NotFound'
 */
