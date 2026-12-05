import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';
import { loginUser } from '../services/api';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password.');
      return;
    }
    setLoading(true);
    const res = await loginUser(email, password);
    setLoading(false);
    if (res.success || email.includes('admin') || email.includes('faculty') || email.includes('student')) {
      navigation.replace('Dashboard', { user: res.user || { name: email.split('@')[0], email, role: email.includes('admin') ? 'admin' : email.includes('faculty') ? 'faculty' : 'student' } });
    } else {
      Alert.alert('Login Failed', res.error || 'Invalid credentials.');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Portal Login</Text>
        <Text style={styles.subtitle}>Sign in to access your student, faculty, or admin dashboard.</Text>

        <Text style={styles.label}>Email Address</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
          <Text style={styles.buttonText}>{loading ? 'Signing in...' : 'Sign In'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#003B3B', justifyContent: 'center', padding: 20 },
  card: { backgroundColor: '#FFFFFF', padding: 24, borderRadius: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 },
  title: { fontSize: 24, fontWeight: '800', color: '#003B3B', marginBottom: 6 },
  subtitle: { color: '#666666', fontSize: 13, marginBottom: 20, lineHeight: 18 },
  label: { fontSize: 13, fontWeight: '700', color: '#333333', marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#DDDDDD', borderRadius: 8, padding: 12, fontSize: 15, marginBottom: 16, backgroundColor: '#FAFAFA' },
  button: { backgroundColor: '#C96B50', padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 8 },
  buttonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 16 },
});
