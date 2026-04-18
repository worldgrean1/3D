import { createBrowserRouter } from 'react-router-dom';
import AppShell from '../layout/AppShell';
import DashboardPage from '../pages/DashboardPage';
import ContentEditorPage from '../pages/ContentEditorPage';
import ContentStudioPage from '../pages/ContentStudioPage';
import CameraEnginePage from '../pages/CameraEnginePage';
import SceneMasterPage from '../pages/SceneMasterPage';
import AudioEnginePage from '../pages/AudioEnginePage';
import StudioPage from '../pages/StudioPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
        handle: { crumb: 'Dashboard', module: 'HOME' },
      },
      {
        path: 'content-editor',
        element: <ContentEditorPage />,
        handle: { crumb: 'Content Editor', module: 'CONTENT', subModule: 'EDITOR' },
      },
      {
        path: 'content-studio',
        element: <ContentStudioPage />,
        handle: { crumb: 'Content Studio', module: 'CONTENT', subModule: 'STUDIO' },
      },
      {
        path: 'camera-engine',
        element: <CameraEnginePage />,
        handle: { crumb: 'Camera Engine', module: 'PRODUCTION', subModule: 'INTELLIGENCE' },
      },
      {
        path: 'scene-master',
        element: <SceneMasterPage />,
        handle: { crumb: 'Scene Master', module: 'PRODUCTION', subModule: 'MATERIALS' },
      },
      {
        path: 'audio-engine',
        element: <AudioEnginePage />,
        handle: { crumb: 'Audio Engine', module: 'PRODUCTION', subModule: 'SPATIAL' },
      },
      {
        path: '3d-studio',
        element: <StudioPage />,
        handle: { crumb: '3D Studio', module: 'PRODUCTION', subModule: '3D PIPELINE' },
      },
    ],
  },
]);
