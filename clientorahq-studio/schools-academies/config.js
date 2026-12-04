// Every business detail lives here. Change this file and the whole site changes.
// The link can replace name, city and phone: ?name=Al+Noor+Academy&city=Islamabad&phone=03001234567
window.SITE = {
  name: 'Bright Future Academy',
  tagline: 'Tuition and coaching for Matric, FSc, O/A Levels and entry tests',
  promise: 'Small batches, patient teachers and a test every Saturday, so no weak topic stays hidden until the board exam.',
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
  // Opening hours by weekday for the "Open today" badge. Index 0 = Sunday. [open hour, close hour] in 24 h, or null.
  openWeek: [null, [8, 20], [8, 20], [8, 20], [8, 20], [8, 20], [8, 20]],
  // Small trust strip under the hero buttons (the "Open today" item is added automatically).
  trust: ['Separate girls batches', 'Weekly Saturday tests', 'Progress updates on WhatsApp'],
  colors: { primary: '#f5a524', dark: '#0d1d3d', light: '#f8f5ef' },
  social: { facebook: '#', instagram: '#' },

  // Photos: Unsplash links (credits in CREDITS.md). Swap any of these for the academy's own photos.
  // The site adds the size (?w=...) itself, so give the plain image link.
  photos: {
    hero: 'https://images.unsplash.com/photo-1762512346988-045f4d5ad2b3',
    teacher: 'https://images.unsplash.com/photo-1766021736627-d01acebae474',
    classroom: 'https://images.unsplash.com/photo-1758270704262-ecc82b23dc37',
    handsUp: 'https://images.unsplash.com/photo-1758270704226-db897b180243',
    notes: 'https://images.unsplash.com/photo-1712762056200-50d8f803ba10',
    highlighter: 'https://images.unsplash.com/photo-1654022963276-ef761eac346e',
    library: 'https://images.unsplash.com/photo-1764728671460-34931d8261f5',
    laptop: 'https://images.unsplash.com/photo-1758612214882-03f8a1d7211f',
    studyDesk: 'https://images.unsplash.com/photo-1769794371055-54436b54577e',
    paperDesk: 'https://images.unsplash.com/photo-1769794370964-78412732f1cd',
    writing: 'https://images.unsplash.com/photo-1710447503692-8364152e431c',
    booksTray: 'https://images.unsplash.com/photo-1758708536050-e911f468ea83',
  },

  // Short silent background videos from Pexels (free licence, hotlinked; credits in CREDITS.md).
  // sd plays on phones (under 768 px), hd on larger screens. The photo shows first and stays if a video cannot
  // play. Set a clip to null to show the photo only.
  videos: {
    hero: {
      sd: 'https://videos.pexels.com/video-files/8617459/8617459-sd_960_540_25fps.mp4',
      hd: 'https://videos.pexels.com/video-files/8617459/8617459-hd_1280_720_25fps.mp4',
    },
    teacher: {
      sd: 'https://videos.pexels.com/video-files/8108223/8108223-sd_960_506_25fps.mp4',
      hd: 'https://videos.pexels.com/video-files/8108223/8108223-hd_1366_720_25fps.mp4',
    },
    // Hero playlist: the hero cross-fades through these clips (3 or 4). Keep the first one the same as hero above.
    heroPlaylist: [
      { // students reading and writing at their desks
        sd: 'https://videos.pexels.com/video-files/8617459/8617459-sd_960_540_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/8617459/8617459-hd_1280_720_25fps.mp4',
      },
      { // a student writing in her notebook
        sd: 'https://videos.pexels.com/video-files/8617394/8617394-sd_960_540_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/8617394/8617394-hd_1280_720_25fps.mp4',
      },
      { // the teacher helps a student at her desk
        sd: 'https://videos.pexels.com/video-files/8617052/8617052-sd_960_540_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/8617052/8617052-hd_1280_720_25fps.mp4',
      },
      { // chemistry practical in the science lab
        sd: 'https://videos.pexels.com/video-files/10643516/10643516-sd_960_540_30fps.mp4',
        hd: 'https://videos.pexels.com/video-files/10643516/10643516-hd_1280_720_30fps.mp4',
      },
    ],
    // Videos inside the page sections. Each loads only when its section comes near the screen. null = photo only.
    sections: {
      // What we promise: students practising on a laptop in the computer class
      computers: {
        sd: 'https://videos.pexels.com/video-files/11025563/11025563-sd_960_506_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/11025563/11025563-hd_1366_720_25fps.mp4',
      },
      // Admission: students writing in class, faint behind the dark overlay
      admission: {
        sd: 'https://videos.pexels.com/video-files/8342363/8342363-sd_960_540_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/8342363/8342363-hd_1280_720_25fps.mp4',
      },
    },
  },

  // Levels shown as filter buttons on the programs section.
  levels: ['Matric', 'FSc', 'O/A Levels', 'Entry Test', 'Skills'],

  // Programs: monthly fee in PKR. batches: which timings exist. photo: a key from photos above.
  programs: [
    { name: 'Matric Science (9th and 10th)', level: 'Matric', photo: 'classroom', subjects: ['Physics', 'Chemistry', 'Biology', 'Mathematics', 'English'], batches: ['Morning', 'Evening'], fee: 4500 },
    { name: 'Matric Computer Science', level: 'Matric', photo: 'laptop', subjects: ['Computer Science', 'Mathematics', 'English'], batches: ['Evening'], fee: 4000 },
    { name: 'FSc Pre-Medical (1st and 2nd year)', level: 'FSc', photo: 'notes', subjects: ['Physics', 'Chemistry', 'Biology', 'English'], batches: ['Morning', 'Evening'], fee: 6500 },
    { name: 'FSc Pre-Engineering (1st and 2nd year)', level: 'FSc', photo: 'paperDesk', subjects: ['Physics', 'Chemistry', 'Mathematics', 'English'], batches: ['Morning', 'Evening'], fee: 6500 },
    { name: 'O Level (per subject group)', level: 'O/A Levels', photo: 'library', subjects: ['Physics', 'Chemistry', 'Mathematics', 'English', 'Computer Science'], batches: ['Evening'], fee: 7500 },
    { name: 'A Level (per subject group)', level: 'O/A Levels', photo: 'studyDesk', subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology'], batches: ['Evening'], fee: 9000 },
    { name: 'MDCAT Preparation', level: 'Entry Test', photo: 'highlighter', subjects: ['Biology', 'Chemistry', 'Physics', 'English'], batches: ['Morning', 'Evening'], fee: 8000 },
    { name: 'ECAT and NUST Test Preparation', level: 'Entry Test', photo: 'writing', subjects: ['Mathematics', 'Physics', 'Chemistry', 'English'], batches: ['Morning', 'Evening'], fee: 8000 },
    { name: 'Spoken English', level: 'Skills', photo: 'handsUp', subjects: ['Spoken English'], batches: ['Morning', 'Evening'], fee: 3500 },
    { name: 'Basic Computer Course', level: 'Skills', photo: 'laptop', subjects: ['MS Office', 'Typing', 'Internet basics'], batches: ['Morning', 'Evening'], fee: 3000 },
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

  // icon: one of ac, girls, group, test, notes, chat
  facilities: [
    { icon: 'ac', title: 'AC classrooms', text: 'Cool, well-lit rooms with a whiteboard and proper seating.' },
    { icon: 'girls', title: 'Separate girls batches', text: 'Girls study in their own batches with a safe, quiet environment.' },
    { icon: 'group', title: 'Small batches', text: 'We keep class size limited so every student can ask questions.' },
    { icon: 'test', title: 'Weekly tests', text: 'A short test every Saturday so weak topics are found early.' },
    { icon: 'notes', title: 'Notes and past papers', text: 'Printed notes and past papers are given with every program.' },
    { icon: 'chat', title: 'Parents updates', text: 'Attendance and test marks are shared with parents on WhatsApp.' },
  ],

  results: [
    'Every student gets a monthly progress report that shows test marks and attendance.',
    'We share each term\'s results with parents and plan extra help for weak subjects.',
    'Our students\' own results will be shown here once the academy adds them.',
  ],

  reviews: [
    { text: 'My son\'s weekly tests and the WhatsApp updates keep us informed. Teachers are patient.', who: 'Parent of a Matric student', stars: 5 },
    { text: 'The girls batch is well managed and the timings suit our school hours.', who: 'Parent of an FSc student', stars: 5 },
    { text: 'Entry test classes are organised and the mock tests felt like the real paper.', who: 'Parent of an MDCAT student', stars: 4 },
    { text: 'Spoken English classes gave my daughter the confidence to speak in class presentations.', who: 'Parent of a Spoken English student', stars: 5 },
  ],
};
