import ApiError from '../utils/ApiError.ts';
import ExcelJS from 'exceljs';
import httpStatus from 'http-status';
import PDFDocument from 'pdfkit';

// Type definitions for test case set data structure
interface TestCase {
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
}

interface ProjectInfo {
    projectName: string;
    moduleName: string;
    createdBy: string;
    date: string;
    version?: string;
}

interface TestCaseSet {
    id: string;
    projectInfo: ProjectInfo;
    testCases: TestCase[];
}

/**
 * Generate Excel file for test case set
 * @param {TestCaseSet} testCaseSet
 * @returns {Promise<Buffer>}
 */
const generateExcel = async (testCaseSet: TestCaseSet): Promise<Buffer> => {
    try {
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Test Cases');

        // Set column headers
        const headers = [
            'Test Case ID',
            'Test Scenario',
            'Test Case',
            'Pre-Condition',
            'Test Steps',
            'Test Data',
            'Expected Result',
            'Post-Condition',
            'Actual Result',
            'Status'
        ];

        // Add headers to worksheet
        worksheet.addRow(headers);

        // Style headers
        const headerRow = worksheet.getRow(1);
        headerRow.font = { bold: true };
        headerRow.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FFE0E0E0' }
        };

        // Add project info section
        worksheet.insertRow(1, ['Project Information']);
        worksheet.insertRow(2, ['Project Name:', testCaseSet.projectInfo.projectName]);
        worksheet.insertRow(3, ['Module Name:', testCaseSet.projectInfo.moduleName]);
        worksheet.insertRow(4, ['Created By:', testCaseSet.projectInfo.createdBy]);
        worksheet.insertRow(5, ['Date:', testCaseSet.projectInfo.date]);
        if (testCaseSet.projectInfo.version) {
            worksheet.insertRow(6, ['Version:', testCaseSet.projectInfo.version]);
        }
        worksheet.insertRow(testCaseSet.projectInfo.version ? 7 : 6, []); // Empty row

        // Style project info
        const projectInfoRow = worksheet.getRow(1);
        projectInfoRow.font = { bold: true, size: 14 };
        projectInfoRow.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FF4A90E2' }
        };

        // Add test cases data
        testCaseSet.testCases.forEach(testCase => {
            worksheet.addRow([
                testCase.testCaseId,
                testCase.testScenario,
                testCase.testCase,
                testCase.preCondition,
                testCase.testSteps.join('\n'),
                testCase.testData,
                testCase.expectedResult,
                testCase.postCondition,
                testCase.actualResult || '',
                testCase.status || ''
            ]);
        });

        // Auto-fit columns
        worksheet.columns.forEach(column => {
            if (column.header && typeof column.header === 'string') {
                column.width = Math.max(
                    column.header.length,
                    15 // Minimum width
                );
            }
        });

        // Set text wrapping for all cells
        worksheet.eachRow(row => {
            row.eachCell(cell => {
                cell.alignment = { wrapText: true, vertical: 'top' };
            });
        });

        // Generate buffer
        const buffer = await workbook.xlsx.writeBuffer();
        return Buffer.from(buffer);
    } catch (error) {
        console.error('Error generating Excel:', error);
        throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'Failed to generate Excel file');
    }
};

/**
 * Generate PDF file for test case set
 * @param {TestCaseSet} testCaseSet
 * @returns {Promise<Buffer>}
 */
