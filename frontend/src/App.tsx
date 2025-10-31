import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import { DashboardPage } from './pages/DashboardPage';
import { LoginPage } from './pages/LoginPage';

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: 1,
            refetchOnWindowFocus: false
        }
    }
});

export const App = () => {
    return (
        <QueryClientProvider client={queryClient}>
            <Router>
                <div className='min-h-screen bg-gray-50'>
                    <Routes>
                        <Route
                            path='/login'
                            element={<LoginPage />}
                        />
                        <Route
                            path='/'
                            element={<DashboardPage />}
                        />
                    </Routes>
                    <Toaster
                        position='top-right'
                        richColors
                    />
                </div>
            </Router>
        </QueryClientProvider>
    );
};
