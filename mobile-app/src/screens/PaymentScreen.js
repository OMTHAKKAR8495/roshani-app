import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';

export default function PaymentScreen({ navigation }) {
  const [courseName, setCourseName] = useState('Revit Architecture & BIM Masterclass');
  const [amount, setAmount] = useState('15000');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePayment = () => {
    if (!cardNumber || !expiry || !cvv) {
      Alert.alert('Payment Error', 'Please fill in valid payment details.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert('Payment Successful! 🎉', `₹${amount} paid successfully for ${courseName}. Enrollment confirmed!`, [
        { text: 'OK', onPress: () => navigation.navigate('Home') }
      ]);
    }, 1500);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.headerTitle}>Secure Course Enrollment &amp; Fee Payment</Text>
      <Text style={styles.headerSubtitle}>Pay course fees securely via Razorpay / Stripe gateway integration.</Text>

      <View style={styles.card}>
        <Text style={styles.invoiceTitle}>Invoice Summary</Text>
        <View style={styles.row}>
          <Text style={styles.itemText}>{courseName}</Text>
          <Text style={styles.itemPrice}>₹{amount}</Text>
        </View>
        <View style={styles.divider} />

        <Text style={styles.label}>Card Number</Text>
        <TextInput style={styles.input} placeholder="4242 •••• •••• 4242" value={cardNumber} onChangeText={setCardNumber} keyboardType="number-pad" />

        <View style={styles.row}>
          <View style={{ flex: 1, marginRight: 8 }}>
            <Text style={styles.label}>Expiry Date</Text>
            <TextInput style={styles.input} placeholder="MM / YY" value={expiry} onChangeText={setExpiry} />
          </View>
          <View style={{ flex: 1, marginLeft: 8 }}>
            <Text style={styles.label}>CVV</Text>
            <TextInput style={styles.input} placeholder="123" value={cvv} onChangeText={setCvv} secureTextEntry keyboardType="number-pad" />
          </View>
        </View>

        <TouchableOpacity style={styles.payBtn} onPress={handlePayment} disabled={loading}>
          <Text style={styles.payBtnText}>{loading ? 'Processing Payment...' : `Pay Securely ₹${amount}`}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F0E4', padding: 16 },
  headerTitle: { fontSize: 24, fontWeight: '800', color: '#003B3B', marginTop: 10, marginBottom: 4 },
  headerSubtitle: { color: '#666666', fontSize: 13, marginBottom: 16 },
  card: { backgroundColor: '#FFFFFF', padding: 20, borderRadius: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 3 },
  invoiceTitle: { fontSize: 18, fontWeight: '800', color: '#003B3B', marginBottom: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  itemText: { fontSize: 15, fontWeight: '700', color: '#333', flex: 1 },
  itemPrice: { fontSize: 16, fontWeight: '900', color: '#C96B50' },
  divider: { height: 1, backgroundColor: '#EEE', marginVertical: 12 },
  label: { fontSize: 13, fontWeight: '700', color: '#333333', marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#DDDDDD', borderRadius: 8, padding: 12, fontSize: 15, marginBottom: 16, backgroundColor: '#FAFAFA' },
  payBtn: { backgroundColor: '#2E7D32', padding: 16, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  payBtnText: { color: '#FFFFFF', fontWeight: '800', fontSize: 16 },
});
