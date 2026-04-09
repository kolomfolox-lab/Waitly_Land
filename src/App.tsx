import { Route, Routes } from 'react-router-dom';
import { LocaleProvider } from '@/context/LocaleContext';
import LandingPage from '@/pages/LandingPage.tsx';
import RequestDemoPage from '@/pages/RequestDemoPage.tsx';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/request-demo" element={<RequestDemoPage />} />
      <Route path="*" element={<LandingPage />} />
    </Routes>
  );
}

export default function App() {
  return (
    <LocaleProvider>
      <AppRoutes />
    </LocaleProvider>
  );
}
