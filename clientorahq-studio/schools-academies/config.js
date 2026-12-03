// Every business detail lives here. Change this file and the whole site changes.
// The link can replace name, city and phone: ?name=Al+Noor+Academy&city=Islamabad&phone=03001234567
window.SITE = {
  name: 'Bright Future Academy',
  tagline: 'Tuition and coaching for Matric, FSc, O/A Levels and entry tests',
  city: 'Rawalpindi',
  address: 'First Floor, Main Road, Saddar, Rawalpindi',
  phone: '03001234567',
  whatsapp: '923001234567',
  email: 'hello@example.com',
  hours: [
    ['Monday to Saturday', '8:00 am to 8:00 pm'],
    ['Admission desk', '10:00 am to 6:00 pm'],
    ['Sunday', 'Closed'],
  ],
  colors: { primary: '#f2a31b', dark: '#10294d', light: '#f6f3ec' },
  social: { facebook: '#', instagram: '#' },

  // Levels shown as filter buttons on the programs section.
  levels: ['Matric', 'FSc', 'O/A Levels', 'Entry Test', 'Skills'],

  // Programs: monthly fee in PKR. batches: which timings exist.
  programs: [
    { name: 'Matric Science (9th and 10th)', level: 'Matric', subjects: ['Physics', 'Chemistry', 'Biology', 'Mathematics', 'English'], batches: ['Morning', 'Evening'], fee: 4500 },
    { name: 'Matric Computer Science', level: 'Matric', subjects: ['Computer Science', 'Mathematics', 'English'], batches: ['Evening'], fee: 4000 },
    { name: 'FSc Pre-Medical (1st and 2nd year)', level: 'FSc', subjects: ['Physics', 'Chemistry', 'Biology', 'English'], batches: ['Morning', 'Evening'], fee: 6500 },
    { name: 'FSc Pre-Engineering (1st and 2nd year)', level: 'FSc', subjects: ['Physics', 'Chemistry', 'Mathematics', 'English'], batches: ['Morning', 'Evening'], fee: 6500 },
    { name: 'O Level (per subject group)', level: 'O/A Levels', subjects: ['Physics', 'Chemistry', 'Mathematics', 'English', 'Computer Science'], batches: ['Evening'], fee: 7500 },
    { name: 'A Level (per subject group)', level: 'O/A Levels', subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology'], batches: ['Evening'], fee: 9000 },
    { name: 'MDCAT Preparation', level: 'Entry Test', subjects: ['Biology', 'Chemistry', 'Physics', 'English'], batches: ['Morning', 'Evening'], fee: 8000 },
    { name: 'ECAT and NUST Test Preparation', level: 'Entry Test', subjects: ['Mathematics', 'Physics', 'Chemistry', 'English'], batches: ['Morning', 'Evening'], fee: 8000 },
    { name: 'Spoken English', level: 'Skills', subjects: ['Spoken English'], batches: ['Morning', 'Evening'], fee: 3500 },
    { name: 'Basic Computer Course', level: 'Skills', subjects: ['MS Office', 'Typing', 'Internet basics'], batches: ['Morning', 'Evening'], fee: 3000 },
  ],

  // Subject checkboxes on the admission form.
  subjects: ['Physics', 'Chemistry', 'Biology', 'Mathematics', 'English', 'Computer Science', 'Spoken English', 'MS Office'],
  batches: ['Morning', 'Evening', 'Girls only batch', 'Not sure yet'],

  // Weekly timetable. Each row: [time, class, subject, teacher]
  timetable: {
    Monday: [['9:00 to 10:00 am', 'FSc Pre-Medical', 'Biology', 'Ms Ayesha Raza'], ['10:15 to 11:15 am', 'Matric Science', 'Physics', 'Sir Kamran Malik'], ['5:00 to 6:00 pm', 'O Level', 'Mathematics', 'Sir Bilal Hussain'], ['6:15 to 7:15 pm', 'Spoken English', 'Speaking practice', 'Ms Hina Tariq']],
    Tuesday: [['9:00 to 10:00 am', 'FSc Pre-Engineering', 'Mathematics', 'Sir Bilal Hussain'], ['10:15 to 11:15 am', 'MDCAT', 'Chemistry', 'Dr Sana Iqbal'], ['5:00 to 6:00 pm', 'Matric Science', 'Chemistry', 'Dr Sana Iqbal'], ['6:15 to 7:15 pm', 'Basic Computer', 'MS Office', 'Sir Usman Farooq']],
    Wednesday: [['9:00 to 10:00 am', 'FSc Pre-Medical', 'Physics', 'Sir Kamran Malik'], ['10:15 to 11:15 am', 'Matric Science', 'English', 'Ms Hina Tariq'], ['5:00 to 6:00 pm', 'A Level', 'Biology', 'Ms Ayesha Raza'], ['6:15 to 7:15 pm', 'ECAT and NUST', 'Physics', 'Sir Kamran Malik']],
    Thursday: [['9:00 to 10:00 am', 'FSc Pre-Engineering', 'Chemistry', 'Dr Sana Iqbal'], ['10:15 to 11:15 am', 'MDCAT', 'Biology', 'Ms Ayesha Raza'], ['5:00 to 6:00 pm', 'O Level', 'Physics', 'Sir Kamran Malik'], ['6:15 to 7:15 pm', 'Spoken English', 'Grammar and vocabulary', 'Ms Hina Tariq']],
    Friday: [['9:00 to 10:00 am', 'Matric Science', 'Mathematics', 'Sir Bilal Hussain'], ['10:15 to 11:15 am', 'FSc Pre-Medical', 'Chemistry', 'Dr Sana Iqbal'], ['5:00 to 6:00 pm', 'ECAT and NUST', 'Mathematics', 'Sir Bilal Hussain'], ['6:15 to 7:15 pm', 'Matric Computer Science', 'Computer Science', 'Sir Usman Farooq']],
    Saturday: [['9:00 to 10:30 am', 'All classes', 'Weekly test', 'All teachers'], ['11:00 am to 12:00 pm', 'Parents meeting slot', 'Progress talk (by appointment)', 'Admission desk'], ['5:00 to 6:30 pm', 'MDCAT and ECAT', 'Mock test and review', 'All teachers']],
  },

  teachers: [
    { name: 'Sir Kamran Malik', role: 'Physics', note: 'Matric, FSc, O Level and entry test classes' },
    { name: 'Dr Sana Iqbal', role: 'Chemistry', note: 'Matric, FSc and MDCAT classes' },
    { name: 'Ms Ayesha Raza', role: 'Biology', note: 'FSc, A Level and MDCAT classes' },
    { name: 'Sir Bilal Hussain', role: 'Mathematics', note: 'Matric, O Level, FSc and ECAT classes' },
    { name: 'Ms Hina Tariq', role: 'English', note: 'School English and Spoken English' },
    { name: 'Sir Usman Farooq', role: 'Computer', note: 'Computer Science and MS Office courses' },
  ],

  facilities: [
    { title: 'AC classrooms', text: 'Cool, well-lit rooms with a whiteboard and proper seating.' },
    { title: 'Separate girls batches', text: 'Girls study in their own batches with a safe, quiet environment.' },
    { title: 'Small batches', text: 'We keep class size limited so every student can ask questions.' },
    { title: 'Weekly tests', text: 'A short test every Saturday so weak topics are found early.' },
    { title: 'Notes and past papers', text: 'Printed notes and past papers are given with every program.' },
    { title: 'Parents updates', text: 'Attendance and test marks are shared with parents on WhatsApp.' },
  ],

  results: [
    'Every student gets a monthly progress report that shows test marks and attendance.',
    'We share each term\'s results with parents and plan extra help for weak subjects.',
    'Our students\' own results will be shown here once the academy adds them.',
  ],

  reviews: [
    { text: 'My son\'s weekly tests and the WhatsApp updates keep us informed. Teachers are patient.', who: 'Parent of a Matric student' },
    { text: 'The girls batch is well managed and the timings suit our school hours.', who: 'Parent of an FSc student' },
    { text: 'Entry test classes are organised and the mock tests felt like the real paper.', who: 'Parent of an MDCAT student' },
  ],
};
