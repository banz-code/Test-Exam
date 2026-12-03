import React, { lazy, Suspense, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Login from './pages/Login';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import StudentHousing from './pages/StudentHousing';
import Prospectus from './pages/Prospectus';
import Privacy from './pages/Privacy';
import Grades from './pages/Grades';
import Registration from './pages/Registration';
import ClassSchedule from './pages/ClassSchedule';
import Fees from './pages/Fees';
import Announcements from './pages/Announcements';
import StudentInformation from './pages/StudentInformation';
import Evaluations from './pages/Evaluations';
import ErrorPage from './components/ErrorPage.jsx';

const SchoolFacilities = lazy(() => import('./pages/SchoolFacilities'));

const routerBasename = import.meta.env.BASE_URL === '/'
  ? undefined
  : import.meta.env.BASE_URL.replace(/\/$/, '');

const ProtectedRoute = ({ user, children }) => {
  const location = useLocation();
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children;
};

function App() {
  const [user, setUser] = useState(() => {
    const saved = sessionStorage.getItem('kaplag-session');
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogin = (userData) => {
    setUser(userData);
    sessionStorage.setItem('kaplag-session', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    sessionStorage.removeItem('kaplag-session');
  };

  return (
    <Router basename={routerBasename}>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login onLogin={handleLogin} />} />

        {/* Protected routes - all require authentication */}
        <Route element={<ProtectedRoute user={user}><Layout onLogout={handleLogout} /></ProtectedRoute>}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="registration" element={<Registration />} />
          <Route path="class-schedule" element={<ClassSchedule />} />
          <Route path="school-calendar" element={<Navigate to="/class-schedule" replace />} />
          <Route path="grades" element={<Grades />} />
          <Route path="fees" element={<Fees />} />
          <Route path="prospectus" element={<Prospectus />} />
          <Route path="announcements" element={<Announcements />} />
          <Route path="up-mail" element={<Navigate to="/student-information" replace />} />
          <Route path="student-information" element={<StudentInformation />} />
          <Route path="evaluations" element={<Evaluations />} />
          <Route
            path="school-facility"
            element={
              <Suspense fallback={<p role="status">Loading school facilities map...</p>}>
                <SchoolFacilities />
              </Suspense>
            }
          />
          <Route path="campus-facility" element={<Navigate to="/school-facility" replace />} />
          <Route path="college-facility" element={<Navigate to="/school-facility" replace />} />
          <Route path="student-housing" element={<StudentHousing />} />
          <Route path="privacy" element={<Privacy />} />
        </Route>

        <Route
          path="/error-page"
          element={
            <ProtectedRoute user={user}>
              <ErrorPage
                code="404"
                title="This page is out of the map"
                description="This is the KAPLAG error page preview. Use the menu or actions to return to the portal."
                authenticated
              />
            </ProtectedRoute>
          }
        />

        {/* Public catch-all */}
        <Route
          path="*"
          element={
            <ErrorPage
              code="404"
              title="This page is out of the map"
              description="The page may have moved, or the link you followed may be incorrect."
            />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;