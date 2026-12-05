import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      {/* Hero Section */}
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>ROSHANI TECHNOLOGIES PVT. LTD. · VADODARA</Text>
        <Text style={styles.title}>Shaping Tomorrow Through Precision Design &amp; Engineering.</Text>
        <Text style={styles.subtitle}>
          Engineering technology services, technical consultancy and hands-on CAD, BIM and product design training.
        </Text>
        <View style={styles.ctaRow}>
          <TouchableOpacity style={styles.primaryBtn} onPress={() => navigation.navigate('Courses')}>
            <Text style={styles.primaryBtnText}>Explore Courses →</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryBtn} onPress={() => navigation.navigate('Enquiry')}>
            <Text style={styles.secondaryBtnText}>Send Enquiry</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* About Section */}
      <View style={styles.section}>
        <Text style={styles.sectionCategory}>ABOUT US</Text>
        <Text style={styles.sectionTitle}>Engineering Ideas Into Reality</Text>
        <Text style={styles.paragraph}>
          Roshani Technologies provides professional engineering training programmes, software solutions, technical consultancy, and product design capabilities for students and industry professionals.
        </Text>
      </View>

      {/* Services Highlight */}
      <View style={styles.sectionLight}>
        <Text style={styles.sectionCategory}>WHAT WE OFFER</Text>
        <Text style={styles.sectionTitle}>Engineering Services &amp; Consultancy</Text>

        <View style={styles.serviceCard}>
          <Text style={styles.serviceTitle}>Software Solutions</Text>
          <Text style={styles.serviceDesc}>Licensed CAD, BIM and product design software tailored for engineering offices, studios and labs.</Text>
        </View>

        <View style={styles.serviceCard}>
          <Text style={styles.serviceTitle}>Corporate &amp; Student Training</Text>
          <Text style={styles.serviceDesc}>Customised training programmes across AEC and Mechanical design disciplines.</Text>
        </View>

        <View style={styles.serviceCard}>
          <Text style={styles.serviceTitle}>AEC &amp; Product Design Consultancy</Text>
          <Text style={styles.serviceDesc}>Architectural planning, structural modelling, BIM coordination, and mechanical product design.</Text>
        </View>

        <TouchableOpacity style={styles.linkButton} onPress={() => navigation.navigate('Services')}>
          <Text style={styles.linkButtonText}>View All Services &amp; Details →</Text>
        </TouchableOpacity>
      </View>

      {/* Training Methodology */}
      <View style={styles.section}>
        <Text style={styles.sectionCategory}>LEARNING APPROACH</Text>
        <Text style={styles.sectionTitle}>4-Stage Training Methodology</Text>
        <View style={styles.stepCard}><Text style={styles.stepNum}>01</Text><Text style={styles.stepText}>Understand core concepts &amp; principles</Text></View>
        <View style={styles.stepCard}><Text style={styles.stepNum}>02</Text><Text style={styles.stepText}>Practise hands-on with live software</Text></View>
        <View style={styles.stepCard}><Text style={styles.stepNum}>03</Text><Text style={styles.stepText}>Apply on real-world engineering projects</Text></View>
        <View style={styles.stepCard}><Text style={styles.stepNum}>04</Text><Text style={styles.stepText}>Review and refine with expert feedback</Text></View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F0E4' },
  hero: { padding: 24, paddingTop: 32, backgroundColor: '#003B3B', borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  eyebrow: { color: '#C96B50', fontSize: 11, fontWeight: '800', letterSpacing: 1.2, marginBottom: 10 },
  title: { color: '#FFFFFF', fontSize: 30, fontWeight: '800', lineHeight: 38, marginBottom: 14 },
  subtitle: { color: 'rgba(255,255,255,0.85)', fontSize: 15, lineHeight: 22, marginBottom: 24 },
  ctaRow: { flexDirection: 'row', gap: 12 },
  primaryBtn: { backgroundColor: '#C96B50', paddingVertical: 14, paddingHorizontal: 20, borderRadius: 10 },
  primaryBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  secondaryBtn: { borderWidth: 1.5, borderColor: '#FFFFFF', paddingVertical: 14, paddingHorizontal: 20, borderRadius: 10 },
  secondaryBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  section: { padding: 24 },
  sectionLight: { padding: 24, backgroundColor: '#FFFFFF', marginVertical: 12, borderRadius: 16, marginHorizontal: 16 },
  sectionCategory: { color: '#C96B50', fontSize: 11, fontWeight: '800', letterSpacing: 1, marginBottom: 6 },
  sectionTitle: { fontSize: 22, fontWeight: '800', color: '#003B3B', marginBottom: 12 },
  paragraph: { color: '#444444', fontSize: 15, lineHeight: 22 },
  serviceCard: { backgroundColor: '#F9F6F0', padding: 16, borderRadius: 12, marginBottom: 12, borderLeftWidth: 4, borderLeftColor: '#C96B50' },
  serviceTitle: { fontSize: 17, fontWeight: '700', color: '#003B3B', marginBottom: 4 },
  serviceDesc: { color: '#555555', fontSize: 13, lineHeight: 18 },
  linkButton: { marginTop: 8, paddingVertical: 8 },
  linkButtonText: { color: '#C96B50', fontWeight: '700', fontSize: 15 },
  stepCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', padding: 14, borderRadius: 10, marginBottom: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 2, elevation: 1 },
  stepNum: { fontSize: 16, fontWeight: '800', color: '#C96B50', marginRight: 14, width: 28 },
  stepText: { fontSize: 14, fontWeight: '600', color: '#003B3B' },
});
