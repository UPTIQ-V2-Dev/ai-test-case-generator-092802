import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { TestCase } from '../../types/testCase';

interface TestCaseTableProps {
    testCases: TestCase[];
    title?: string;
}

export const TestCaseTable = ({ testCases, title = 'Generated Test Cases' }: TestCaseTableProps) => {
    if (testCases.length === 0) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle className='text-xl font-bold text-blue-900'>{title}</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className='text-center py-8 text-gray-500'>
                        No test cases generated yet. Fill in the project information and scenario description, then
                        click "Generate Test Cases".
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className='text-xl font-bold text-blue-900'>{title}</CardTitle>
            </CardHeader>
            <CardContent className='p-0'>
                <div className='overflow-x-auto'>
                    <Table>
                        <TableHeader>
                            <TableRow className='bg-blue-900 hover:bg-blue-900'>
                                <TableHead className='text-white font-bold text-center border-r border-blue-800 min-w-[120px]'>
                                    TEST CASE ID
                                </TableHead>
                                <TableHead className='text-white font-bold text-center border-r border-blue-800 min-w-[180px]'>
                                    TEST SCENARIO
                                </TableHead>
                                <TableHead className='text-white font-bold text-center border-r border-blue-800 min-w-[200px]'>
                                    TEST CASE
                                </TableHead>
                                <TableHead className='text-white font-bold text-center border-r border-blue-800 min-w-[150px]'>
                                    PRE-CONDITION
                                </TableHead>
                                <TableHead className='text-white font-bold text-center border-r border-blue-800 min-w-[200px]'>
                                    TEST STEPS
                                </TableHead>
                                <TableHead className='text-white font-bold text-center border-r border-blue-800 min-w-[150px]'>
                                    TEST DATA
                                </TableHead>
                                <TableHead className='text-white font-bold text-center border-r border-blue-800 min-w-[200px]'>
                                    EXPECTED RESULT
                                </TableHead>
                                <TableHead className='text-white font-bold text-center border-r border-blue-800 min-w-[150px]'>
                                    POST CONDITION
                                </TableHead>
                                <TableHead className='text-white font-bold text-center border-r border-blue-800 min-w-[120px]'>
                                    ACTUAL RESULT
                                </TableHead>
                                <TableHead className='text-white font-bold text-center min-w-[100px]'>STATUS</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {testCases.map((testCase, index) => (
                                <TableRow
                                    key={testCase.id}
                                    className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 border-b border-gray-200`}
                                >
                                    <TableCell className='border-r border-gray-200 font-semibold text-blue-900 text-center'>
                                        {testCase.testCaseId}
                                    </TableCell>
                                    <TableCell className='border-r border-gray-200 text-sm'>
                                        {testCase.testScenario}
                                    </TableCell>
                                    <TableCell className='border-r border-gray-200 text-sm'>
                                        {testCase.testCase}
                                    </TableCell>
                                    <TableCell className='border-r border-gray-200 text-sm'>
                                        {testCase.preCondition}
                                    </TableCell>
                                    <TableCell className='border-r border-gray-200 text-sm'>
                                        <div className='space-y-1'>
                                            {testCase.testSteps.map((step, stepIndex) => (
                                                <div
                                                    key={stepIndex}
                                                    className='flex gap-2'
                                                >
                                                    <span className='text-blue-600 font-medium'>{stepIndex + 1}.</span>
                                                    <span>{step}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </TableCell>
                                    <TableCell className='border-r border-gray-200 text-sm'>
                                        {testCase.testData}
                                    </TableCell>
                                    <TableCell className='border-r border-gray-200 text-sm'>
                                        {testCase.expectedResult}
                                    </TableCell>
                                    <TableCell className='border-r border-gray-200 text-sm'>
                                        {testCase.postCondition}
                                    </TableCell>
                                    <TableCell className='border-r border-gray-200 text-sm text-center text-gray-400'>
                                        {testCase.actualResult || '—'}
                                    </TableCell>
                                    <TableCell className='text-sm text-center text-gray-400'>
                                        {testCase.status || '—'}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    );
};
