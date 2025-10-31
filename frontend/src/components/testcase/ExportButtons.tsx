import { useState } from 'react';
import { Button } from '../ui/button';
import { Download, FileSpreadsheet, FileText } from 'lucide-react';
import { TestCaseSet, ExportFormat } from '../../types/testCase';
import { exportToExcel, exportToPDF, getFileName, downloadFile } from '../../utils/exportHelpers';
import { toast } from 'sonner';

interface ExportButtonsProps {
    testCaseSet: TestCaseSet;
    disabled?: boolean;
}

export const ExportButtons = ({ testCaseSet, disabled }: ExportButtonsProps) => {
    const [isExporting, setIsExporting] = useState<ExportFormat | null>(null);

    const handleExport = async (format: ExportFormat) => {
        if (!testCaseSet.testCases.length) {
            toast.error('No test cases to export');
            return;
        }

        setIsExporting(format);

        try {
            let blob: Blob;

            if (format === 'excel') {
                blob = exportToExcel(testCaseSet);
            } else {
                blob = exportToPDF(testCaseSet);
            }

            const filename = getFileName(testCaseSet, format);
            downloadFile(blob, filename);

            toast.success(`Test cases exported as ${format.toUpperCase()} successfully`);
        } catch (error) {
            console.error('Export error:', error);
            toast.error(`Failed to export as ${format.toUpperCase()}`);
        } finally {
            setIsExporting(null);
        }
    };

    const hasTestCases = testCaseSet.testCases.length > 0;

    return (
        <div className='flex flex-col sm:flex-row gap-3'>
            <Button
                onClick={() => handleExport('excel')}
                disabled={disabled || !hasTestCases || isExporting === 'excel'}
                className='bg-green-600 hover:bg-green-700 text-white'
                size='lg'
            >
                {isExporting === 'excel' ? (
                    <Download className='mr-2 h-4 w-4 animate-spin' />
                ) : (
                    <FileSpreadsheet className='mr-2 h-4 w-4' />
                )}
                {isExporting === 'excel' ? 'Exporting...' : 'Download as Excel'}
            </Button>

            <Button
                onClick={() => handleExport('pdf')}
                disabled={disabled || !hasTestCases || isExporting === 'pdf'}
                className='bg-red-600 hover:bg-red-700 text-white'
                size='lg'
            >
                {isExporting === 'pdf' ? (
                    <Download className='mr-2 h-4 w-4 animate-spin' />
                ) : (
                    <FileText className='mr-2 h-4 w-4' />
                )}
                {isExporting === 'pdf' ? 'Exporting...' : 'Download as PDF'}
            </Button>
        </div>
    );
};
