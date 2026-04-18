import { Outlet } from 'react-router-dom';
import TopNav from './TopNav';

const AppShell = () => {
  return (
    <div className="flex flex-col h-screen overflow-hidden cms-bg">
      <TopNav />
      <main className="flex-1 overflow-y-auto overflow-x-hidden">
        <Outlet />
      </main>
    </div>
  );
};

export default AppShell;
