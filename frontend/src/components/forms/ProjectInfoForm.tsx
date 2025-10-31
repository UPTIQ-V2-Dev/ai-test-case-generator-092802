import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form';
import { Input } from '../ui/input';
import { ProjectInfo } from '../../types/testCase';

const projectInfoSchema = z.object({
    projectName: z.string().min(1, 'Project name is required'),
    moduleName: z.string().min(1, 'Module name is required'),
    createdBy: z.string().min(1, 'Created by is required'),
    date: z.string().min(1, 'Date is required'),
    version: z.string().optional()
});

interface ProjectInfoFormProps {
    onSubmit: (data: ProjectInfo) => void;
    initialData?: ProjectInfo;
}

export const ProjectInfoForm = ({ onSubmit, initialData }: ProjectInfoFormProps) => {
    const form = useForm<ProjectInfo>({
        resolver: zodResolver(projectInfoSchema),
        defaultValues: initialData || {
            projectName: '',
            moduleName: '',
            createdBy: '',
            date: new Date().toISOString().split('T')[0],
            version: '1.0'
        }
    });

    const handleSubmit = (data: ProjectInfo) => {
        onSubmit(data);
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className='text-xl font-bold text-blue-900'>Project Information</CardTitle>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(handleSubmit)}
                        className='space-y-4'
                    >
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                            <FormField
                                control={form.control}
                                name='projectName'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className='font-semibold'>Project Name</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder='Enter project name'
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name='moduleName'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className='font-semibold'>Module Name</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder='Enter module name'
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                            <FormField
                                control={form.control}
                                name='createdBy'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className='font-semibold'>Created By</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder='Enter your name'
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name='date'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className='font-semibold'>Date</FormLabel>
                                        <FormControl>
                                            <Input
                                                type='date'
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name='version'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className='font-semibold'>Version</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder='1.0'
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
};
