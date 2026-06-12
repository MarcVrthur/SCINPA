import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Landing from '@/pages/Landing';
import AdminShell from '@/layouts/AdminShell';
import FieldShell from '@/layouts/FieldShell';
import FieldApp from '@/pages/FieldApp';

import ProducersList from '@/pages/producers/ProducersList';
import ProducerDetail from '@/pages/producers/ProducerDetail';
import ProducerForm from '@/pages/producers/ProducerForm';

import Dashboard from '@/pages/Dashboard';
import ValidationQueue from '@/pages/validation/ValidationQueue';
import ParcellesList from '@/pages/parcelles/ParcellesList';
import ParcelleDetail from '@/pages/parcelles/ParcelleDetail';
import SurveysList from '@/pages/surveys/SurveysList';
import SurveyBuilder from '@/pages/surveys/SurveyBuilder';
import ExportsConfigurator from '@/pages/exports/ExportsConfigurator';
import Settings from '@/pages/settings/Settings';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        
        <Route path="/admin" element={<AdminShell />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          
          <Route path="validation" element={<ValidationQueue />} />
          <Route path="parcelles" element={<ParcellesList />} />
          <Route path="parcelles/:id" element={<ParcelleDetail />} />
          <Route path="surveys" element={<SurveysList />} />
          <Route path="surveys/builder" element={<SurveyBuilder />} />
          <Route path="exports" element={<ExportsConfigurator />} />
          <Route path="settings" element={<Settings />} />
          
          <Route path="producers" element={<ProducersList />} />
          <Route path="producers/new" element={<ProducerForm />} />
          <Route path="producers/:id" element={<ProducerDetail />} />
          <Route path="producers/:id/edit" element={<ProducerForm />} />

          <Route path="*" element={<div className="p-8 flex items-center justify-center h-full text-[var(--color-ink-700)]">Vue non implémentée dans ce prototype. Allez dans Producteurs ou Validation.</div>} />
        </Route>
        
        <Route path="/field" element={<FieldShell />}>
          <Route index element={<Navigate to="/field/missions" replace />} />
          <Route path="missions" element={<FieldApp />} />
          <Route path="*" element={<div className="p-4 flex h-full items-center justify-center text-center text-[var(--color-ink-700)]">Vue mobile non implémentée.</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
