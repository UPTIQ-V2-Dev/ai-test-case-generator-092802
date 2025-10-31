import { useState, useEffect } from 'react';
import { ProjectInfoForm } from '../components/forms/ProjectInfoForm';
import { ScenarioInput } from '../components/forms/ScenarioInput';
import { TestCaseTable } from '../components/testcase/TestCaseTable';
import { GenerateButton } from '../components/testcase/GenerateButton';
import { ExportButtons } from '../components/testcase/ExportButtons';
import { useTestCaseGeneration } from '../hooks/useTestCaseGeneration';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ProjectInfo, TestCase, TestCaseSet } from '../types/testCase';
import { Card, CardContent } from '../components/ui/card';
import { Separator } from '../components/ui/separator';
import { toast } from 'sonner';

export const DashboardPage = () => {
    const [projectInfo, setProjectInfo] = useLocalStorage<ProjectInfo>('projectInfo', {
        projectName: '',
        moduleName: '',
        createdBy: '',
        date: new Date().toISOString().split('T')[0],
        version: '1.0'
    });

    const [scenario, setScenario] = useLocalStorage<string>('scenario', '');
    const [testCases, setTestCases] = useState<TestCase[]>([]);
    const [currentTestCaseSet, setCurrentTestCaseSet] = useState<TestCaseSet | null>(null);

    const generateMutation = useTestCaseGeneration();

    useEffect(() => {
        if (testCases.length > 0) {
            const testCaseSet: TestCaseSet = {
                id: `set-${Date.now()}`,
                projectInfo,
                testCases,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            setCurrentTestCaseSet(testCaseSet);
        }
    }, [testCases, projectInfo]);

    const handleProjectInfoSubmit = (data: ProjectInfo) => {
        setProjectInfo(data);
    };

    const handleGenerateTestCases = async () => {
        try {
            console.log('handleGenerateTestCases called');

            // Validate form data
            if (!projectInfo.projectName.trim()) {
                toast.error('Please enter a project name');
                return;
            }
            if (!projectInfo.moduleName.trim()) {
                toast.error('Please enter a module name');
                return;
            }
            if (!projectInfo.createdBy.trim()) {
                toast.error('Please enter your name');
                return;
            }
            if (!scenario.trim()) {
                toast.error('Please enter a test scenario description');
                return;
            }

            const request = {
                projectInfo,
                scenario: scenario.trim()
            };

            console.log('Making test case generation request:', request);

            const result = await generateMutation.mutateAsync(request);

            console.log('Received result:', result);

            if (result.success) {
                setTestCases(result.testCases);
                console.log('Test cases updated in state:', result.testCases);
            } else {
                console.error('Generation failed:', result.message);
                toast.error(result.message || 'Failed to generate test cases');
            }
        } catch (error) {
            console.error('Error in handleGenerateTestCases:', error);
            toast.error('An unexpected error occurred. Please try again.');
        }
    };

    const isFormValid =
        projectInfo.projectName.trim() &&
        projectInfo.moduleName.trim() &&
        projectInfo.createdBy.trim() &&
        scenario.trim();

    return (
        <div className='min-h-screen bg-gray-50 p-4'>
            <div className='max-w-7xl mx-auto space-y-6'>
                {/* Header */}
                <div className='text-center py-6'>
                    <h1 className='text-4xl font-bold text-blue-900 mb-2'>AI Test Case Generator</h1>
                    <p className='text-lg text-gray-600'>
                        Generate professional test cases using AI - SoftwareTestingMaterial Style
                    </p>
                </div>

                {/* Project Information Form */}
                <ProjectInfoForm
                    onSubmit={handleProjectInfoSubmit}
                    initialData={projectInfo}
                />

                {/* Scenario Input */}
                <ScenarioInput
                    value={scenario}
                    onChange={setScenario}
                />

                {/* Generate Button */}
                <Card>
                    <CardContent className='flex justify-center py-6'>
                        <GenerateButton
                            onClick={handleGenerateTestCases}
                            disabled={!isFormValid}
                            loading={generateMutation.isPending}
                        />
                    </CardContent>
                </Card>

                {/* Export Buttons */}
                {testCases.length > 0 && currentTestCaseSet && (
                    <Card>
                        <CardContent className='flex justify-center py-6'>
                            <ExportButtons testCaseSet={currentTestCaseSet} />
                        </CardContent>
                    </Card>
                )}

                {/* Generated Test Cases Table */}
                <TestCaseTable testCases={testCases} />

                {/* Footer */}
                <Separator />
                <div className='text-center py-4'>
                    <p className='text-sm text-gray-500'>AI Test Case Generator - Professional QA Testing Tool</p>
                </div>
            </div>
        </div>
    );
};
