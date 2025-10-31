import { Button } from '../ui/button';
import { Bot, Loader2 } from 'lucide-react';

interface GenerateButtonProps {
    onClick: () => void;
    disabled?: boolean;
    loading?: boolean;
}

export const GenerateButton = ({ onClick, disabled, loading }: GenerateButtonProps) => {
    const handleClick = () => {
        console.log('GenerateButton clicked');
        onClick();
    };

    return (
        <Button
            onClick={handleClick}
            disabled={disabled || loading}
            size='lg'
            className='bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 text-lg'
        >
            {loading ? <Loader2 className='mr-2 h-5 w-5 animate-spin' /> : <Bot className='mr-2 h-5 w-5' />}
            {loading ? 'Generating Test Cases...' : 'Generate Test Cases'}
        </Button>
    );
};
