/**
 * Origin Central School — Centralized School Configuration
 * Update school contact info, affiliation number, logo, and image paths here.
 */
(function (global) {
  'use strict';

  const OCS = (global.OCS = global.OCS || {});

  const DEFAULT_CONFIG = {
    schoolName: 'Origin Central School',
    shortName: 'OCS',
    category: 'CBSE Affiliated School',
    affiliationNumber: '[INSERT AFFILIATION NUMBER]',
    address: '[INSERT SCHOOL ADDRESS]',
    phone: '[INSERT PHONE NUMBER]',
    email: '[INSERT EMAIL ADDRESS]',
    timings: 'Mon – Sat: 8:00 AM – 2:30 PM',
    whatsappNumber: '',
    homepageAnnouncement:
      'Admissions open for Academic Session 2026–27 (Nursery to Class IX & Class XI). Apply online or visit the Admissions Office.',
    logoPath: '/assets/aistudio/Origin_Central_School_Badge_88de4ed0.png',
    images: {
      hero: '/src/assets/images/hero_school_campus_1797434927298.jpg',
      campus: '/src/assets/images/hero_school_campus_1797434927298.jpg',
      principal: '/src/assets/images/principal_portrait_1797434928828.jpg',
      smartClassroom: '/src/assets/images/smart_classroom_1797434927048.jpg',
      scienceLab: '/src/assets/images/science_laboratory_1797434927774.jpg',
      library: '/src/assets/images/school_library_1797434928802.jpg',
      sports: '/src/assets/images/sports_playground_1797434927837.jpg',
    },
    social: {
      facebook: '#facebook',
      instagram: '#instagram',
      youtube: '#youtube',
      linkedin: '#linkedin',
    },
    principal: {
      name: 'Dr. Sarita Sharma (Sample Profile)',
      designation: 'Principal, Origin Central School',
      qualification: 'Ph.D. Education, M.A. English, B.Ed.',
      message:
        'At Origin Central School, we believe education extends far beyond textbooks and examinations. Our commitment is to nurture curious minds, ethical character, and lifelong resilience within a structured, joyful CBSE learning environment. Together with parents and dedicated educators, we guide every learner to discover their strengths with confidence and purpose.',
    },
    stats: [
      { label: 'Enrolled Students (Sample)', target: 1450, suffix: '+' },
      { label: 'Qualified Educators (Sample)', target: 85, suffix: '+' },
      { label: 'Smart Classrooms & Labs (Sample)', target: 52, suffix: '' },
      { label: 'Years of Academic Heritage (Sample)', target: 18, suffix: '+' },
    ],
    ageCriteria: [
      { className: 'Nursery', minAge: '3+ Years as on 31st March' },
      { className: 'LKG', minAge: '4+ Years as on 31st March' },
      { className: 'UKG', minAge: '5+ Years as on 31st March' },
      { className: 'Class I', minAge: '6+ Years as on 31st March' },
      { className: 'Class II – VIII', minAge: 'Age appropriate + Previous Class Pass Certificate' },
      { className: 'Class IX & XI', minAge: 'CBSE Transfer & Previous Academic Record' },
    ],
    demoCredentials: {
      parent: {
        studentId: 'OCS-STU-2026-001',
        password: 'parent123',
      },
      admin: {
        username: 'admin',
        password: 'admin123',
      },
    },
    navigation: [
      { label: 'Home', href: 'index.html' },
      {
        label: 'About Us',
        href: 'pages/about.html',
        children: [
          { label: 'About Our School', href: 'pages/about.html' },
          { label: 'Vision & Mission', href: 'pages/vision-mission.html' },
          { label: "Principal's Message", href: 'pages/principal.html' },
          { label: 'School Management', href: 'pages/management.html' },
          { label: 'Infrastructure', href: 'pages/infrastructure.html' },
        ],
      },
      {
        label: 'Academics',
        href: 'pages/academics.html',
        children: [
          { label: 'Academic Overview', href: 'pages/academics.html' },
          { label: 'CBSE Curriculum', href: 'pages/curriculum.html' },
          { label: 'Our Faculty', href: 'pages/faculty.html' },
          { label: 'Academic Results', href: 'pages/results.html' },
        ],
      },
      {
        label: 'Admissions',
        href: 'pages/admissions.html',
        children: [
          { label: 'Admission Process', href: 'pages/admissions.html' },
          { label: 'Online Admission Form', href: 'pages/online-admission.html' },
          { label: 'Check Application Status', href: 'pages/admission-status.html' },
          { label: 'Careers & Vacancies', href: 'pages/careers.html' },
        ],
      },
      {
        label: 'Facilities',
        href: 'pages/facilities.html',
        children: [
          { label: 'All Facilities', href: 'pages/facilities.html' },
          { label: 'Smart Classrooms', href: 'pages/smart-classrooms.html' },
          { label: 'Science & Computer Labs', href: 'pages/laboratories.html' },
          { label: 'School Library', href: 'pages/library.html' },
          { label: 'Sports & Games', href: 'pages/sports.html' },
          { label: 'Transportation', href: 'pages/transport.html' },
        ],
      },
      { label: 'Gallery', href: 'pages/gallery.html' },
      { label: 'Notice Board', href: 'pages/notices.html' },
      { label: 'Contact Us', href: 'pages/contact.html' },
    ],
  };

  function getConfig() {
    try {
      const saved = global.localStorage.getItem('ocs_site_settings_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        const logoPath =
          !parsed.logoPath || parsed.logoPath === 'assets/images/logo.svg'
            ? DEFAULT_CONFIG.logoPath
            : parsed.logoPath;
        return {
          ...DEFAULT_CONFIG,
          ...parsed,
          logoPath,
          social: { ...DEFAULT_CONFIG.social, ...(parsed.social || {}) },
          principal: { ...DEFAULT_CONFIG.principal, ...(parsed.principal || {}) },
        };
      }
    } catch (e) {
      // ignore storage errors
    }
    return DEFAULT_CONFIG;
  }

  OCS.DefaultConfig = DEFAULT_CONFIG;
  OCS.getConfig = getConfig;
})(window);
