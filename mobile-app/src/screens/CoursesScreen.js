import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { fetchContent } from '../services/api';

export default function CoursesScreen({ navigation }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');

  useEffect(() => {
    fetchContent().then((data) => {
      setCourses(data.courses || []);
      setLoading(false);
    });
  }, []);

  const filtered = courses.filter((c) => {
    const title = c.name || c.title || '';
    const desc = c.description || c.desc || '';
    const cat = c.category || '';
    const matchesSearch = title.toLowerCase().includes(search.toLowerCase()) || desc.toLowerCase().includes(search.toLowerCase());
    const matchesCat = selectedCat === 'All' || cat.toLowerCase().includes(selectedCat.toLowerCase());
    return matchesSearch && matchesCat;
  });

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#C96B50" />
        <Text style={styles.loadingText}>Loading courses from database...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Professional Courses Catalogue</Text>
      <Text style={styles.headerSubtitle}>Technical programmes fetched dynamically from backend &amp; database.</Text>

      <TextInput
        style={styles.searchBox}
        placeholder="Search courses..."
        value={search}
        onChangeText={setSearch}
      />

      <View style={styles.filterRow}>
        {['All', 'AEC', 'Mechanical'].map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.filterBtn, selectedCat === cat && styles.filterBtnActive]}
            onPress={() => setSelectedCat(cat)}
          >
            <Text style={[styles.filterText, selectedCat === cat && styles.filterTextActive]}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item, idx) => item.slug || item.id || String(idx)}
        renderItem={({ item }) => (
          <View style={styles.courseCard}>
            <View style={styles.badge}><Text style={styles.badgeText}>{item.category || 'Professional Training'}</Text></View>
            <Text style={styles.courseTitle}>{item.name || item.title}</Text>
            <Text style={styles.courseDesc}>{item.description || item.desc}</Text>
            <View style={styles.footerRow}>
              <Text style={styles.duration}>⏱ {item.duration || 'Flexible'}</Text>
              <TouchableOpacity style={styles.enquireBtn} onPress={() => navigation.navigate('Enquiry')}>
                <Text style={styles.enquireBtnText}>Enquire Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F0E4', padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F6F0E4' },
  loadingText: { marginTop: 10, color: '#003B3B', fontWeight: '600' },
  headerTitle: { fontSize: 24, fontWeight: '800', color: '#003B3B', marginTop: 10, marginBottom: 4 },
  headerSubtitle: { color: '#666666', fontSize: 13, marginBottom: 14 },
  searchBox: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DDDDDD', borderRadius: 10, padding: 12, fontSize: 14, marginBottom: 12 },
  filterRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  filterBtn: { paddingVertical: 6, paddingHorizontal: 14, borderRadius: 20, backgroundColor: '#E2E8F0' },
  filterBtnActive: { backgroundColor: '#003B3B' },
  filterText: { fontSize: 12, fontWeight: '700', color: '#444444' },
  filterTextActive: { color: '#FFFFFF' },
  list: { paddingBottom: 24 },
  courseCard: { backgroundColor: '#FFFFFF', padding: 16, borderRadius: 14, marginBottom: 14, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 3, elevation: 2 },
  badge: { alignSelf: 'flex-start', backgroundColor: '#EBF3F1', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, marginBottom: 8 },
  badgeText: { color: '#003B3B', fontSize: 11, fontWeight: '700' },
  courseTitle: { fontSize: 18, fontWeight: '700', color: '#003B3B', marginBottom: 4 },
  courseDesc: { color: '#555555', fontSize: 13, lineHeight: 18, marginBottom: 12 },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#F0F0F0', paddingTop: 10 },
  duration: { color: '#C96B50', fontSize: 13, fontWeight: '700' },
  enquireBtn: { backgroundColor: '#003B3B', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6 },
  enquireBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
});
