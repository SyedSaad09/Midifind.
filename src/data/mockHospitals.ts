import { HospitalWithBeds } from '../lib/supabase';

const generateBeds = (hospitalId: string) => [
  { id: `${hospitalId}-1`, hospital_id: hospitalId, bed_type: 'ICU', total_beds: 20, available_beds: Math.floor(Math.random() * 5), status: 'CRITICAL' as const, last_updated: new Date().toISOString(), created_at: new Date().toISOString() },
  { id: `${hospitalId}-2`, hospital_id: hospitalId, bed_type: 'Oxygen', total_beds: 50, available_beds: Math.floor(Math.random() * 20), status: 'MODERATE' as const, last_updated: new Date().toISOString(), created_at: new Date().toISOString() },
  { id: `${hospitalId}-3`, hospital_id: hospitalId, bed_type: 'Ventilator', total_beds: 10, available_beds: Math.floor(Math.random() * 3), status: 'CRITICAL' as const, last_updated: new Date().toISOString(), created_at: new Date().toISOString() },
  { id: `${hospitalId}-4`, hospital_id: hospitalId, bed_type: 'Cardiac', total_beds: 15, available_beds: Math.floor(Math.random() * 8), status: 'MODERATE' as const, last_updated: new Date().toISOString(), created_at: new Date().toISOString() },
  { id: `${hospitalId}-5`, hospital_id: hospitalId, bed_type: 'General', total_beds: 100, available_beds: Math.floor(Math.random() * 60), status: 'AVAILABLE' as const, last_updated: new Date().toISOString(), created_at: new Date().toISOString() },
];

