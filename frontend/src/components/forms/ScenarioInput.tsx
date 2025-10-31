import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';

interface ScenarioInputProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}

export const ScenarioInput = ({ value, onChange, placeholder }: ScenarioInputProps) => {
    return (
        <Card>
            <CardHeader>
                <CardTitle className='text-xl font-bold text-blue-900'>Test Scenario Description</CardTitle>
            </CardHeader>
            <CardContent>
                <div className='space-y-2'>
                    <Label
                        htmlFor='scenario'
                        className='font-semibold'
                    >
                        Enter Feature Description or User Story
                    </Label>
                    <Textarea
                        id='scenario'
                        value={value}
                        onChange={e => onChange(e.target.value)}
                        placeholder={
                            placeholder ||
                            'Example: Verify Gmail login with valid and invalid credentials, including edge cases like empty fields, password reset, and account lockout scenarios.'
                        }
                        className='min-h-[120px] resize-y'
                        rows={6}
                    />
                    <p className='text-sm text-gray-600'>
                        Describe the feature, user story, or test scenario you want to generate test cases for. Be as
                        detailed as possible for better AI-generated test cases.
                    </p>
                </div>
            </CardContent>
        </Card>
    );
};
