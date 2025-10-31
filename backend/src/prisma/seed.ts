import { PrismaClient, Role } from '../generated/prisma/index.js';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting database seeding...');

    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 12);
    const admin = await prisma.user.upsert({
        where: { email: 'admin@example.com' },
        update: {},
        create: {
            email: 'admin@example.com',
            name: 'Admin',
            password: adminPassword,
            role: Role.ADMIN,
            isEmailVerified: true
        }
    });

    console.log('✅ Created admin user:', admin.email);

    // Create test user
    const userPassword = await bcrypt.hash('user123', 12);
    const user = await prisma.user.upsert({
        where: { email: 'user@example.com' },
        update: {},
        create: {
            email: 'user@example.com',
            name: 'Test User',
            password: userPassword,
            role: Role.USER,
            isEmailVerified: true
        }
    });

    console.log('✅ Created test user:', user.email);

    // Create sample test case set
    const testCaseSet = await prisma.testCaseSet.upsert({
        where: { id: 'sample-test-set-1' },
        update: {},
        create: {
            id: 'sample-test-set-1',
            projectName: 'Sample E-commerce Application',
            moduleName: 'User Authentication',
            createdBy: 'QA Engineer',
            date: '2025-10-31',
            version: '1.0',
            userId: user.id,
            testCases: {
                create: [
                    {
                        id: 'tc-1',
                        testCaseId: 'TC_AUTH_001',
                        testScenario: 'Verify successful login with valid credentials',
                        testCase: 'User should be able to login with valid email and password',
                        preCondition: 'User account exists and is active',
                        testSteps: JSON.stringify([
                            'Navigate to login page',
                            'Enter valid email address',
                            'Enter valid password',
                            'Click login button'
                        ]),
                        testData: 'Email: user@example.com, Password: ValidPass123!',
                        expectedResult: 'User is successfully logged in and redirected to dashboard',
                        postCondition: 'User session is created and user is authenticated',
                        actualResult: '',
                        status: ''
                    },
                    {
                        id: 'tc-2',
                        testCaseId: 'TC_AUTH_002',
                        testScenario: 'Verify login failure with invalid credentials',
                        testCase: 'User should not be able to login with invalid email or password',
                        preCondition: 'User is on the login page',
                        testSteps: JSON.stringify([
                            'Navigate to login page',
                            'Enter invalid email or password',
                            'Click login button',
                            'Verify error message is displayed'
                        ]),
                        testData: 'Email: invalid@example.com, Password: wrongpass',
                        expectedResult: 'Login fails and appropriate error message is displayed',
                        postCondition: 'User remains on login page, no session is created',
                        actualResult: '',
                        status: ''
                    }
                ]
            }
        }
    });

    console.log('✅ Created sample test case set:', testCaseSet.id);
}

main()
    .catch(e => {
        console.error('❌ Error during seeding:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
