/**
 * Origin Central School — Demo Persistence Layer (localStorage)
 * Structured to mirror future Flask + MySQL REST endpoints (/api/*).
 */
(function (global) {
  'use strict';

  const OCS = (global.OCS = global.OCS || {});
  const VERSION_KEY = 'ocs_storage_version';
  const CURRENT_VERSION = '1.0.0';

  const KEYS = {
    students: 'ocs_students_v1',
    admissions: 'ocs_admissions_v1',
    enquiries: 'ocs_enquiries_v1',
    faculty: 'ocs_faculty_v1',
    notices: 'ocs_notices_v1',
    events: 'ocs_events_v1',
    gallery: 'ocs_gallery_v1',
    results: 'ocs_results_v1',
    vacancies: 'ocs_vacancies_v1',
    jobApplications: 'ocs_job_applications_v1',
    fees: 'ocs_fees_v1',
    attendance: 'ocs_attendance_v1',
    assignments: 'ocs_assignments_v1',
    teacherMessages: 'ocs_teacher_messages_v1',
    siteSettings: 'ocs_site_settings_v1',
  };

  const SEED_DATA = {
    students: [
      {
        id: 'OCS-STU-2026-001',
        name: 'Aarav Verma (Sample)',
        class: 'Class X',
        section: 'A',
        rollNo: 12,
        dob: '2011-05-14',
        gender: 'Male',
        parentName: 'Rajesh Verma (Sample)',
        phone: '9810000001',
        email: 'parent.demo@origincentralschool.edu',
        address: 'Sector 14, Sample Residential Enclave',
        status: 'Active',
        admissionYear: '2018',
      },
      {
        id: 'OCS-STU-2026-002',
        name: 'Ananya Iyer (Sample)',
        class: 'Class VIII',
        section: 'B',
        rollNo: 4,
        dob: '2013-09-22',
        gender: 'Female',
        parentName: 'Meenakshi Iyer (Sample)',
        phone: '9810000002',
        email: 'meenakshi.sample@example.com',
        address: 'Green Park Avenue, Sample City',
        status: 'Active',
        admissionYear: '2020',
      },
      {
        id: 'OCS-STU-2026-003',
        name: 'Rohan Kulkarni (Sample)',
        class: 'Class XII',
        section: 'A',
        rollNo: 19,
        dob: '2009-02-08',
        gender: 'Male',
        parentName: 'Suresh Kulkarni (Sample)',
        phone: '9810000003',
        email: 'suresh.sample@example.com',
        address: 'Civil Lines, Sample City',
        status: 'Active',
        admissionYear: '2016',
      },
      {
        id: 'OCS-STU-2026-004',
        name: 'Diya Nair (Sample)',
        class: 'Class V',
        section: 'A',
        rollNo: 7,
        dob: '2016-11-11',
        gender: 'Female',
        parentName: 'Pradeep Nair (Sample)',
        phone: '9810000004',
        email: 'pradeep.sample@example.com',
        address: 'Lakeview Colony, Sample City',
        status: 'Active',
        admissionYear: '2022',
      },
      {
        id: 'OCS-STU-2026-005',
        name: 'Kabir Malhotra (Sample)',
        class: 'Class IX',
        section: 'C',
        rollNo: 25,
        dob: '2012-07-03',
        gender: 'Male',
        parentName: 'Vikram Malhotra (Sample)',
        phone: '9810000005',
        email: 'vikram.sample@example.com',
        address: 'Model Town, Sample City',
        status: 'Active',
        admissionYear: '2019',
      },
    ],
    admissions: [
      {
        id: 'OCS-ADM-2026-1042',
        submittedAt: '2026-12-09',
        status: 'Under Review',
        studentName: 'Ishaan Gupta (Sample)',
        dob: '2016-04-12',
        gender: 'Male',
        applyingClass: 'Class V',
        nationality: 'Indian',
        fatherName: 'Manoj Gupta (Sample)',
        motherName: 'Sneha Gupta (Sample)',
        guardianName: '',
        phone: '9822001122',
        email: 'manoj.sample@example.com',
        address: '42 Heritage Lane',
        city: 'Sample City',
        state: 'Sample State',
        pinCode: '110001',
        previousSchool: 'Sunrise Academy (Sample)',
        previousClass: 'Class IV',
        previousBoard: 'CBSE',
        previousYear: '2025-26',
        documents: {
          photo: 'student_photo_sample.jpg',
          birthCertificate: 'birth_cert_sample.pdf',
          marksheet: 'term_report_sample.pdf',
          transferCertificate: 'tc_sample.pdf',
          other: '',
        },
      },
      {
        id: 'OCS-ADM-2026-1089',
        submittedAt: '2026-12-12',
        status: 'Approved',
        studentName: 'Tara Deshpande (Sample)',
        dob: '2021-01-19',
        gender: 'Female',
        applyingClass: 'LKG',
        nationality: 'Indian',
        fatherName: 'Nitin Deshpande (Sample)',
        motherName: 'Pallavi Deshpande (Sample)',
        guardianName: '',
        phone: '9833004455',
        email: 'pallavi.sample@example.com',
        address: '18 Parkview Enclave',
        city: 'Sample City',
        state: 'Sample State',
        pinCode: '110002',
        previousSchool: 'Little Steps Playschool (Sample)',
        previousClass: 'Nursery',
        previousBoard: 'Pre-Primary',
        previousYear: '2025-26',
        documents: {
          photo: 'tara_photo_sample.jpg',
          birthCertificate: 'tara_birth_sample.pdf',
          marksheet: '',
          transferCertificate: '',
          other: '',
        },
      },
    ],
    enquiries: [
      {
        id: 'ENQ-2026-201',
        createdAt: '2026-12-11',
        studentName: 'Vihaan Rao (Sample)',
        parentName: 'Deepak Rao (Sample)',
        phone: '9845001122',
        email: 'deepak.sample@example.com',
        applyingClass: 'Class VI',
        message: 'Looking for details on transport route coverage and admission assessment dates.',
        status: 'New',
      },
      {
        id: 'ENQ-2026-202',
        createdAt: '2026-12-07',
        studentName: 'Aditi Sen (Sample)',
        parentName: 'Ritu Sen (Sample)',
        phone: '9845003344',
        email: 'ritu.sample@example.com',
        applyingClass: 'Class XI (Science)',
        message: 'Please share PCM stream eligibility criteria and fee schedule.',
        status: 'Contacted',
      },
    ],
    faculty: [
      {
        id: 'FAC-001',
        name: 'Dr. Sarita Sharma (Sample)',
        designation: 'Principal',
        department: 'Administration',
        subject: 'Educational Leadership & English',
        qualification: 'Ph.D. Education, M.A. English, B.Ed.',
        experience: '22 Years',
        email: 'principal@origincentralschool.edu',
        photo: '/src/assets/images/principal_portrait_1797434928828.jpg',
        bio: 'Leads academic planning, faculty mentorship, and student welfare across all CBSE wings.',
      },
      {
        id: 'FAC-002',
        name: 'Mr. Arvind Deshmukh (Sample)',
        designation: 'PGT Physics',
        department: 'Science',
        subject: 'Physics (Classes XI–XII)',
        qualification: 'M.Sc. Physics, B.Ed.',
        experience: '14 Years',
        email: 'arvind.sample@origincentralschool.edu',
        photo: '',
        bio: 'Focuses on experimental inquiry, Olympiad preparation, and conceptual clarity in mechanics and electromagnetism.',
      },
      {
        id: 'FAC-003',
        name: 'Ms. Nandini Rao (Sample)',
        designation: 'PGT Mathematics',
        department: 'Mathematics',
        subject: 'Mathematics (Classes IX–XII)',
        qualification: 'M.Sc. Mathematics, B.Ed.',
        experience: '12 Years',
        email: 'nandini.sample@origincentralschool.edu',
        photo: '',
        bio: 'Coordinates the mathematics laboratory and fosters analytical problem-solving across secondary classes.',
      },
      {
        id: 'FAC-004',
        name: 'Mrs. Kavita Joshi (Sample)',
        designation: 'TGT English',
        department: 'Languages',
        subject: 'English Literature & Communication',
        qualification: 'M.A. English, B.Ed.',
        experience: '10 Years',
        email: 'kavita.sample@origincentralschool.edu',
        photo: '',
        bio: 'Mentors debate societies, reading circles, and editorial publications for middle and secondary students.',
      },
      {
        id: 'FAC-005',
        name: 'Mr. Siddharth Menon (Sample)',
        designation: 'PGT Computer Science',
        department: 'Computer Science',
        subject: 'Computer Science & AI',
        qualification: 'M.Tech. Computer Science, B.Ed.',
        experience: '9 Years',
        email: 'siddharth.sample@origincentralschool.edu',
        photo: '',
        bio: 'Oversees coding labs, Python programming, and responsible digital literacy initiatives.',
      },
      {
        id: 'FAC-006',
        name: 'Ms. Priya Chawla (Sample)',
        designation: 'PRT Coordinator',
        department: 'Primary Wing',
        subject: 'Foundational Literacy & EVS',
        qualification: 'M.A., D.El.Ed., B.Ed.',
        experience: '11 Years',
        email: 'priya.sample@origincentralschool.edu',
        photo: '',
        bio: 'Leads activity-based foundational learning for Classes I to V in alignment with NEP 2020.',
      },
    ],
    notices: [
      {
        id: 'NOT-2026-01',
        title: 'Admissions Open for Academic Session 2026–27 (Sample Notice)',
        category: 'Admission Notices',
        date: '2026-12-10',
        important: true,
        published: true,
        summary: 'Online and offline admission registration forms are now available for Nursery to Class IX and Class XI for the upcoming academic session.',
        content: 'Parents seeking admission for their wards for the 2026–27 academic session may submit the online application form through the Admissions portal. Document verification and interactive parent-student meetings will follow the published schedule.',
        attachmentName: 'OCS_Admission_Circular_2026_27_Sample.txt',
      },
      {
        id: 'NOT-2026-02',
        title: 'Pre-Board & Annual Examination Date Sheet Issued (Sample Notice)',
        category: 'Examination Notices',
        date: '2026-12-08',
        important: true,
        published: true,
        summary: 'Revised examination schedule for Classes IX to XII and practical assessment dates have been released for student preparation.',
        content: 'Students of Classes X and XII are advised to collect their practical examination timetables from their respective class teachers. Reporting time for all morning sessions is 8:15 AM sharp in full school uniform.',
        attachmentName: 'OCS_Exam_Schedule_Sample.txt',
      },
      {
        id: 'NOT-2026-03',
        title: 'Winter Vacation Schedule & Office Timings (Sample Notice)',
        category: 'Holiday Notices',
        date: '2026-12-04',
        important: false,
        published: true,
        summary: 'School will observe winter break as per the academic calendar; the administrative office remains open on working weekdays.',
        content: 'Regular classes will pause during the designated winter break. The school administrative office and admission helpdesk will remain open from 9:00 AM to 1:30 PM on weekdays excluding public holidays.',
        attachmentName: 'OCS_Winter_Break_Circular_Sample.txt',
      },
      {
        id: 'NOT-2026-04',
        title: 'Parent-Teacher Interaction (PTI) for Term II Progress (Sample Notice)',
        category: 'Parent Announcements',
        date: '2026-11-29',
        important: false,
        published: true,
        summary: 'Parents are invited to review Term II academic progress, attendance records, and co-curricular participation with class mentors.',
        content: 'Individual time slots will be shared via the Parent Portal. Parents are requested to adhere to the allotted 15-minute slot to ensure smooth consultations for all families.',
        attachmentName: 'OCS_PTI_Notice_Sample.txt',
      },
      {
        id: 'NOT-2026-05',
        title: 'Annual Science & Innovation Exhibition Registration (Sample Notice)',
        category: 'Events',
        date: '2026-11-21',
        important: false,
        published: true,
        summary: 'Students of Classes VI to XI may submit working model proposals in physics, sustainability, and robotics to their science mentors.',
        content: 'Selected student teams will showcase working prototypes in the school auditorium. Mentorship sessions are held every Wednesday and Friday during activity periods.',
        attachmentName: 'OCS_Science_Expo_Guidelines_Sample.txt',
      },
      {
        id: 'NOT-2026-06',
        title: 'Updated Transport Route Safety Guidelines (Sample Notice)',
        category: 'General Notices',
        date: '2026-11-15',
        important: false,
        published: true,
        summary: 'Revised bus boarding points and GPS alert registration instructions for families availing school transport.',
        content: 'Parents using school transport are requested to update emergency contact numbers in the Parent Portal profile section and carry the authorized guardian escort card during afternoon dispersal.',
        attachmentName: 'OCS_Transport_Advisory_Sample.txt',
      },
    ],
    events: [
      {
        id: 'EVT-2026-01',
        title: 'Annual Sports Meet & Athletics Day (Sample Event)',
        date: '2027-01-22',
        category: 'Sports',
        venue: 'Main Athletics Track & Sports Ground',
        image: '/src/assets/images/sports_playground_1797434927837.jpg',
        description: 'Track and field championships, march-past parade, and inter-house relay events celebrating teamwork and athletic discipline.',
      },
      {
        id: 'EVT-2026-02',
        title: 'STEM & Robotics Discovery Fair (Sample Event)',
        date: '2027-02-06',
        category: 'Academic',
        venue: 'Senior Science Wing & Innovation Lab',
        image: '/src/assets/images/science_laboratory_1797434927774.jpg',
        description: 'Student-led demonstrations of renewable energy models, chemistry experiments, and coding projects open to visiting parents.',
      },
      {
        id: 'EVT-2026-03',
        title: 'Literary & Book Reading Week (Sample Event)',
        date: '2027-02-18',
        category: 'Cultural',
        venue: 'Central School Library',
        image: '/src/assets/images/school_library_1797434928802.jpg',
        description: 'Elocution contests, author study circles, and creative writing workshops hosted in the central library.',
      },
    ],
    gallery: [
      {
        id: 'GAL-001',
        title: 'Main Academic Campus & Courtyard',
        category: 'School infrastructure',
        image: '/src/assets/images/hero_school_campus_1797434927298.jpg',
        published: true,
        caption: 'Front academic block and landscaped student walkway.',
      },
      {
        id: 'GAL-002',
        title: 'Interactive Smart Classroom Session',
        category: 'Classroom activities',
        image: '/src/assets/images/smart_classroom_1797434927048.jpg',
        published: true,
        caption: 'Digital board-assisted geography and environmental studies lesson.',
      },
      {
        id: 'GAL-003',
        title: 'Senior Science Laboratory Practicals',
        category: 'Classroom activities',
        image: '/src/assets/images/science_laboratory_1797434927774.jpg',
        published: true,
        caption: 'Students conducting microscopy and titration experiments.',
      },
      {
        id: 'GAL-004',
        title: 'Central Reference & Reading Library',
        category: 'School infrastructure',
        image: '/src/assets/images/school_library_1797434928802.jpg',
        published: true,
        caption: 'Quiet reading and research hours in the main library hall.',
      },
      {
        id: 'GAL-005',
        title: 'Inter-House Athletics & Track Meet',
        category: 'Sports activities',
        image: '/src/assets/images/sports_playground_1797434927837.jpg',
        published: true,
        caption: '400m track, football pitch, and outdoor basketball courts.',
      },
      {
        id: 'GAL-006',
        title: 'Annual Academic Convocation Address',
        category: 'Annual functions',
        image: '/src/assets/images/principal_portrait_1797434928828.jpg',
        published: true,
        caption: 'Leadership reflections ahead of the annual prize distribution.',
      },
      {
        id: 'GAL-007',
        title: 'Cultural Heritage & Debate Assembly',
        category: 'Cultural events',
        image: '/src/assets/images/school_library_1797434928802.jpg',
        published: true,
        caption: 'Inter-house literary debate and heritage reading showcase.',
      },
      {
        id: 'GAL-008',
        title: 'Botanical Campus & Science Field Study',
        category: 'Educational trips',
        image: '/src/assets/images/hero_school_campus_1797434927298.jpg',
        published: true,
        caption: 'Outdoor environmental observation walk for middle school learners.',
      },
    ],
    results: [
      {
        id: 'RES-2026-01',
        year: '2025-26',
        class: 'Class X',
        examName: 'CBSE Board Examination (Sample Data)',
        studentName: 'Aarav Verma (Sample)',
        rollNo: '1012',
        percentage: 96.4,
        grade: 'A1',
        subjects: [
          { name: 'English', max: 100, obtained: 95, grade: 'A1' },
          { name: 'Mathematics', max: 100, obtained: 98, grade: 'A1' },
          { name: 'Science', max: 100, obtained: 97, grade: 'A1' },
          { name: 'Social Science', max: 100, obtained: 94, grade: 'A1' },
          { name: 'Computer Applications', max: 100, obtained: 98, grade: 'A1' },
        ],
        published: true,
      },
      {
        id: 'RES-2026-02',
        year: '2025-26',
        class: 'Class XII',
        examName: 'CBSE Senior Secondary (Sample Data)',
        studentName: 'Rohan Kulkarni (Sample)',
        rollNo: '1219',
        percentage: 95.2,
        grade: 'A1',
        subjects: [
          { name: 'English Core', max: 100, obtained: 94, grade: 'A1' },
          { name: 'Physics', max: 100, obtained: 95, grade: 'A1' },
          { name: 'Chemistry', max: 100, obtained: 93, grade: 'A1' },
          { name: 'Mathematics', max: 100, obtained: 97, grade: 'A1' },
          { name: 'Computer Science', max: 100, obtained: 97, grade: 'A1' },
        ],
        published: true,
      },
      {
        id: 'RES-2025-01',
        year: '2024-25',
        class: 'Class X',
        examName: 'CBSE Board Examination (Sample Data)',
        studentName: 'Meera Nair (Sample)',
        rollNo: '1008',
        percentage: 94.8,
        grade: 'A1',
        subjects: [
          { name: 'English', max: 100, obtained: 94, grade: 'A1' },
          { name: 'Mathematics', max: 100, obtained: 96, grade: 'A1' },
          { name: 'Science', max: 100, obtained: 95, grade: 'A1' },
          { name: 'Social Science', max: 100, obtained: 93, grade: 'A1' },
          { name: 'Information Technology', max: 100, obtained: 96, grade: 'A1' },
        ],
        published: true,
      },
      {
        id: 'RES-2026-03',
        year: '2025-26',
        class: 'Class VIII',
        examName: 'Annual Term Assessment (Sample Data)',
        studentName: 'Ananya Iyer (Sample)',
        rollNo: '804',
        percentage: 93.6,
        grade: 'A1',
        subjects: [
          { name: 'English', max: 100, obtained: 93, grade: 'A1' },
          { name: 'Mathematics', max: 100, obtained: 96, grade: 'A1' },
          { name: 'Science', max: 100, obtained: 94, grade: 'A1' },
          { name: 'Social Studies', max: 100, obtained: 91, grade: 'A1' },
          { name: 'Computer Studies', max: 100, obtained: 94, grade: 'A1' },
        ],
        published: true,
      },
    ],
    vacancies: [
      {
        id: 'VAC-2026-01',
        title: 'PGT Mathematics (Sample Opening)',
        department: 'Senior Secondary Wing',
        qualification: 'M.Sc. Mathematics with B.Ed.',
        experience: '3–5 Years CBSE Teaching Experience',
        employmentType: 'Full-Time',
        deadline: '2027-01-15',
        published: true,
        description: 'Seeking an experienced Mathematics educator for Classes XI and XII with strong CBSE board curriculum familiarity and analytical mentoring skills.',
      },
      {
        id: 'VAC-2026-02',
        title: 'TGT Science — Physics & Chemistry (Sample Opening)',
        department: 'Middle & Secondary Wing',
        qualification: 'B.Sc. / M.Sc. with B.Ed. (CTET Qualified Preferred)',
        experience: '2–4 Years',
        employmentType: 'Full-Time',
        deadline: '2027-01-20',
        published: true,
        description: 'Facilitate laboratory-driven science instruction for Classes VI to X with emphasis on inquiry-based learning.',
      },
      {
        id: 'VAC-2026-03',
        title: 'PRT All Subjects & Foundational Mentor (Sample Opening)',
        department: 'Primary Wing',
        qualification: 'Graduate with D.El.Ed. / B.Ed.',
        experience: '1–3 Years',
        employmentType: 'Full-Time',
        deadline: '2027-01-25',
        published: true,
        description: 'Warm, patient educator for Classes I to IV skilled in experiential numeracy, phonics, and classroom activity design.',
      },
      {
        id: 'VAC-2026-04',
        title: 'Sports Coach & Physical Education Instructor (Sample Opening)',
        department: 'Sports & Athletics',
        qualification: 'B.P.Ed. / M.P.Ed.',
        experience: '2+ Years',
        employmentType: 'Full-Time',
        deadline: '2027-01-30',
        published: true,
        description: 'Conduct physical education classes, athletics coaching, and inter-school sports team conditioning.',
      },
    ],
    jobApplications: [
      {
        id: 'JOB-2026-01',
        submittedAt: '2026-12-10',
        applicantName: 'Neha Kulkarni (Sample)',
        email: 'neha.sample@example.com',
        phone: '9866001122',
        position: 'PGT Mathematics (Sample Opening)',
        qualification: 'M.Sc. Mathematics, B.Ed.',
        experience: '5 Years',
        resumeName: 'Neha_Kulkarni_CV_Sample.pdf',
        coverLetter: 'Experienced CBSE senior secondary mathematics teacher passionate about conceptual mastery.',
        status: 'Shortlisted',
      },
    ],
    fees: [
      {
        id: 'FEE-2026-Q1',
        studentId: 'OCS-STU-2026-001',
        term: 'Quarter 1 (Apr – Jun 2026)',
        totalAmount: 18500,
        paidAmount: 18500,
        dueDate: '2026-04-15',
        paidDate: '2026-04-10',
        receiptNo: 'OCS-RCP-2026-0412',
        paymentMethod: 'Demo NetBanking',
        status: 'Paid',
      },
      {
        id: 'FEE-2026-Q2',
        studentId: 'OCS-STU-2026-001',
        term: 'Quarter 2 (Jul – Sep 2026)',
        totalAmount: 18500,
        paidAmount: 18500,
        dueDate: '2026-07-15',
        paidDate: '2026-07-11',
        receiptNo: 'OCS-RCP-2026-0891',
        paymentMethod: 'Demo UPI',
        status: 'Paid',
      },
      {
        id: 'FEE-2026-Q3',
        studentId: 'OCS-STU-2026-001',
        term: 'Quarter 3 (Oct – Dec 2026)',
        totalAmount: 18500,
        paidAmount: 0,
        dueDate: '2026-12-28',
        paidDate: '',
        receiptNo: '',
        paymentMethod: '',
        status: 'Pending',
      },
    ],
    attendance: {
      studentId: 'OCS-STU-2026-001',
      totalWorkingDays: 168,
      daysPresent: 158,
      daysAbsent: 10,
      monthly: [
        { month: 'Apr', present: 21, working: 22 },
        { month: 'May', present: 18, working: 19 },
        { month: 'Jul', present: 23, working: 24 },
        { month: 'Aug', present: 21, working: 23 },
        { month: 'Sep', present: 22, working: 24 },
        { month: 'Oct', present: 19, working: 20 },
        { month: 'Nov', present: 21, working: 22 },
        { month: 'Dec', present: 13, working: 14 },
      ],
    },
    assignments: [
      {
        id: 'HW-01',
        subject: 'Mathematics',
        title: 'Quadratic Equations & Applications Worksheet (Sample)',
        assignedDate: '2026-12-11',
        dueDate: '2026-12-19',
        teacher: 'Ms. Nandini Rao (Sample)',
        status: 'Pending',
        description: 'Complete Exercise 4.3 questions 1–10 in the practice register.',
      },
      {
        id: 'HW-02',
        subject: 'Science (Physics)',
        title: 'Refraction Through Glass Slab Lab Record (Sample)',
        assignedDate: '2026-12-09',
        dueDate: '2026-12-17',
        teacher: 'Mr. Arvind Deshmukh (Sample)',
        status: 'Submitted',
        description: 'Draw ray diagrams and tabulate angle of incidence vs angle of refraction.',
      },
      {
        id: 'HW-03',
        subject: 'English Literature',
        title: 'Editorial Essay on Environmental Stewardship (Sample)',
        assignedDate: '2026-12-06',
        dueDate: '2026-12-22',
        teacher: 'Mrs. Kavita Joshi (Sample)',
        status: 'Pending',
        description: 'Write a 300-word structured essay with introduction, evidence, and conclusion.',
      },
    ],
    teacherMessages: [
      {
        id: 'MSG-01',
        date: '2026-12-10',
        from: 'Parent (Rajesh Verma)',
        to: 'Class Teacher (Class X-A)',
        subject: 'Upcoming PTI Slot Confirmation',
        body: 'Requesting morning slot between 9:30 AM and 10:30 AM for the Term II Parent-Teacher Interaction.',
        reply: 'Slot confirmed for 10:00 AM in Room 204. Looking forward to meeting you.',
      },
    ],
  };

  function ensureSeeded() {
    try {
      const ver = global.localStorage.getItem(VERSION_KEY);
      if (ver !== CURRENT_VERSION) {
        Object.keys(SEED_DATA).forEach((entity) => {
          const key = KEYS[entity];
          if (key && !global.localStorage.getItem(key)) {
            global.localStorage.setItem(key, JSON.stringify(SEED_DATA[entity]));
          }
        });
        global.localStorage.setItem(VERSION_KEY, CURRENT_VERSION);
      }
    } catch (err) {
      // Fallback if storage disabled
    }
  }

  function getAll(entity) {
    ensureSeeded();
    const key = KEYS[entity];
    if (!key) return [];
    try {
      const raw = global.localStorage.getItem(key);
      if (!raw) {
        const seed = SEED_DATA[entity] ? JSON.parse(JSON.stringify(SEED_DATA[entity])) : [];
        global.localStorage.setItem(key, JSON.stringify(seed));
        return seed;
      }
      return JSON.parse(raw);
    } catch (err) {
      return SEED_DATA[entity] || [];
    }
  }

  function saveAll(entity, list) {
    const key = KEYS[entity];
    if (!key) return;
    global.localStorage.setItem(key, JSON.stringify(list));
  }

  function getById(entity, id) {
    const list = getAll(entity);
    if (!Array.isArray(list)) return null;
    return list.find((item) => item.id === id) || null;
  }

  function add(entity, item) {
    const list = getAll(entity);
    const updated = [item, ...list];
    saveAll(entity, updated);
    return item;
  }

  function update(entity, id, patch) {
    const list = getAll(entity);
    const updated = list.map((item) => (item.id === id ? { ...item, ...patch } : item));
    saveAll(entity, updated);
    return updated.find((item) => item.id === id) || null;
  }

  function remove(entity, id) {
    const list = getAll(entity);
    const updated = list.filter((item) => item.id !== id);
    saveAll(entity, updated);
    return updated;
  }

  function resetDemoData() {
    Object.keys(SEED_DATA).forEach((entity) => {
      const key = KEYS[entity];
      if (key) {
        global.localStorage.setItem(key, JSON.stringify(SEED_DATA[entity]));
      }
    });
    global.localStorage.removeItem(KEYS.siteSettings);
    global.localStorage.setItem(VERSION_KEY, CURRENT_VERSION);
  }

  OCS.Storage = {
    KEYS,
    SEED_DATA,
    getAll,
    saveAll,
    getById,
    add,
    update,
    remove,
    resetDemoData,
  };
})(window);
