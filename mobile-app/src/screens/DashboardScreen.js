import React from 'react';
import StudentDashboard from './dashboards/StudentDashboard';
import FacultyDashboard from './dashboards/FacultyDashboard';
import AdminDashboard from './dashboards/AdminDashboard';

export default function DashboardScreen(props) {
  const route = props?.route || {};
  const params = route?.params || {};
  const user = params?.user || { name: 'User', role: 'student', email: 'student@roshani.net' };
  const navigation = props?.navigation || {};
  const role = String(user.role || 'student').toLowerCase().trim();

  if (role === 'admin') {
    return <AdminDashboard user={user} navigation={navigation} />;
  }
  if (role === 'faculty' || role === 'trainer') {
    return <FacultyDashboard user={user} navigation={navigation} />;
  }
  return <StudentDashboard user={user} navigation={navigation} />;
}
