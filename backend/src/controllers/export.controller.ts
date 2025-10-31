import { exportService } from '../services/index.ts';
import catchAsyncWithAuth from '../utils/catchAsyncWithAuth.ts';
import { Request, Response } from 'express';
import httpStatus from 'http-status';

/**
 * Export test case set to Excel
 */
const exportToExcel = catchAsyncWithAuth(async (req: Request, res: Response) => {
    const { testCaseSet } = req.body;

    const buffer = await exportService.generateExcel(testCaseSet);

    // Set appropriate headers for Excel file download
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', `attachment; filename="test-cases-${testCaseSet.id}.xlsx"`);
    res.setHeader('Content-Length', buffer.length);

    res.status(httpStatus.OK).send(buffer);
});

/**
 * Export test case set to PDF
 */
const exportToPdf = catchAsyncWithAuth(async (req: Request, res: Response) => {
    const { testCaseSet } = req.body;

    const buffer = await exportService.generatePDF(testCaseSet);

    // Set appropriate headers for PDF file download
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="test-cases-${testCaseSet.id}.pdf"`);
    res.setHeader('Content-Length', buffer.length);

    res.status(httpStatus.OK).send(buffer);
});

export default {
    exportToExcel,
    exportToPdf
};
