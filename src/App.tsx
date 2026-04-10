import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Layout from '@/components/Layout/Layout';
import Skeleton from '@/components/Skeleton/Skeleton';

const Dashboard = lazy(() => import('@/pages/Dashboard/Dashboard'));
const History = lazy(() => import('@/pages/History/History'));
const Compare = lazy(() => import('@/pages/Compare/Compare'));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const PageLoader = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
    <Skeleton variant="card" height={80} />
    <Skeleton variant="card" height={300} />
  </div>
);

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route
              index
              element={
                <Suspense fallback={<PageLoader />}>
                  <Dashboard />
                </Suspense>
              }
            />
            <Route
              path="history"
              element={
                <Suspense fallback={<PageLoader />}>
                  <History />
                </Suspense>
              }
            />
            <Route
              path="compare"
              element={
                <Suspense fallback={<PageLoader />}>
                  <Compare />
                </Suspense>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
