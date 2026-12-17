import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ProgressProvider } from './context/ProgressContext';
import { Layout } from './components/Layout';
import { OverviewPage } from './pages/OverviewPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { ChecklistPage } from './pages/ChecklistPage';
import { StudyPlanPage } from './pages/StudyPlanPage';
import { LabsAndCapstonePage } from './pages/LabsAndCapstonePage';
import { VersionsPage } from './pages/VersionsPage';
import { FullPrintGuidePage } from './pages/FullPrintGuidePage';

export function App() {
  return (
    <ProgressProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<OverviewPage />} />
            <Route path="roadmap" element={<RoadmapPage />} />
            <Route path="checklist" element={<ChecklistPage />} />
            <Route path="plan" element={<StudyPlanPage />} />
            <Route path="labs" element={<LabsAndCapstonePage />} />
            <Route path="versions" element={<VersionsPage />} />
            <Route path="full-guide" element={<FullPrintGuidePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </HashRouter>
    </ProgressProvider>
  );
}

export default App;
