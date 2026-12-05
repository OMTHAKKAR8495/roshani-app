import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Alert, Modal, TextInput } from 'react-native';

export default function StudentDashboard({ user, navigation }) {
  const [activeTab, setActiveTab] = useState('courses');
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [notes, setNotes] = useState('');

  const [enrolledCourses, setEnrolledCourses] = useState([
    { id: '1', title: 'Revit Architecture / Structure / MEP', progress: 0.85, status: 'In Progress', hours: '48/60 hrs' },
    { id: '2', title: 'Autodesk AutoCAD 2D & 3D', progress: 1.0, status: 'Completed', hours: '40/40 hrs' },
    { id: '3', title: 'Trimble Tekla Structures', progress: 0.45, status: 'In Progress', hours: '22/50 hrs' },
  ]);

  const [assignments, setAssignments] = useState([
    { id: '1', title: 'Multi-Storey Reinforced Concrete Building Model', deadline: 'Due Friday, 6:00 PM', status: 'Pending' },
    { id: '2', title: 'AutoCAD Mechanical Assembly Drawing', deadline: 'Submitted & Approved', status: 'Completed' },
  ]);

  const handleUploadSubmit = () => {
    if (!selectedAssignment) return;
    setAssignments(assignments.map(a => a.id === selectedAssignment.id ? { ...a, status: 'Submitted & Under Review' } : a));
    setModalVisible(false);
    setNotes('');
    Alert.alert('Success', 'Assignment uploaded successfully for faculty review!');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}><Text style={styles.avatarText}>{(user.name || 'S')[0]}</Text></View>
        <View style={{ flex: 1 }}>
          <Text style={styles.roleTag}>STUDENT PORTAL</Text>
          <Text style={styles.name}>{user.name || 'Student'}</Text>
          <Text style={styles.sub}>Batch: Advanced CAD &amp; BIM (2026)</Text>
        </View>
      </View>

      <View style={styles.kpiRow}>
        <View style={styles.kpi}><Text style={styles.kpiNum}>{enrolledCourses.length}</Text><Text style={styles.kpiLabel}>Courses</Text></View>
        <View style={styles.kpi}><Text style={styles.kpiNum}>94%</Text><Text style={styles.kpiLabel}>Attendance</Text></View>
        <View style={styles.kpi}><Text style={styles.kpiNum}>12</Text><Text style={styles.kpiLabel}>Tasks Done</Text></View>
      </View>

      <View style={styles.tabRow}>
        <TouchableOpacity style={[styles.tab, activeTab === 'courses' && styles.tabActive]} onPress={() => setActiveTab('courses')}><Text style={[styles.tabText, activeTab === 'courses' && styles.tabTextActive]}>My Courses</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.tab, activeTab === 'assignments' && styles.tabActive]} onPress={() => setActiveTab('assignments')}><Text style={[styles.tabText, activeTab === 'assignments' && styles.tabTextActive]}>Assignments</Text></TouchableOpacity>
      </View>

      <View style={styles.body}>
        {activeTab === 'courses' ? (
          <View>
            <Text style={styles.sectionTitle}>Enrolled Programmes</Text>
            {enrolledCourses.map(c => (
              <View key={c.id} style={styles.card}>
                <View style={styles.row}>
                  <Text style={styles.cardTitle}>{c.title}</Text>
                  <Text style={[styles.status, c.status === 'Completed' ? styles.green : styles.orange]}>{c.status}</Text>
                </View>
                <Text style={styles.meta}>Progress: {Math.round(c.progress * 100)}% · {c.hours}</Text>
                <View style={styles.barBg}><View style={[styles.barFill, { width: `${c.progress * 100}%` }]} /></View>
              </View>
            ))}
          </View>
        ) : (
          <View>
            <Text style={styles.sectionTitle}>Assignments &amp; Submissions</Text>
            {assignments.map(a => (
              <View key={a.id} style={styles.card}>
                <View style={styles.row}>
                  <Text style={styles.cardTitle}>{a.title}</Text>
                  <Text style={[styles.status, a.status.includes('Completed') || a.status.includes('Submitted') ? styles.green : styles.orange]}>{a.status}</Text>
                </View>
                <Text style={styles.meta}>{a.deadline}</Text>
                {a.status === 'Pending' && (
                  <TouchableOpacity style={styles.actionBtn} onPress={() => { setSelectedAssignment(a); setModalVisible(true); }}>
                    <Text style={styles.actionBtnText}>📤 Upload Completed Assignment</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </View>
        )}

        <TouchableOpacity style={styles.logout} onPress={() => navigation.replace('Home')}><Text style={styles.logoutText}>Log Out</Text></TouchableOpacity>
      </View>

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Upload Assignment</Text>
            <Text style={styles.modalSub}>{selectedAssignment?.title}</Text>
            <TextInput style={styles.input} placeholder="Enter file link or notes for faculty..." value={notes} onChangeText={setNotes} multiline numberOfLines={3} />
            <View style={styles.row}>
              <TouchableOpacity style={[styles.mBtn, { backgroundColor: '#E2E8F0' }]} onPress={() => setModalVisible(false)}><Text style={{ fontWeight: '700', color: '#444' }}>Cancel</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.mBtn, { backgroundColor: '#C96B50' }]} onPress={handleUploadSubmit}><Text style={{ fontWeight: '700', color: '#FFF' }}>Submit Work</Text></TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F0E4' },
  header: { backgroundColor: '#003B3B', padding: 20, paddingTop: 30, flexDirection: 'row', alignItems: 'center', gap: 14, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#C96B50', justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#FFF', fontSize: 22, fontWeight: '800' },
  roleTag: { color: '#C96B50', fontSize: 11, fontWeight: '800' },
  name: { color: '#FFF', fontSize: 20, fontWeight: '800' },
  sub: { color: '#E2F0D9', fontSize: 11 },
  kpiRow: { flexDirection: 'row', gap: 10, padding: 16 },
  kpi: { flex: 1, backgroundColor: '#FFF', padding: 12, borderRadius: 10, alignItems: 'center', elevation: 2 },
  kpiNum: { fontSize: 18, fontWeight: '800', color: '#003B3B' },
  kpiLabel: { fontSize: 11, color: '#666', fontWeight: '600' },
  tabRow: { flexDirection: 'row', backgroundColor: '#E2E8F0', marginHorizontal: 16, borderRadius: 8, padding: 3 },
  tab: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 6 },
  tabActive: { backgroundColor: '#003B3B' },
  tabText: { fontSize: 12, fontWeight: '700', color: '#444' },
  tabTextActive: { color: '#FFF' },
  body: { padding: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: '#003B3B', marginBottom: 10 },
  card: { backgroundColor: '#FFF', padding: 14, borderRadius: 10, marginBottom: 10, elevation: 2 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: '#003B3B', flex: 1, marginRight: 6 },
  meta: { color: '#666', fontSize: 12, marginBottom: 8 },
  status: { fontSize: 10, fontWeight: '800', textTransform: 'uppercase' },
  green: { color: '#2E7D32' },
  orange: { color: '#E65100' },
  barBg: { height: 5, backgroundColor: '#EEE', borderRadius: 3, overflow: 'hidden' },
  barFill: { height: '100%', backgroundColor: '#C96B50' },
  actionBtn: { backgroundColor: '#003B3B', padding: 8, borderRadius: 6, alignItems: 'center', marginTop: 6 },
  actionBtnText: { color: '#FFF', fontWeight: '700', fontSize: 12 },
  logout: { backgroundColor: '#FF4D4D', padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 20, marginBottom: 30 },
  logoutText: { color: '#FFF', fontWeight: '700', fontSize: 14 },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
  modalCard: { backgroundColor: '#FFF', padding: 20, borderRadius: 12 },
  modalTitle: { fontSize: 18, fontWeight: '800', color: '#003B3B', marginBottom: 4 },
  modalSub: { color: '#666', fontSize: 12, marginBottom: 14 },
  input: { borderWidth: 1, borderColor: '#DDD', borderRadius: 8, padding: 10, backgroundColor: '#FAFAFA', height: 70, textAlignVertical: 'top', marginBottom: 14 },
  mBtn: { flex: 1, padding: 10, borderRadius: 6, alignItems: 'center' },
});
