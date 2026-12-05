import React from 'react';
import StudentDashboard from './dashboards/StudentDashboard';
import FacultyDashboard from './dashboards/FacultyDashboard';
import AdminDashboard from './dashboards/AdminDashboard';

export default function DashboardScreen({ route, navigation }) {
  const { user } = route.params || { user: { name: 'User', role: 'student', email: 'student@roshani.net' } };
  const role = String(user.role || 'student').toLowerCase().trim();

  if (role === 'admin') {
    return <AdminDashboard user={user} navigation={navigation} />;
  }
  if (role === 'faculty' || role === 'trainer') {
    return <FacultyDashboard user={user} navigation={navigation} />;
  }
  return <StudentDashboard user={user} navigation={navigation} />;
}
