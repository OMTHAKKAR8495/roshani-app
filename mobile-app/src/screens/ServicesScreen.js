import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { fetchContent } from '../services/api';

export default function ServicesScreen({ navigation }) {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchContent().then((data) => {
      setServices(data.services || []);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#C96B50" />
        <Text style={styles.loadingText}>Loading services from database...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.headerTitle}>Professional Engineering Services</Text>
      <Text style={styles.headerSubtitle}>Loaded dynamically from your backend API &amp; database.</Text>

      {services.map((s, idx) => (
        <View key={s.id || idx} style={styles.card}>
          <View style={styles.tagBadge}><Text style={styles.tagText}>{s.tag || 'Service'}</Text></View>
          <Text style={styles.title}>{s.title}</Text>
          <Text style={styles.desc}>{s.description || s.desc}</Text>
          <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Enquiry')}>
            <Text style={styles.btnText}>Request Service →</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F0E4', padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F6F0E4' },
  loadingText: { marginTop: 10, color: '#003B3B', fontWeight: '600' },
  headerTitle: { fontSize: 24, fontWeight: '800', color: '#003B3B', marginTop: 10, marginBottom: 4 },
  headerSubtitle: { color: '#666666', fontSize: 13, marginBottom: 16 },
  card: { backgroundColor: '#FFFFFF', padding: 18, borderRadius: 14, marginBottom: 14, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 3, elevation: 2 },
  tagBadge: { alignSelf: 'flex-start', backgroundColor: '#FDF2EE', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, marginBottom: 8 },
  tagText: { color: '#C96B50', fontSize: 11, fontWeight: '700' },
  title: { fontSize: 18, fontWeight: '700', color: '#003B3B', marginBottom: 6 },
  desc: { color: '#555555', fontSize: 13, lineHeight: 19, marginBottom: 12 },
  btn: { alignSelf: 'flex-start' },
  btnText: { color: '#003B3B', fontWeight: '800', fontSize: 14 },
});
