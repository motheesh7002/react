import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LayoutWrapper from './components/layout/LayoutWrapper';
import RoleRouteGuard from './components/guards/RoleRouteGuard';

// Pages
import Login from './pages/Login';
import Unauthorized from './pages/Unauthorized';

// Admin Pages
import AdminDashboard from './pages/Admin/AdminDashboard';
import UserManagement from './pages/Admin/UserManagement';
import SystemConfig from './pages/Admin/SystemConfig';
import Branches from './pages/Admin/Branches';
import Reports from './pages/Admin/Reports';
import AuditLogs from './pages/Admin/AuditLogs';

// Librarian Pages
import CirculationDesk from './pages/Librarian/CirculationDesk';
import CatalogManager from './pages/Librarian/CatalogManager';
import InventoryAudit from './pages/Librarian/InventoryAudit';
import FinesManager from './pages/Librarian/FinesManager';
import HoldQueueManager from './pages/Librarian/HoldQueueManager';

// Student Pages
import StudentDashboard from './pages/Student/StudentDashboard';
import CatalogSearch from './pages/Student/CatalogSearch';
import DigitalLibrary from './pages/Student/DigitalLibrary';
import StudentFines from './pages/Student/StudentFines';
import Wishlist from './pages/Student/Wishlist';

// Faculty Pages
import FacultyDashboard from './pages/Faculty/FacultyDashboard';
import CourseReserves from './pages/Faculty/CourseReserves';
import PurchaseRequests from './pages/Faculty/PurchaseRequests';
import ILLRequests from './pages/Faculty/ILLRequests';

// Style
import './lms.css';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      <Route element={<LayoutWrapper />}>
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* ADMIN ROUTES */}
        <Route element={<RoleRouteGuard allowedRoles={['admin']} />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<UserManagement />} />
          <Route path="/admin/config" element={<SystemConfig />} />
          <Route path="/admin/branches" element={<Branches />} />
          <Route path="/admin/reports" element={<Reports />} />
          <Route path="/admin/logs" element={<AuditLogs />} />
        </Route>

        {/* LIBRARIAN ROUTES */}
        <Route element={<RoleRouteGuard allowedRoles={['librarian']} />}>
          <Route path="/librarian" element={<CirculationDesk />} />
          <Route path="/librarian/catalog" element={<CatalogManager />} />
          <Route path="/librarian/inventory" element={<InventoryAudit />} />
          <Route path="/librarian/fines" element={<FinesManager />} />
          <Route path="/librarian/holds" element={<HoldQueueManager />} />
        </Route>

        {/* STUDENT ROUTES */}
        <Route element={<RoleRouteGuard allowedRoles={['student']} />}>
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/student/search" element={<CatalogSearch />} />
          <Route path="/student/digital" element={<DigitalLibrary />} />
          <Route path="/student/fines" element={<StudentFines />} />
          <Route path="/student/wishlist" element={<Wishlist />} />
        </Route>

        {/* FACULTY ROUTES */}
        <Route element={<RoleRouteGuard allowedRoles={['faculty']} />}>
          <Route path="/faculty" element={<FacultyDashboard />} />
          <Route path="/faculty/reserves" element={<CourseReserves />} />
          <Route path="/faculty/procurement" element={<PurchaseRequests />} />
          <Route path="/faculty/ill" element={<ILLRequests />} />
          <Route path="/faculty/search" element={<CatalogSearch />} />
        </Route>
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
