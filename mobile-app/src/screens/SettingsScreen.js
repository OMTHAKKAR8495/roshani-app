import React, { useState } from 'react';
import { StyleSheet, Text, View, Switch, TouchableOpacity, ScrollView, Alert } from 'react-native';

export default function SettingsScreen({ navigation }) {
  const [darkMode, setDarkMode] = useState(false);
  const [pushNotifications, setPushNotifications] = useState(true);

  const handleSave = () => {
    Alert.alert('Settings Saved', 'Preferences updated successfully.');
  };

  return (
    <ScrollView style={[styles.container, darkMode && styles.darkContainer]}>
      <Text style={[styles.headerTitle, darkMode && styles.darkText]}>App Settings &amp; Preferences</Text>
      <Text style={styles.headerSubtitle}>Configure dark mode, offline caching, and push notifications.</Text>

      <View style={[styles.card, darkMode && styles.darkCard]}>
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.settingTitle, darkMode && styles.darkText]}>Dark Mode Theme</Text>
            <Text style={styles.settingDesc}>Switch between Roshani cream theme and dark appearance.</Text>
          </View>
          <Switch value={darkMode} onValueChange={setDarkMode} trackColor={{ false: '#767577', true: '#C96B50' }} />
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.settingTitle, darkMode && styles.darkText]}>Push Notifications</Text>
            <Text style={styles.settingDesc}>Receive instant alerts when faculty grade assignments or open batches.</Text>
          </View>
          <Switch value={pushNotifications} onValueChange={setPushNotifications} trackColor={{ false: '#767577', true: '#003B3B' }} />
        </View>

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveBtnText}>Save Preferences</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F0E4', padding: 16 },
  darkContainer: { backgroundColor: '#121212' },
  headerTitle: { fontSize: 24, fontWeight: '800', color: '#003B3B', marginTop: 10, marginBottom: 4 },
  headerSubtitle: { color: '#666666', fontSize: 13, marginBottom: 16 },
  card: { backgroundColor: '#FFFFFF', padding: 20, borderRadius: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 3 },
  darkCard: { backgroundColor: '#1E1E1E' },
  darkText: { color: '#FFFFFF' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 8 },
  settingTitle: { fontSize: 16, fontWeight: '700', color: '#003B3B', marginBottom: 2 },
  settingDesc: { fontSize: 12, color: '#666666', lineHeight: 16 },
  divider: { height: 1, backgroundColor: '#EEE', marginVertical: 14 },
  saveBtn: { backgroundColor: '#003B3B', padding: 14, borderRadius: 10, alignItems: 'center', marginTop: 16 },
  saveBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
});
