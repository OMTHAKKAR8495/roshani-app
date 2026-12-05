import AsyncStorage from '@react-native-async-storage/async-storage';

const CACHE_KEYS = {
  COURSES: 'roshani_cached_courses',
  SCHEDULE: 'roshani_cached_schedule',
  USER_PREFS: 'roshani_user_prefs',
};

export async function cacheData(key, data) {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error('Cache save error:', e);
  }
}

export async function getCachedData(key) {
  try {
    const value = await AsyncStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch (e) {
    console.error('Cache read error:', e);
    return null;
  }
}

export { CACHE_KEYS };
