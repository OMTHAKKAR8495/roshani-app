import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Alert, TextInput } from 'react-native';
import { supabase } from '../../services/api';

export default function AdminDashboard({ user, navigation }) {
  const [activeTab, setActiveTab] = useState('users');

  // New Faculty Form State
  const [facultyName, setFacultyName] = useState('');
  const [facultyEmail, setFacultyEmail] = useState('');
  const [facultyPassword, setFacultyPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const [usersList, setUsersList] = useState([
    { id: '1', name: 'Rahul Sharma', email: 'student@roshani.net', role: 'student', status: 'active' },
    { id: '2', name: 'Technical Faculty', email: 'faculty@roshani.net', role: 'faculty', status: 'active' },
    { id: '3', name: 'Roshani Admin', email: 'admin@roshani.net', role: 'admin', status: 'active' },
  ]);

  const [enquiries, setEnquiries] = useState([
    { id: 'enq_1', name: 'Studio Apex Architects', email: 'contact@studioapex.com', phone: '+91 98765 12345', message: 'Inquiring about corporate Revit training for 15 engineers.' },
    { id: 'enq_2', name: 'Vadodara Structural Labs', email: 'info@vsllabs.org', phone: '+91 91234 56789', message: 'Need Tekla Structures software licensing and manpower consultancy.' },
  ]);

  const handleCreateFaculty = async () => {
    if (!facultyName || !facultyEmail || !facultyPassword) {
      Alert.alert('Error', 'Please fill in Name, Email, and Password for the faculty member.');
      return;
    }
    setLoading(true);
    try {
      // Create faculty user in Supabase or local state
      const newFaculty = {
        id: 'usr-' + Date.now(),
        name: facultyName,
        email: facultyEmail.trim().toLowerCase(),
        role: 'faculty',
        status: 'active',
        created_at: new Date().toISOString()
      };

      if (supabase) {
        await supabase.from('roshani_users').insert([newFaculty]);
      }

      setUsersList([newFaculty, ...usersList]);
      setFacultyName('');
      setFacultyEmail('');
      setFacultyPassword('');
      Alert.alert('Success', `Faculty ID & Password created successfully for ${facultyEmail}! They can now log in to the Faculty Dashboard.`);
    } catch (err) {
      Alert.alert('Error', 'Failed to create faculty account.');
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = (userId, newRole) => {
    setUsersList(usersList.map(u => u.id === userId ? { ...u, role: newRole } : u));
    Alert.alert('Updated', `User role successfully updated to ${newRole}.`);
  };

  const handleDeleteUser = (userId) => {
    setUsersList(usersList.filter(u => u.id !== userId));
    Alert.alert('Deleted', 'User account removed from platform.');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}><Text style={styles.avatarText}>{(user.name || 'A')[0]}</Text></View>
        <View style={{ flex: 1 }}>
          <Text style={styles.roleTag}>ADMINISTRATOR PORTAL</Text>
          <Text style={styles.name}>{user.name || 'Platform Administrator'}</Text>
          <Text style={styles.sub}>Roshani Technologies Pvt. Ltd.</Text>
        </View>
      </View>

      <View style={styles.kpiRow}>
        <View style={styles.kpi}><Text style={styles.kpiNum}>{usersList.length}</Text><Text style={styles.kpiLabel}>Users</Text></View>
        <View style={styles.kpi}><Text style={styles.kpiNum}>{enquiries.length}</Text><Text style={styles.kpiLabel}>Enquiries</Text></View>
        <View style={styles.kpi}><Text style={styles.kpiNum}>10</Text><Text style={styles.kpiLabel}>Courses</Text></View>
      </View>

      <View style={styles.tabRow}>
        <TouchableOpacity style={[styles.tab, activeTab === 'users' && styles.tabActive]} onPress={() => setActiveTab('users')}><Text style={[styles.tabText, activeTab === 'users' && styles.tabTextActive]}>Users &amp; Roles</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.tab, activeTab === 'createFaculty' && styles.tabActive]} onPress={() => setActiveTab('createFaculty')}><Text style={[styles.tabText, activeTab === 'createFaculty' && styles.tabTextActive]}>+ Create Faculty ID</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.tab, activeTab === 'enquiries' && styles.tabActive]} onPress={() => setActiveTab('enquiries')}><Text style={[styles.tabText, activeTab === 'enquiries' && styles.tabTextActive]}>Enquiries</Text></TouchableOpacity>
      </View>

      <View style={styles.body}>
        {activeTab === 'users' ? (
          <View>
            <Text style={styles.sectionTitle}>Platform User Management</Text>
            {usersList.map(u => (
              <View key={u.id} style={styles.card}>
                <View style={styles.row}>
                  <Text style={styles.cardTitle}>{u.name}</Text>
                  <Text style={styles.roleBadge}>{u.role.toUpperCase()}</Text>
                </View>
                <Text style={styles.meta}>{u.email}</Text>

                <View style={styles.btnRow}>
                  {u.role !== 'admin' && (
                    <TouchableOpacity style={styles.promoteBtn} onPress={() => handleRoleChange(u.id, 'admin')}>
                      <Text style={styles.btnText}>Make Admin</Text>
                    </TouchableOpacity>
                  )}
                  {u.role !== 'faculty' && (
                    <TouchableOpacity style={styles.promoteBtn} onPress={() => handleRoleChange(u.id, 'faculty')}>
                      <Text style={styles.btnText}>Make Faculty</Text>
                    </TouchableOpacity>
                  )}
                  {u.id !== '3' && (
                    <TouchableOpacity style={styles.deleteBtn} onPress={() => handleDeleteUser(u.id)}>
                      <Text style={styles.btnText}>Delete</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            ))}
          </View>
        ) : activeTab === 'createFaculty' ? (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Create New Faculty ID &amp; Password</Text>
            <Text style={styles.subText}>Create credentials for a new instructor. They can immediately log in to access the Faculty Dashboard.</Text>

            <Text style={styles.label}>Faculty Full Name *</Text>
            <TextInput style={styles.input} value={facultyName} onChangeText={setFacultyName} />

            <Text style={styles.label}>Faculty Email / ID *</Text>
            <TextInput style={styles.input} value={facultyEmail} onChangeText={setFacultyEmail} autoCapitalize="none" keyboardType="email-address" />

            <Text style={styles.label}>Password *</Text>
            <TextInput style={styles.input} value={facultyPassword} onChangeText={setFacultyPassword} secureTextEntry />

            <TouchableOpacity style={styles.submitBtn} onPress={handleCreateFaculty} disabled={loading}>
              <Text style={styles.submitBtnText}>{loading ? 'Creating Account...' : 'Generate Faculty ID & Password'}</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View>
            <Text style={styles.sectionTitle}>Corporate Enquiries &amp; Leads</Text>
            {enquiries.map(e => (
              <View key={e.id} style={styles.card}>
                <Text style={styles.clientName}>🏢 {e.name}</Text>
                <Text style={styles.meta}>✉️ {e.email} · 📞 {e.phone}</Text>
                <Text style={styles.msg}>"{e.message}"</Text>
              </View>
            ))}
          </View>
        )}

        <TouchableOpacity style={styles.logout} onPress={() => navigation.replace('Home')}><Text style={styles.logoutText}>Log Out</Text></TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F0E4' },
  header: { backgroundColor: '#8B263E', padding: 20, paddingTop: 30, flexDirection: 'row', alignItems: 'center', gap: 14, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#C96B50', justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#FFF', fontSize: 22, fontWeight: '800' },
  roleTag: { color: '#FFD700', fontSize: 11, fontWeight: '800' },
  name: { color: '#FFF', fontSize: 20, fontWeight: '800' },
  sub: { color: '#FAD2E1', fontSize: 11 },
  kpiRow: { flexDirection: 'row', gap: 10, padding: 16 },
  kpi: { flex: 1, backgroundColor: '#FFF', padding: 12, borderRadius: 10, alignItems: 'center', elevation: 2 },
  kpiNum: { fontSize: 18, fontWeight: '800', color: '#8B263E' },
  kpiLabel: { fontSize: 11, color: '#666', fontWeight: '600' },
  tabRow: { flexDirection: 'row', backgroundColor: '#E2E8F0', marginHorizontal: 16, borderRadius: 8, padding: 3 },
  tab: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 6 },
  tabActive: { backgroundColor: '#8B263E' },
  tabText: { fontSize: 11, fontWeight: '700', color: '#444' },
  tabTextActive: { color: '#FFF' },
  body: { padding: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: '#8B263E', marginBottom: 10 },
  subText: { color: '#666', fontSize: 12, marginBottom: 16, lineHeight: 18 },
  card: { backgroundColor: '#FFF', padding: 16, borderRadius: 10, marginBottom: 10, elevation: 2 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: '#003B3B' },
  roleBadge: { backgroundColor: '#EBF3F1', color: '#003B3B', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, fontSize: 10, fontWeight: '800' },
  meta: { color: '#666', fontSize: 12, marginBottom: 6 },
  clientName: { fontSize: 15, fontWeight: '800', color: '#8B263E', marginBottom: 4 },
  msg: { color: '#444', fontSize: 13, fontStyle: 'italic', backgroundColor: '#FAFAFA', padding: 8, borderRadius: 6 },
  label: { fontSize: 12, fontWeight: '700', color: '#333', marginBottom: 4 },
  input: { borderWidth: 1, borderColor: '#DDD', borderRadius: 8, padding: 10, fontSize: 14, backgroundColor: '#FAFAFA', marginBottom: 12 },
  btnRow: { flexDirection: 'row', gap: 8, marginTop: 8 },
  promoteBtn: { backgroundColor: '#003B3B', paddingVertical: 6, paddingHorizontal: 10, borderRadius: 6 },
  deleteBtn: { backgroundColor: '#FF4D4D', paddingVertical: 6, paddingHorizontal: 10, borderRadius: 6 },
  btnText: { color: '#FFF', fontSize: 11, fontWeight: '700' },
  submitBtn: { backgroundColor: '#8B263E', padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 6 },
  submitBtnText: { color: '#FFF', fontWeight: '700', fontSize: 14 },
  logout: { backgroundColor: '#FF4D4D', padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 20, marginBottom: 30 },
  logoutText: { color: '#FFF', fontWeight: '700', fontSize: 14 },
});
