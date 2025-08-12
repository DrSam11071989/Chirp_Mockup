export interface UserPersona {
  id: string;
  name: string;
  email: string;
  role: 'platform-admin' | 'club-admin' | 'club-member' | 'applicant';
  avatar: string;
  title: string;
  club?: string;
  tier?: string;
  applicationStatus?: 'pending' | 'under_review' | 'interview_scheduled' | 'approved' | 'rejected' | 'waitlisted';
  applicationDate?: string;
  preferences?: {
    theme: string;
    notifications: boolean;
    language: string;
  };
  profile?: {
    phone: string;
    address: string;
    interests: string[];
  };
}

export const demoUsers: UserPersona[] = [
  {
    id: 'demo-platform-admin',
    name: 'Alexander Sterling',
    email: 'admin@chirp.com',
    role: 'platform-admin',
    avatar: 'AS',
    title: 'Platform Administrator',
    club: 'Chirp Platform HQ',
    preferences: {
      theme: 'light',
      notifications: true,
      language: 'en',
    },
    profile: {
      phone: '+1-555-0001',
      address: '1 Chirp Plaza, San Francisco, CA',
      interests: ['Technology', 'Platform Management', 'Analytics'],
    },
  },
  {
    id: 'demo-club-admin',
    name: 'Sarah Martinez',
    email: 'manager@riverside.club',
    role: 'club-admin',
    avatar: 'SM',
    title: 'Club General Manager',
    club: 'Riverside Country Club',
    preferences: {
      theme: 'light',
      notifications: true,
      language: 'en',
    },
    profile: {
      phone: '+1-555-0002',
      address: '1000 Riverside Drive, Beverly Hills, CA',
      interests: ['Event Management', 'Member Relations', 'Hospitality'],
    },
  },
  {
    id: 'demo-club-member',
    name: 'Alexander Pemberton III',
    email: 'member@riverside.club',
    role: 'club-member',
    avatar: 'AP',
    title: 'Platinum Elite Member',
    club: 'Riverside Country Club',
    tier: 'Platinum Elite',
    preferences: {
      theme: 'light',
      notifications: true,
      language: 'en',
    },
    profile: {
      phone: '+1-555-0003',
      address: '123 Elite Avenue, Beverly Hills, CA',
      interests: ['Golf', 'Wine Collection', 'Art', 'Tennis'],
    },
  },
  {
    id: 'demo-applicant',
    name: 'Michael Johnson',
    email: 'applicant@example.com',
    role: 'applicant',
    avatar: 'MJ',
    title: 'Prospective Member',
    club: 'Pending Application',
    applicationStatus: 'pending',
    applicationDate: '2024-01-15',
    preferences: {
      theme: 'light',
      notifications: true,
      language: 'en',
    },
    profile: {
      phone: '+1-555-0004',
      address: '456 Prospect Street, Beverly Hills, CA',
      interests: ['Golf', 'Business Networking', 'Fine Dining'],
    },
  },
];

/**
 * Get current user based on email and password for demo purposes
 */
export const getCurrentUser = (email: string, password: string): UserPersona | null => {
  // Normalize inputs
  const emailLower = email.toLowerCase().trim();
  const passwordLower = password.toLowerCase().trim();

  // Demo credentials mapping - all keys in lowercase
  const credentialsMap: Record<string, UserPersona> = {
    // Platform Admin
    'admin': demoUsers[0],
    'platform': demoUsers[0],
    'platform-admin': demoUsers[0],
    'admin@chirp.com': demoUsers[0],

    // Club Admin
    'manager': demoUsers[1],
    'club-admin': demoUsers[1],
    'clubadmin': demoUsers[1],
    'manager@riverside.club': demoUsers[1],

    // Club Member
    'member': demoUsers[2],
    'club-member': demoUsers[2],
    'member@riverside.club': demoUsers[2],

    // Applicant
    'applicant': demoUsers[3],
    'applicant@example.com': demoUsers[3],
  };

  // Check if credentials match
  const user = credentialsMap[emailLower];
  if (user) {
    // Valid password combinations:
    // 1. Password equals email (e.g., 'admin'/'admin')
    // 2. Password equals role (e.g., 'applicant'/'applicant')
    // 3. Password equals first part of role (e.g., 'club-admin'/'club')
    const validPasswords = [
      emailLower,
      user.role,
      user.role.split('-')[0],
      'demo', // fallback
      'password' // fallback
    ];

    if (validPasswords.includes(passwordLower)) {
      return user;
    }
  }

  return null;
};
