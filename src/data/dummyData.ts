export const OFFERS_DATA = [
  {
    id: '1',
    hospitalName: 'City General Hospital',
    message: 'Only 2 ICU beds left',
    tag: 'Critical',
    tagColor: 'bg-red-500',
    gradient: 'from-red-500 to-pink-500'
  },
  {
    id: '2',
    hospitalName: 'Nanded Medical Center',
    message: '5 Oxygen beds available',
    tag: 'Available',
    tagColor: 'bg-green-500',
    gradient: 'from-green-500 to-teal-500'
  },
  {
    id: '3',
    hospitalName: 'Regional Hospital',
    message: 'Fast booking for General beds',
    tag: 'Fast',
    tagColor: 'bg-blue-500',
    gradient: 'from-blue-500 to-indigo-500'
  },
  {
    id: '4',
    hospitalName: 'Apollo Healthcare',
    message: 'Ventilator beds ready',
    tag: 'Available',
    tagColor: 'bg-green-500',
    gradient: 'from-green-500 to-emerald-500'
  },
  {
    id: '5',
    hospitalName: 'MedPlus Hospital',
    message: 'Critical ICU shortage',
    tag: 'Critical',
    tagColor: 'bg-red-500',
    gradient: 'from-red-500 to-rose-500'
  }
];

export const DOCTORS_DATA = {
  Cardiologist: [
    { id: '1', name: 'Dr. Rajesh Kumar', experience: '15 years', available: true },
    { id: '2', name: 'Dr. Priya Sharma', experience: '12 years', available: false },
    { id: '3', name: 'Dr. Amit Patel', experience: '18 years', available: true }
  ],
  Neurologist: [
    { id: '4', name: 'Dr. Sunita Verma', experience: '14 years', available: true },
    { id: '5', name: 'Dr. Vikram Singh', experience: '16 years', available: true }
  ],
  'General Physician': [
    { id: '6', name: 'Dr. Meera Joshi', experience: '10 years', available: true },
    { id: '7', name: 'Dr. Anil Gupta', experience: '8 years', available: false },
    { id: '8', name: 'Dr. Kavita Rao', experience: '11 years', available: true }
  ],
  Pediatrician: [
    { id: '9', name: 'Dr. Ramesh Iyer', experience: '13 years', available: true },
    { id: '10', name: 'Dr. Sneha Desai', experience: '9 years', available: true }
  ]
};

export const REVIEWS_DATA = [
  {
    id: '1',
    userName: 'Anjali Sharma',
    rating: 5,
    comment: 'Excellent service and quick bed allocation. Highly recommended!'
  },
  {
    id: '2',
    userName: 'Rahul Patel',
    rating: 4,
    comment: 'Good experience overall. Staff was helpful and responsive.'
  },
  {
    id: '3',
    userName: 'Priya Singh',
    rating: 5,
    comment: 'Amazing platform! Found a bed quickly during emergency.'
  },
  {
    id: '4',
    userName: 'Vikram Kumar',
    rating: 3,
    comment: 'Decent service, but could be faster in critical situations.'
  },
  {
    id: '5',
    userName: 'Meera Joshi',
    rating: 5,
    comment: 'Life-saving app! Thank you for the quick response.'
  }
];