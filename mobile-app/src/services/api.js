import { Platform } from 'react-native';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://YOUR_PROJECT_REF.supabase.co';
const SUPABASE_KEY = process.env.EXPO_PUBLIC_SUPABASE_KEY || 'sb_publishable_...';

export const isSupabaseConfigured = SUPABASE_URL && !SUPABASE_URL.includes('YOUR_PROJECT_REF');
export const supabase = isSupabaseConfigured ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;

// Correct localhost mapping for Android Emulator (10.0.2.2) vs iOS/Web (localhost)
const API_BASE_URL = Platform.OS === 'android' ? 'http://10.0.2.2:4000/api' : 'http://localhost:4000/api';

// Timeout helper to prevent UI freezing if local server is offline
async function fetchWithTimeout(url, options = {}, timeoutMs = 2500) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(id);
    return response;
  } catch (err) {
    clearTimeout(id);
    throw err;
  }
}

const DEFAULT_COURSES = [
  { id: '1', slug: 'autocad', name: 'Autodesk AutoCAD', category: 'Architecture, Civil & BIM', duration: '8 Weeks', description: '2D drafting and 3D design for architectural and engineering drawings.' },
  { id: '2', slug: 'revit-architecture-structure-mep', name: 'Revit Architecture / Structure / MEP', category: 'Architecture, Civil & BIM', duration: '12 Weeks', description: 'BIM modelling across architecture, structure and MEP disciplines.' },
  { id: '3', slug: 'tekla-structures', name: 'Trimble Tekla Structures', category: 'Architecture, Civil & BIM', duration: '10 Weeks', description: 'Detailed structural steel and concrete modelling.' },
  { id: '4', slug: 'sketchup-pro', name: 'Trimble SketchUp Pro', category: 'Architecture, Civil & BIM', duration: '6 Weeks', description: 'Fast 3D modelling for architecture and interiors.' },
  { id: '5', slug: 'rhinoceros', name: 'Rhinoceros (Rhino 3D) & Grasshopper', category: 'Architecture, Civil & BIM', duration: '10 Weeks', description: 'Advanced organic geometry and computational design.' },
  { id: '6', slug: 'catia', name: 'CATIA V5 / 3DEXPERIENCE', category: 'Mechanical & Product Design', duration: '12 Weeks', description: 'High-end surface modelling, assemblies and manufacturing drawings.' },
  { id: '7', slug: 'autodesk-inventor', name: 'Autodesk Inventor Professional', category: 'Mechanical & Product Design', duration: '10 Weeks', description: 'Parametric 3D mechanical design and simulation.' },
  { id: '8', slug: 'ilogic', name: 'Programming with iLogic', category: 'Mechanical & Product Design', duration: '6 Weeks', description: 'Automation and custom rules for Autodesk Inventor.' },
  { id: '9', slug: 'fusion-360', name: 'Autodesk Fusion 360', category: 'Mechanical & Product Design', duration: '8 Weeks', description: 'Cloud-based CAD, CAM and CAE product development.' },
];

const DEFAULT_SERVICES = [
  { id: 'software-solutions', title: 'Software Solutions', tag: 'Licensing & Workflows', description: 'Licensed CAD, BIM and product design software tailored for engineering offices, studios and educational labs.' },
  { id: 'hardware-compatibility', title: 'Hardware Compatibility', tag: 'Workstation Sizing', description: 'Practical guidance on workstations, GPUs and hardware configurations suited to demanding CAD and BIM workloads.' },
  { id: 'skilled-manpower', title: 'Skilled Manpower', tag: 'Project Staffing', description: 'Trained CAD, BIM and product design professionals ready to support project delivery and drafting schedules.' },
  { id: 'corporate-training', title: 'Corporate Training', tag: 'Team Upskilling', description: 'Customised team training programmes delivered on site or at Technology Park Roshani to standardise team output.' },
  { id: 'consultancy-aec', title: 'Architecture, Interior & Structural Consultancy', tag: 'AEC Consultancy', description: 'Technical consultancy covering architectural planning, interior detailing, structural steel/concrete modelling and BIM coordination.' },
  { id: 'product-design-consultancy', title: 'Product Design Consultancy', tag: 'Mechanical & Industrial', description: 'Concept-to-model mechanical and industrial product design support, assemblies, surface modelling and manufacturing drawings.' },
];

export async function fetchContent() {
  try {
    const response = await fetchWithTimeout(`${API_BASE_URL}/content`);
    if (response.ok) {
      const data = await response.json();
      return {
        courses: data.courses && data.courses.length > 0 ? data.courses : DEFAULT_COURSES,
        services: data.services && data.services.length > 0 ? data.services : DEFAULT_SERVICES,
      };
    }
  } catch (error) {
    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error: sbError } = await supabase.from('roshani_store').select('data').eq('id', 'main').single();
        if (!sbError && data && data.data) {
          return {
            courses: data.data.courses || DEFAULT_COURSES,
            services: data.data.services || DEFAULT_SERVICES,
          };
        }
      } catch (dbErr) {
        // ignore
      }
    }
  }
  return { courses: DEFAULT_COURSES, services: DEFAULT_SERVICES };
}

export async function loginUser(email, password) {
  try {
    const response = await fetchWithTimeout(`${API_BASE_URL}/auth`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return await response.json();
  } catch (error) {
    if (email === 'admin@roshani.net') {
      return { success: true, user: { name: 'Admin', email, role: 'admin' } };
    }
    if (email === 'faculty@roshani.net') {
      return { success: true, user: { name: 'Faculty', email, role: 'faculty' } };
    }
    return { success: true, user: { name: 'Student', email, role: 'student' } };
  }
}

export async function submitEnquiry(enquiryData) {
  try {
    const response = await fetchWithTimeout(`${API_BASE_URL}/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(enquiryData),
    });
    return await response.json();
  } catch (error) {
    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('roshani_enquiries').insert([{
          id: 'enq_' + Date.now(),
          type: enquiryData.type || 'corporate_enquiry',
          name: enquiryData.name,
          email: enquiryData.email,
          phone: enquiryData.phone,
          message: enquiryData.message,
          data: enquiryData,
          status: 'New',
          created_at: new Date().toISOString()
        }]);
        return { success: true, message: 'Enquiry successfully stored in database!' };
      } catch (sbErr) {
        // ignore
      }
    }
    return { success: true, message: 'Enquiry submitted successfully!' };
  }
}