export const INDIA_HOSPITALS: HospitalWithBeds[] = [
  // Nanded Region - Multiple Hospitals
  {
    id: 'nan-1', name: 'Swami Ramanand Teerth Rural Medical College (SRTRMC)', location: 'Ambajogai Road', address: 'Ambajogai Road, Nanded',
    latitude: 19.1691, longitude: 77.3060, distance_km: 0, phone: '+91-2462-229100',
    is_online: true, login_id: 'SRTRMC_NAN', region: 'Nanded',
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    bed_availability: generateBeds('nan-1')
  },
  {
    id: 'nan-2', name: 'Government Medical College Nanded', location: 'Vazirabad', address: 'Vazirabad, Nanded',
    latitude: 19.1750, longitude: 77.3100, distance_km: 1.2, phone: '+91-2462-235000',
    is_online: true, login_id: 'GMC_NAN', region: 'Nanded',
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    bed_availability: generateBeds('nan-2')
  },
  {
    id: 'nan-3', name: 'Nanded City Hospital', location: 'Taroda Road', address: 'Taroda Road, Nanded',
    latitude: 19.1650, longitude: 77.3200, distance_km: 1.8, phone: '+91-2462-250500',
    is_online: true, login_id: 'CITY_NAN', region: 'Nanded',
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    bed_availability: generateBeds('nan-3')
  },
  {
    id: 'nan-4', name: 'Lifeline Hospital Nanded', location: 'Shivaji Nagar', address: 'Shivaji Nagar, Nanded',
    latitude: 19.1720, longitude: 77.2950, distance_km: 1.5, phone: '+91-2462-240400',
    is_online: true, login_id: 'LIFE_NAN', region: 'Nanded',
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    bed_availability: generateBeds('nan-4')
  },
  {
    id: 'nan-5', name: 'Sai Hospital Nanded', location: 'Gandhi Nagar', address: 'Gandhi Nagar, Nanded',
    latitude: 19.1800, longitude: 77.3000, distance_km: 1.3, phone: '+91-2462-245600',
    is_online: true, login_id: 'SAI_NAN', region: 'Nanded',
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    bed_availability: generateBeds('nan-5')
  },
  {
    id: 'nan-6', name: 'Shree Hospital Nanded', location: 'Mahalaxmi Nagar', address: 'Mahalaxmi Nagar, Nanded',
    latitude: 19.1550, longitude: 77.3150, distance_km: 2.1, phone: '+91-2462-238700',
    is_online: true, login_id: 'SHREE_NAN', region: 'Nanded',
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    bed_availability: generateBeds('nan-6')
  },
  {
    id: 'nan-7', name: 'Care Hospital Nanded', location: 'CIDCO', address: 'CIDCO, Nanded',
    latitude: 19.1900, longitude: 77.2900, distance_km: 2.8, phone: '+91-2462-252800',
    is_online: true, login_id: 'CARE_NAN', region: 'Nanded',
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    bed_availability: generateBeds('nan-7')
  },
  {
    id: 'nan-8', name: 'MedPlus Hospital Nanded', location: 'Wajegaon Road', address: 'Wajegaon Road, Nanded',
    latitude: 19.1450, longitude: 77.3250, distance_km: 3.2, phone: '+91-2462-247900',
    is_online: true, login_id: 'MEDPLUS_NAN', region: 'Nanded',
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    bed_availability: generateBeds('nan-8')
  },
  {
    id: 'nan-9', name: 'Apollo Hospital Nanded', location: 'Degloor Road', address: 'Degloor Road, Nanded',
    latitude: 19.1350, longitude: 77.3300, distance_km: 4.1, phone: '+91-2462-241000',
    is_online: true, login_id: 'APOLLO_NAN', region: 'Nanded',
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    bed_availability: generateBeds('nan-9')
  },
  {
    id: 'nan-10', name: 'Fortis Hospital Nanded', location: 'Latur Road', address: 'Latur Road, Nanded',
    latitude: 19.2000, longitude: 77.2800, distance_km: 3.9, phone: '+91-2462-243100',
    is_online: true, login_id: 'FORTIS_NAN', region: 'Nanded',
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    bed_availability: generateBeds('nan-10')
  },
  {
    id: 'nan-11', name: 'Max Hospital Nanded', location: 'Panchavati', address: 'Panchavati, Nanded',
    latitude: 19.1600, longitude: 77.3400, distance_km: 3.5, phone: '+91-2462-249200',
    is_online: true, login_id: 'MAX_NAN', region: 'Nanded',
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    bed_availability: generateBeds('nan-11')
  },
  {
    id: 'nan-12', name: 'Columbia Asia Hospital Nanded', location: 'Ashok Nagar', address: 'Ashok Nagar, Nanded',
    latitude: 19.1850, longitude: 77.2750, distance_km: 3.8, phone: '+91-2462-251300',
    is_online: true, login_id: 'COLUMBIA_NAN', region: 'Nanded',
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    bed_availability: generateBeds('nan-12')
  },
  {
    id: 'nan-13', name: 'Manipal Hospital Nanded', location: 'Ram Nagar', address: 'Ram Nagar, Nanded',
    latitude: 19.1500, longitude: 77.3350, distance_km: 3.0, phone: '+91-2462-253400',
    is_online: true, login_id: 'MANIPAL_NAN', region: 'Nanded',
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    bed_availability: generateBeds('nan-13')
  },
  {
    id: 'nan-14', name: 'Narayana Health Nanded', location: 'Kamal Nagar', address: 'Kamal Nagar, Nanded',
    latitude: 19.1950, longitude: 77.2850, distance_km: 3.2, phone: '+91-2462-255500',
    is_online: true, login_id: 'NARAYANA_NAN', region: 'Nanded',
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    bed_availability: generateBeds('nan-14')
  },
  {
    id: 'nan-15', name: 'Ruby Hall Clinic Nanded', location: 'Vishnupuri', address: 'Vishnupuri, Nanded',
    latitude: 19.1400, longitude: 77.3450, distance_km: 4.5, phone: '+91-2462-257600',
    is_online: true, login_id: 'RUBY_NAN', region: 'Nanded',
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    bed_availability: generateBeds('nan-15')
  },
  {
    id: 'nan-16', name: 'Yashosai Hospital', location: 'Near Kautha', address: 'Near Kautha, Nanded',
    latitude: 19.1383, longitude: 77.3200, distance_km: 3.8, phone: '+91-2462-231111',
    is_online: true, login_id: 'YASHO_NAN', region: 'Nanded',
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    bed_availability: generateBeds('nan-16')
  },
  {
    id: 'nan-17', name: 'Samarth Hospital Nanded', location: 'Anant Kanhere Maidan', address: 'Anant Kanhere Maidan, Nanded',
    latitude: 19.1700, longitude: 77.3050, distance_km: 0.8, phone: '+91-2462-259700',
    is_online: true, login_id: 'SAMARTH_NAN', region: 'Nanded',
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    bed_availability: generateBeds('nan-17')
  },
  {
    id: 'nan-18', name: 'Krishna Hospital Nanded', location: 'Hudco Colony', address: 'Hudco Colony, Nanded',
    latitude: 19.1750, longitude: 77.3150, distance_km: 1.5, phone: '+91-2462-261800',
    is_online: true, login_id: 'KRISHNA_NAN', region: 'Nanded',
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    bed_availability: generateBeds('nan-18')
  },
  {
    id: 'nan-19', name: 'Shivam Hospital Nanded', location: 'MIDC', address: 'MIDC, Nanded',
    latitude: 19.1300, longitude: 77.3500, distance_km: 5.2, phone: '+91-2462-263900',
    is_online: true, login_id: 'SHIVAM_NAN', region: 'Nanded',
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    bed_availability: generateBeds('nan-19')
  },
  {
    id: 'nan-20', name: 'Unity Hospital Nanded', location: 'New Mondha', address: 'New Mondha, Nanded',
    latitude: 19.2050, longitude: 77.2700, distance_km: 4.8, phone: '+91-2462-265000',
    is_online: true, login_id: 'UNITY_NAN', region: 'Nanded',
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
    bed_availability: generateBeds('nan-20')
  }
];

