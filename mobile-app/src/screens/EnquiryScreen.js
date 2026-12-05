import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { submitEnquiry } from '../services/api';

export default function EnquiryScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!name || !email || !message) {
      Alert.alert('Required Fields', 'Please fill in Name, Email, and Message.');
      return;
    }
    setLoading(true);
    const res = await submitEnquiry({ type: 'corporate_enquiry', name, email, phone, message });
    setLoading(false);
    Alert.alert('Success', res.message || 'Enquiry submitted successfully! Our team will contact you shortly.', [
      { text: 'OK', onPress: () => navigation.navigate('Home') }
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Send Corporate Enquiry</Text>
        <Text style={styles.subtitle}>Connect with Roshani Technologies for training, software licenses, or consultancy.</Text>

        <Text style={styles.label}>Full Name / Organisation *</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} />

        <Text style={styles.label}>Email Address *</Text>
        <TextInput style={styles.input} value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />

        <Text style={styles.label}>Phone Number</Text>
        <TextInput style={styles.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />

        <Text style={styles.label}>Message / Requirements *</Text>
        <TextInput style={[styles.input, styles.textArea]} value={message} onChangeText={setMessage} multiline numberOfLines={4} />

        <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={loading}>
          <Text style={styles.buttonText}>{loading ? 'Submitting...' : 'Submit Enquiry'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F0E4', padding: 16 },
  card: { backgroundColor: '#FFFFFF', padding: 22, borderRadius: 16, marginTop: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 3 },
  title: { fontSize: 24, fontWeight: '800', color: '#003B3B', marginBottom: 6 },
  subtitle: { color: '#666666', fontSize: 13, marginBottom: 20, lineHeight: 18 },
  label: { fontSize: 13, fontWeight: '700', color: '#333333', marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#DDDDDD', borderRadius: 8, padding: 12, fontSize: 15, marginBottom: 16, backgroundColor: '#FAFAFA' },
  textArea: { height: 100, textAlignVertical: 'top' },
  button: { backgroundColor: '#C96B50', padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 4 },
  buttonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 16 },
});
