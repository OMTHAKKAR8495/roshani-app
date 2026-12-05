import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Alert } from 'react-native';

export default function FacultyDashboard({ user, navigation }) {
  const [activeTab, setActiveTab] = useState('batches');

  const [batches, setBatches] = useState([
    { id: '1', name: 'Advanced CAD & BIM Batch A', time: 'Mon, Wed 10:00 AM', students: 35, room: 'Lab 101' },
    { id: '2', name: 'Mechanical Product Design & CATIA', time: 'Tue, Thu 02:00 PM', students: 28, room: 'Lab 103' },
  ]);

  const [submissions, setSubmissions] = useState([
    { id: '1', student: 'Rahul Sharma', task: 'Multi-Storey Reinforced Concrete Building Model', status: 'Submitted & Under Review' },
    { id: '2', student: 'Priya Patel', task: 'AutoCAD Mechanical Assembly Drawing', status: 'Submitted & Under Review' },
  ]);

  const handleGrade = (subId, grade) => {
    setSubmissions(submissions.map(s => s.id === subId ? { ...s, status: `Graded: ${grade}` } : s));
    Alert.alert('Evaluated', `Student assignment marked as ${grade}.`);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}><Text style={styles.avatarText}>{(user.name || 'F')[0]}</Text></View>
        <View style={{ flex: 1 }}>
          <Text style={styles.roleTag}>FACULTY / TRAINER PORTAL</Text>
          <Text style={styles.name}>{user.name || 'Technical Faculty'}</Text>
          <Text style={styles.sub}>Technology Park Roshani, Vadodara</Text>
        </View>
      </View>

      <View style={styles.kpiRow}>
        <View style={styles.kpi}><Text style={styles.kpiNum}>{batches.length}</Text><Text style={styles.kpiLabel}>Batches</Text></View>
        <View style={styles.kpi}><Text style={styles.kpiNum}>63</Text><Text style={styles.kpiLabel}>Students</Text></View>
        <View style={styles.kpi}><Text style={styles.kpiNum}>{submissions.filter(s => s.status.includes('Review')).length}</Text><Text style={styles.kpiLabel}>Pending Review</Text></View>
      </View>

      <View style={styles.tabRow}>
        <TouchableOpacity style={[styles.tab, activeTab === 'batches' && styles.tabActive]} onPress={() => setActiveTab('batches')}><Text style={[styles.tabText, activeTab === 'batches' && styles.tabTextActive]}>My Batches</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.tab, activeTab === 'submissions' && styles.tabActive]} onPress={() => setActiveTab('submissions')}><Text style={[styles.tabText, activeTab === 'submissions' && styles.tabTextActive]}>Student Submissions</Text></TouchableOpacity>
      </View>

      <View style={styles.body}>
        {activeTab === 'batches' ? (
          <View>
            <Text style={styles.sectionTitle}>Assigned Training Batches</Text>
            {batches.map(b => (
              <View key={b.id} style={styles.card}>
                <Text style={styles.cardTitle}>{b.name}</Text>
                <Text style={styles.meta}>🕒 {b.time} · 📍 {b.room}</Text>
                <Text style={styles.badge}>Enrolled Students: {b.students}</Text>
              </View>
            ))}
          </View>
        ) : (
          <View>
            <Text style={styles.sectionTitle}>Student Assignment Evaluations</Text>
            {submissions.map(s => (
              <View key={s.id} style={styles.card}>
                <Text style={styles.studentName}>👤 {s.student}</Text>
                <Text style={styles.cardTitle}>{s.task}</Text>
                <Text style={styles.meta}>Status: {s.status}</Text>
                {s.status.includes('Review') && (
                  <View style={styles.btnRow}>
                    <TouchableOpacity style={[styles.evalBtn, { backgroundColor: '#2E7D32' }]} onPress={() => handleGrade(s.id, 'A (Excellent)')}>
                      <Text style={styles.evalText}>Grade A</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.evalBtn, { backgroundColor: '#C96B50' }]} onPress={() => handleGrade(s.id, 'B (Good)')}>
                      <Text style={styles.evalText}>Grade B</Text>
                    </TouchableOpacity>
                  </View>
                )}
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
  header: { backgroundColor: '#18382B', padding: 20, paddingTop: 30, flexDirection: 'row', alignItems: 'center', gap: 14, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#C96B50', justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#FFF', fontSize: 22, fontWeight: '800' },
  roleTag: { color: '#C96B50', fontSize: 11, fontWeight: '800' },
  name: { color: '#FFF', fontSize: 20, fontWeight: '800' },
  sub: { color: '#E2F0D9', fontSize: 11 },
  kpiRow: { flexDirection: 'row', gap: 10, padding: 16 },
  kpi: { flex: 1, backgroundColor: '#FFF', padding: 12, borderRadius: 10, alignItems: 'center', elevation: 2 },
  kpiNum: { fontSize: 18, fontWeight: '800', color: '#18382B' },
  kpiLabel: { fontSize: 11, color: '#666', fontWeight: '600' },
  tabRow: { flexDirection: 'row', backgroundColor: '#E2E8F0', marginHorizontal: 16, borderRadius: 8, padding: 3 },
  tab: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 6 },
  tabActive: { backgroundColor: '#18382B' },
  tabText: { fontSize: 12, fontWeight: '700', color: '#444' },
  tabTextActive: { color: '#FFF' },
  body: { padding: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: '#18382B', marginBottom: 10 },
  card: { backgroundColor: '#FFF', padding: 14, borderRadius: 10, marginBottom: 10, elevation: 2 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: '#18382B', marginBottom: 4 },
  studentName: { fontSize: 13, fontWeight: '800', color: '#C96B50', marginBottom: 2 },
  meta: { color: '#666', fontSize: 12, marginBottom: 8 },
  badge: { alignSelf: 'flex-start', backgroundColor: '#EBF3F1', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, color: '#18382B', fontSize: 11, fontWeight: '700' },
  btnRow: { flexDirection: 'row', gap: 8, marginTop: 6 },
  evalBtn: { flex: 1, padding: 8, borderRadius: 6, alignItems: 'center' },
  evalText: { color: '#FFF', fontWeight: '700', fontSize: 12 },
  logout: { backgroundColor: '#FF4D4D', padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 20, marginBottom: 30 },
  logoutText: { color: '#FFF', fontWeight: '700', fontSize: 14 },
});
