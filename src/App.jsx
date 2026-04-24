import { useState } from 'react';
import ICDashboard from './pages/ICDashboard.jsx';
import ManagerView from './pages/ManagerView.jsx';

export default function App() {
  const [view, setView] = useState('ic');

  return (
    <div>
      <nav className="rail">
        <div className="rail-logo">Dev<span>Pulse</span></div>
        <div className="rail-nav">
          <button className={`rail-tab ${view === 'ic' ? 'active' : ''}`} onClick={() => setView('ic')}>
            Individual Contributor
          </button>
          <button className={`rail-tab ${view === 'manager' ? 'active' : ''}`} onClick={() => setView('manager')}>
            Manager View
          </button>
        </div>
      </nav>
      <div className="shell">
        {view === 'ic' ? <ICDashboard /> : <ManagerView />}
      </div>
    </div>
  );
}
