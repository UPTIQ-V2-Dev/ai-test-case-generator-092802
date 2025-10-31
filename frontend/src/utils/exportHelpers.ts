import { saveAs } from 'file-saver';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { TestCaseSet } from '../types/testCase';

export const downloadFile = (blob: Blob, filename: string) => {
    saveAs(blob, filename);
};

export const exportToExcel = (testCaseSet: TestCaseSet): Blob => {
    const workbook = XLSX.utils.book_new();

    // Project info sheet
    const projectData = [
        ['Project Name', testCaseSet.projectInfo.projectName],
        ['Module Name', testCaseSet.projectInfo.moduleName],
        ['Created By', testCaseSet.projectInfo.createdBy],
        ['Date', testCaseSet.projectInfo.date],
        ['Version', testCaseSet.projectInfo.version || '1.0'],
        [''],
        [
            'TEST CASE ID',
            'TEST SCENARIO',
            'TEST CASE',
            'PRE-CONDITION',
            'TEST STEPS',
            'TEST DATA',
            'EXPECTED RESULT',
            'POST CONDITION',
            'ACTUAL RESULT',
            'STATUS'
        ]
    ];

    // Add test cases
    testCaseSet.testCases.forEach(testCase => {
        projectData.push([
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

    const worksheet = XLSX.utils.aoa_to_sheet(projectData);

    // Set column widths
    const colWidths = [
        { wch: 15 }, // TEST CASE ID
        { wch: 25 }, // TEST SCENARIO
        { wch: 30 }, // TEST CASE
        { wch: 20 }, // PRE-CONDITION
        { wch: 30 }, // TEST STEPS
        { wch: 20 }, // TEST DATA
        { wch: 30 }, // EXPECTED RESULT
        { wch: 20 }, // POST CONDITION
        { wch: 15 }, // ACTUAL RESULT
        { wch: 10 } // STATUS
    ];
    worksheet['!cols'] = colWidths;

    XLSX.utils.book_append_sheet(workbook, worksheet, 'Test Cases');

    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    return new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
};

export const exportToPDF = (testCaseSet: TestCaseSet): Blob => {
    const doc = new jsPDF('l', 'pt', 'a4'); // Landscape orientation for better table fit

    // Add title
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('Test Case Document', 40, 40);

    // Add project info
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    let yPos = 70;
    doc.text(`Project Name: ${testCaseSet.projectInfo.projectName}`, 40, yPos);
    yPos += 20;
    doc.text(`Module Name: ${testCaseSet.projectInfo.moduleName}`, 40, yPos);
    yPos += 20;
    doc.text(`Created By: ${testCaseSet.projectInfo.createdBy}`, 40, yPos);
    yPos += 20;
    doc.text(`Date: ${testCaseSet.projectInfo.date}`, 40, yPos);
    yPos += 30;

    // Prepare table data
    const tableData = testCaseSet.testCases.map(testCase => [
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

    // Add table
    autoTable(doc, {
        head: [
            [
                'TEST CASE ID',
                'TEST SCENARIO',
                'TEST CASE',
                'PRE-CONDITION',
                'TEST STEPS',
                'TEST DATA',
                'EXPECTED RESULT',
                'POST CONDITION',
                'ACTUAL RESULT',
                'STATUS'
            ]
        ],
        body: tableData,
        startY: yPos,
        styles: {
            fontSize: 8,
            cellPadding: 4,
            overflow: 'linebreak',
            halign: 'left',
            valign: 'top'
        },
        headStyles: {
            fillColor: [30, 58, 138], // Blue background matching STM template
            textColor: 255,
            fontStyle: 'bold'
        },
        alternateRowStyles: {
            fillColor: [248, 250, 252] // Light gray for alternate rows
        },
        columnStyles: {
            0: { cellWidth: 60 }, // TEST CASE ID
            1: { cellWidth: 80 }, // TEST SCENARIO
            2: { cellWidth: 100 }, // TEST CASE
            3: { cellWidth: 70 }, // PRE-CONDITION
            4: { cellWidth: 100 }, // TEST STEPS
            5: { cellWidth: 70 }, // TEST DATA
            6: { cellWidth: 100 }, // EXPECTED RESULT
            7: { cellWidth: 70 }, // POST CONDITION
            8: { cellWidth: 60 }, // ACTUAL RESULT
            9: { cellWidth: 40 } // STATUS
        }
    });

    return new Blob([doc.output('blob')], { type: 'application/pdf' });
};

export const getFileName = (testCaseSet: TestCaseSet, format: 'excel' | 'pdf'): string => {
    const projectName = testCaseSet.projectInfo.projectName.replace(/\s+/g, '_');
    const moduleName = testCaseSet.projectInfo.moduleName.replace(/\s+/g, '_');
    const date = new Date().toISOString().split('T')[0];
    const extension = format === 'excel' ? 'xlsx' : 'pdf';

    return `TestCases_${projectName}_${moduleName}_${date}.${extension}`;
};