const generatePDF = async (testCaseSet: TestCaseSet): Promise<Buffer> => {
    return await new Promise<Buffer>((resolve, reject) => {
        try {
            const doc = new PDFDocument({ margin: 50, size: 'A4' });
            const chunks: Buffer[] = [];

            // Stream to collect PDF data
            doc.on('data', chunk => chunks.push(chunk));
            doc.on('end', () => resolve(Buffer.concat(chunks)));
            doc.on('error', reject);

            // Add title
            doc.fontSize(20).font('Helvetica-Bold');
            doc.text('Test Case Document', { align: 'center' });
            doc.moveDown(1);

            // Add project information
            doc.fontSize(16).font('Helvetica-Bold');
            doc.text('Project Information', { underline: true });
            doc.moveDown(0.5);

            doc.fontSize(12).font('Helvetica');
            doc.text(`Project Name: ${testCaseSet.projectInfo.projectName}`);
            doc.text(`Module Name: ${testCaseSet.projectInfo.moduleName}`);
            doc.text(`Created By: ${testCaseSet.projectInfo.createdBy}`);
            doc.text(`Date: ${testCaseSet.projectInfo.date}`);
            if (testCaseSet.projectInfo.version) {
                doc.text(`Version: ${testCaseSet.projectInfo.version}`);
            }
            doc.moveDown(1);

            // Add test cases
            doc.fontSize(16).font('Helvetica-Bold');
            doc.text('Test Cases', { underline: true });
            doc.moveDown(1);

            testCaseSet.testCases.forEach((testCase, index) => {
                // Check if we need a new page
                if (doc.y > 700) {
                    doc.addPage();
                }

                doc.fontSize(14).font('Helvetica-Bold');
                doc.text(`${index + 1}. ${testCase.testCaseId}`, { continued: false });
                doc.moveDown(0.5);

                doc.fontSize(11).font('Helvetica');

                // Test Scenario
                doc.font('Helvetica-Bold').text('Test Scenario: ', { continued: true });
                doc.font('Helvetica').text(testCase.testScenario);
                doc.moveDown(0.3);

                // Test Case
                doc.font('Helvetica-Bold').text('Test Case: ', { continued: true });
                doc.font('Helvetica').text(testCase.testCase);
                doc.moveDown(0.3);

                // Pre-Condition
                doc.font('Helvetica-Bold').text('Pre-Condition: ', { continued: true });
                doc.font('Helvetica').text(testCase.preCondition);
                doc.moveDown(0.3);

                // Test Steps
                doc.font('Helvetica-Bold').text('Test Steps:');
                testCase.testSteps.forEach((step, stepIndex) => {
                    doc.font('Helvetica').text(`${stepIndex + 1}. ${step}`, { indent: 20 });
                });
                doc.moveDown(0.3);

                // Test Data
                doc.font('Helvetica-Bold').text('Test Data: ', { continued: true });
                doc.font('Helvetica').text(testCase.testData);
                doc.moveDown(0.3);

                // Expected Result
                doc.font('Helvetica-Bold').text('Expected Result: ', { continued: true });
                doc.font('Helvetica').text(testCase.expectedResult);
                doc.moveDown(0.3);

                // Post-Condition
                doc.font('Helvetica-Bold').text('Post-Condition: ', { continued: true });
                doc.font('Helvetica').text(testCase.postCondition);
                doc.moveDown(0.3);

                // Actual Result (if exists)
                if (testCase.actualResult) {
                    doc.font('Helvetica-Bold').text('Actual Result: ', { continued: true });
                    doc.font('Helvetica').text(testCase.actualResult);
                    doc.moveDown(0.3);
                }

                // Status (if exists)
                if (testCase.status) {
                    doc.font('Helvetica-Bold').text('Status: ', { continued: true });
                    doc.font('Helvetica').text(testCase.status);
                    doc.moveDown(0.3);
                }

                doc.moveDown(1);

                // Add separator line
                if (index < testCaseSet.testCases.length - 1) {
                    doc.strokeColor('#ccc').lineWidth(1).moveTo(50, doc.y).lineTo(550, doc.y).stroke();
                    doc.moveDown(1);
                }
            });

            // Add footer with generation timestamp
            doc.fontSize(8).font('Helvetica');
            doc.text(`Generated on: ${new Date().toISOString()}`, 50, 750, { align: 'right' });

            doc.end();
        } catch (error) {
            console.error('Error generating PDF:', error);
            reject(new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'Failed to generate PDF file'));
        }
    });
};

export default {
    generateExcel,
    generatePDF
};
