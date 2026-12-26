import React, { useState } from 'react';
import { StyleSheet, Text, View, StatusBar, TouchableOpacity } from 'react-native';
import { registerRootComponent } from 'expo';
import HomeScreen from './src/screens/HomeScreen';
import CoursesScreen from './src/screens/CoursesScreen';
import ServicesScreen from './src/screens/ServicesScreen';
import EnquiryScreen from './src/screens/EnquiryScreen';
import LoginScreen from './src/screens/LoginScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import QuizScreen from './src/screens/QuizScreen';
import PaymentScreen from './src/screens/PaymentScreen';
import SettingsScreen from './src/screens/SettingsScreen';

function App() {
  const [currentScreen, setCurrentScreen] = useState('Home');
  const [routeParams, setRouteParams] = useState(null);

  const navigation = {
    navigate: (screen, params) => {
      setCurrentScreen(screen);
      if (params) setRouteParams(params);
    },
    replace: (screen, params) => {
      setCurrentScreen(screen);
      if (params) setRouteParams(params);
    },
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'Courses':
        return <CoursesScreen navigation={navigation} />;
      case 'Services':
        return <ServicesScreen navigation={navigation} />;
      case 'Enquiry':
        return <EnquiryScreen navigation={navigation} />;
      case 'Login':
        return <LoginScreen navigation={navigation} />;
      case 'Dashboard':
        return <DashboardScreen navigation={navigation} route={{ params: routeParams }} />;
      case 'Quiz':
        return <QuizScreen navigation={navigation} />;
      case 'Payment':
        return <PaymentScreen navigation={navigation} />;
      case 'Settings':
        return <SettingsScreen navigation={navigation} />;
      case 'Home':
      default:
        return <HomeScreen navigation={navigation} />;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#003B3B" />

      {/* Top Header Bar */}
      <View style={styles.headerBar}>
        <Text style={styles.logoText}>ROSHANI</Text>
        <View style={styles.headerRight}>
          <TouchableOpacity onPress={() => navigation.navigate('Quiz')} style={styles.topBtn}>
            <Text style={styles.topBtnText}>Quiz</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('Payment')} style={styles.topBtn}>
            <Text style={styles.topBtnText}>Pay Fee</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('Settings')} style={styles.topBtn}>
            <Text style={styles.topBtnText}>⚙️</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.loginBtn}>
            <Text style={styles.loginLink}>Log In</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Main Content Area */}
      <View style={styles.contentArea}>
        {renderScreen()}
      </View>

      {/* Bottom Tab Navigation Bar */}
      <View style={styles.tabBar}>
        <TouchableOpacity style={[styles.tabItem, currentScreen === 'Home' && styles.tabActive]} onPress={() => navigation.navigate('Home')}>
          <Text style={[styles.tabText, currentScreen === 'Home' && styles.tabTextActive]}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.tabItem, currentScreen === 'Courses' && styles.tabActive]} onPress={() => navigation.navigate('Courses')}>
          <Text style={[styles.tabText, currentScreen === 'Courses' && styles.tabTextActive]}>Courses</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.tabItem, currentScreen === 'Services' && styles.tabActive]} onPress={() => navigation.navigate('Services')}>
          <Text style={[styles.tabText, currentScreen === 'Services' && styles.tabTextActive]}>Services</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.tabItem, currentScreen === 'Enquiry' && styles.tabActive]} onPress={() => navigation.navigate('Enquiry')}>
          <Text style={[styles.tabText, currentScreen === 'Enquiry' && styles.tabTextActive]}>Enquiry</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.tabItem, currentScreen === 'Login' && styles.tabActive]} onPress={() => navigation.navigate('Login')}>
          <Text style={[styles.tabText, currentScreen === 'Login' && styles.tabTextActive]}>Portal</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#003B3B' },
  headerBar: { height: 56, backgroundColor: '#003B3B', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.1)' },
  logoText: { color: '#FFFFFF', fontSize: 16, fontWeight: '900', letterSpacing: 1.5 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  topBtn: { backgroundColor: 'rgba(255,255,255,0.15)', paddingHorizontal: 8, paddingVertical: 5, borderRadius: 6 },
  topBtnText: { color: '#FFF', fontSize: 11, fontWeight: '700' },
  loginBtn: { backgroundColor: '#FFFFFF', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 6 },
  loginLink: { color: '#C96B50', fontWeight: '800', fontSize: 12 },
  contentArea: { flex: 1, backgroundColor: '#F6F0E4' },
  tabBar: { height: 60, backgroundColor: '#002B2B', flexDirection: 'row', borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.1)', justifyContent: 'space-around', alignItems: 'center' },
  tabItem: { flex: 1, alignItems: 'center', justifyContent: 'center', height: '100%' },
  tabActive: { backgroundColor: '#003B3B' },
  tabText: { color: 'rgba(255,255,255,0.6)', fontSize: 12, fontWeight: '700' },
  tabTextActive: { color: '#C96B50' },
});

registerRootComponent(App);
