import { useState, useEffect } from 'react';

const HODDashboard = ({ hod, onLogout }) => {
  const [currentView, setCurrentView] = useState('dashboard');

  const renderContent = () => {
    switch (currentView) {
      case 'viewFaculty':
        return <ViewFaculty onBack={() => setCurrentView('dashboard')} />;
      case 'viewStudents':
        return <ViewStudents onBack={() => setCurrentView('dashboard')} />;
      case 'manageLeaves':
        return <ManageLeaves onBack={() => setCurrentView('dashboard')} />;
      case 'allLeaves':
        return <AllLeaves onBack={() => setCurrentView('dashboard')} />;
      default:
        return <DashboardHome hod={hod} setCurrentView={setCurrentView} />;
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        {renderContent()}
      </div>
    </div>
  );
};

const timetable = [
  { day: "Monday", periods: ["Aptitude & Verbal Reasoning", "DVT", "BREAK", "Advanced Python Programming", "Practical - APP/DVT", "LUNCH", "IPR", "Machine Learning", "Practical - ML"] },
  { day: "Tuesday", periods: ["Aptitude & Verbal Reasoning", "Mini Project", "BREAK", "Advanced Python Programming", "Practical - APP/DVT", "LUNCH", "BDA", "Machine Learning", "Practical - ML"] },
  { day: "Wednesday", periods: ["Aptitude & Verbal Reasoning", "ATCD", "BREAK", "Advanced Python Programming", "Practical - APP/DVT", "LUNCH", "ATCD", "Machine Learning", "Practical - ML"] },
  { day: "Thursday", periods: ["Aptitude & Verbal Reasoning", "IPR", "BREAK", "Advanced Python Programming", "Practical - APP/DVT", "LUNCH", "DVT", "Machine Learning", "Practical - ML"] },
  { day: "Friday", periods: ["Aptitude & Verbal Reasoning", "DVT", "BREAK", "Advanced Python Programming", "Soft Skills", "LUNCH", "ATCD", "Machine Learning", "Practical - ML"] },
  { day: "Saturday", periods: ["Aptitude & Verbal Reasoning", "BDA", "BREAK", "Advanced Python Programming", "Practical - APP/DVT", "LUNCH", "BDA", "Machine Learning", "Practical - ML"] }
];

const timings = [
  "09:15 - 10:05",
  "10:05 - 10:45",
  "10:45 - 11:00 (Break)",
  "11:00 - 11:50",
  "11:50 - 12:30",
  "12:30 - 01:20 (Lunch)",
  "01:20 - 02:10",
  "02:10 - 03:00",
  "03:00 - 03:50"
];

const subjects = {
  ATCD: "Automata Theory & Compiler Design",
  ML: "Machine Learning",
  BDA: "Big Data Analytics",
  DVT: "Data Visualization Techniques",
  APP: "Advanced Python Programming",
  IPR: "Intellectual Property Rights"
};

const timetableSection2 = [
  { day: "Monday", periods: ["CN", "DAA", "BREAK", "CV&R", "IDS", "LUNCH", "WT", "Library"] },
  { day: "Tuesday", periods: ["WT", "AECS Lab", "BREAK", "AECS Lab", "WT Lab", "LUNCH", "CV&R", "VR"] },
  { day: "Wednesday", periods: ["CN", "DAA", "BREAK", "CV&R", "WT", "LUNCH", "CN Lab", "IDS"] },
  { day: "Thursday", periods: ["CN", "KA&FA Lab", "BREAK", "KA&FA Lab", "WT", "LUNCH", "DAA", "IDS"] },
  { day: "Friday", periods: ["DAA", "DAA Lab", "BREAK", "DAA Lab", "WT", "LUNCH", "IDS", "CN"] },
  { day: "Saturday", periods: ["COI", "CV&R", "BREAK", "IDS", "QA", "LUNCH", "CN", "WT"] }
];

const classDetailsSection2 = [{
  classId: "CSE-DS-III-I-2",
  incharge: "V Soundarya",
  roomNo: "-",
  academicYear: "2025-26"
}];

const subjectsDataSection2 = [
  { subCode: "C0517", subjectName: "Design and Analysis of Algorithm", hours: 4, staffIncharge: ["P Navya"], mobileNo: ["9347706266"], staffCode: ["MREC-CSE-DS-59"] },
  { subCode: "C6703", subjectName: "Introduction to Data Science", hours: 4, staffIncharge: ["R Sanghavi"], mobileNo: ["9948465379"], staffCode: ["MREC-CSE-DS-57"] },
  { subCode: "C6201", subjectName: "Computer Networks", hours: 5, staffIncharge: ["Dr Aravindh"], mobileNo: ["9865003509"], staffCode: ["MREC-CSE-DS-64"] },
  { subCode: "C1203", subjectName: "Web Technologies", hours: 4, staffIncharge: ["V Soundarya"], mobileNo: ["7075652646"], staffCode: ["MREC-CSE-DS-62"] },
  { subCode: "C6609", subjectName: "Computer Vision and Robotics", hours: 4, staffIncharge: ["Dr Bhargav Krishna"], mobileNo: ["9912086272"], staffCode: ["MREC-CSE-DS-72"] },
  { subCode: "COM05", subjectName: "Constitution of India", hours: 1, staffIncharge: ["Mr Venkata Ramana"], mobileNo: ["9912608721"], staffCode: ["MREC-CSE-DS-63"] },
  { subCode: "C1204", subjectName: "Design and Analysis of Algorithm Lab", hours: 2, staffIncharge: ["P Navya", "K Surendra", "Ch Lavanya"], mobileNo: ["9347706266"], staffCode: ["MREC-CSE-DS-59"] },
  { subCode: "C6202", subjectName: "Computer Networks Lab", hours: 2, staffIncharge: ["Dr Aravindh", "K Uma Devi", "V Soundarya"], mobileNo: ["9865003509"], staffCode: ["MREC-CSE-DS-64"] },
  { subCode: "C6003", subjectName: "Advanced English Communication Skills", hours: 3, staffIncharge: ["Mr V Tulasirao"], mobileNo: ["804390035"], staffCode: ["MREC-HS-05"] },
  { subCode: "C0704", subjectName: "AI - KA&FA (Intelligent Systems)", hours: 3, staffIncharge: ["P Avani", "G Ramesh Babu"], mobileNo: ["9941995127"], staffCode: ["MREC-CSE-DS-167"] },
  { subCode: "COM03", subjectName: "Quantitative Aptitude & Verbal Reasoning", hours: 1, staffIncharge: ["G Ramesh Babu", "Dr Sree Hari"], mobileNo: ["9676534304"], staffCode: ["MREC-HS-04"] },
  { subCode: "MENTOR", subjectName: "Mentoring", hours: 1, staffIncharge: ["V Soundarya", "Dr Aravindh"], mobileNo: ["7075652646"], staffCode: ["MREC-CSE-DS-62"] },
  { subCode: "LIB", subjectName: "Library", hours: 1, staffIncharge: [], mobileNo: [], staffCode: [] }
];

const timetableSection1 = [
  { day: "Monday", periods: ["Aptitude & Verbal Reasoning", "Mini Project", "BREAK", "Advanced Python Programming", "Practical - APP/DVT", "LUNCH", "ATCD", "Machine Learning", "Practical - ML"] },
  { day: "Tuesday", periods: ["Aptitude & Verbal Reasoning", "ATCD", "BREAK", "Advanced Python Programming", "Practical - APP/DVT", "LUNCH", "DVT", "Machine Learning", "Practical - ML"] },
  { day: "Wednesday", periods: ["Aptitude & Verbal Reasoning", "BDA", "BREAK", "Advanced Python Programming", "Practical - APP/DVT", "LUNCH", "BDA", "Machine Learning", "Practical - ML"] },
  { day: "Thursday", periods: ["Aptitude & Verbal Reasoning", "DVT", "BREAK", "Advanced Python Programming", "Practical - APP/DVT", "LUNCH", "Soft Skills", "Machine Learning", "Practical - ML"] },
  { day: "Friday", periods: ["Aptitude & Verbal Reasoning", "IPR", "BREAK", "Advanced Python Programming", "Practical - APP/DVT", "LUNCH", "DVT", "Machine Learning", "Practical - ML"] },
  { day: "Saturday", periods: ["Aptitude & Verbal Reasoning", "BDA", "BREAK", "Advanced Python Programming", "Practical - APP/DVT", "LUNCH", "IPR", "Machine Learning", "Practical - ML"] }
];

const classInchargeSection1 = {
  name: "R M Priyanka",
  role: "Class Incharge",
  department: "Data Science",
  class: { year: "III", semester: "II", section: "1" },
  academicYear: "2025-26",
  effectiveFrom: "01-12-2025",
  roomNo: "101",
  subjectsHandling: ["Advanced Python Programming", "Practical - APP/DVT"],
  contact: { mobileNo: "9441319500", staffCode: "MREC-CSE-DS-??" }
};

const subjectsDataSection1 = [
  { subCode: "C1213", subjectName: "Automata Theory and Compiler Design", hours: 2, staffIncharge: ["D Rabiya Begum"], mobileNo: ["9398276059"], staffCode: ["MREC-CSE-CS-09"] },
  { subCode: "C6620", subjectName: "Machine Learning & Training", hours: 24, staffIncharge: ["U Shireesha"], mobileNo: ["8978938442"], staffCode: ["MREC-CSE-DS-16"] },
  { subCode: "C6705", subjectName: "Big Data Analytics", hours: 3, staffIncharge: ["J Niveditha"], mobileNo: ["9014157381"], staffCode: ["MREC-CSE-DS-18"] },
  { subCode: "C6707", subjectName: "Data Visualization Techniques", hours: 3, staffIncharge: ["Dr V Ramu"], mobileNo: ["8309175449"], staffCode: ["MREC-CSE-DS-16"] },
  { subCode: "C6230", subjectName: "Advanced Python Programming & Training", hours: 24, staffIncharge: ["Mrs Priyanka"], mobileNo: ["9441319500"], staffCode: ["MREC-CSE-DS-??"] },
  { subCode: "C00M6", subjectName: "Intellectual Property Rights", hours: 2, staffIncharge: ["G Sri Kanth"], mobileNo: ["9704663274"], staffCode: [] },
  { subCode: "TRAINING", subjectName: "Training", hours: 24, staffIncharge: ["A Mounika"], mobileNo: ["7032851185"], staffCode: [] },
  { subCode: "C6708", subjectName: "Practical - APP/DVT", hours: 6, staffIncharge: ["R M Priyanka", "D Rabiya Begum"], mobileNo: ["9441319500"], staffCode: [] },
  { subCode: "C6626", subjectName: "Practical - ML", hours: 6, staffIncharge: ["U Shireesha", "Sri Lath"], mobileNo: ["8978938442"], staffCode: ["MREC-CSE-DS-16"] },
  { subCode: "C00P1", subjectName: "Mini Project", hours: 1, staffIncharge: ["G Sri Kanth"], mobileNo: ["9704663274"], staffCode: [] }
];

const classDetails = [
  {
    classId: "CSE-DS-III-II-3",
    incharge: "Ch. Lavanya",
    roomNo: "106",
    academicYear: "2025-26"
  }
];

const subjectsData = [
  { subCode: "C1213", subjectName: "Automata Theory and Compiler Design", type: "Theory", hours: 3, staffIncharge: ["D Rabiya Begum"], mobileNo: ["9398276059"], staffCode: ["MREC-CSE-DS-60"] },
  { subCode: "C6620", subjectName: "Machine Learning & Training", type: "Theory + Practical", hours: 24, staffIncharge: ["T Lavanya"], mobileNo: ["9032565785"], staffCode: ["MREC-CSE-DS-61"] },
  { subCode: "C6705", subjectName: "Big Data Analytics", type: "Theory", hours: 3, staffIncharge: ["Ch Lavanya"], mobileNo: ["9032565785"], staffCode: ["MREC-CSE-DS-64"] },
  { subCode: "C6707", subjectName: "Data Visualization Techniques", type: "Theory", hours: 3, staffIncharge: ["Dr B Hari Krishna"], mobileNo: ["9912086272"], staffCode: ["MREC-CSE-DS-72"] },
  { subCode: "C6230", subjectName: "Advanced Python Programming & Training", type: "Theory + Practical", hours: 24, staffIncharge: ["V Soundarya"], mobileNo: ["7075652646"], staffCode: ["MREC-CSE-DS-63"] },
  { subCode: "C00M6", subjectName: "Intellectual Property Rights", type: "Theory", hours: 2, staffIncharge: ["G Srikanth"], mobileNo: ["9704663274"], staffCode: ["MREC-CSE-DS-67"] },
  { subCode: "C6708", subjectName: "Practical - APP/DVT", type: "Practical", hours: 6, staffIncharge: ["Dr B Hari Krishna", "D Rabiya Begum"], mobileNo: ["9948466379"], staffCode: ["MREC-CSE-DS-57"] },
  { subCode: "C6626", subjectName: "Practical - ML", type: "Practical", hours: 6, staffIncharge: ["T Lavanya", "Ch Lavanya"], mobileNo: ["9032565785"], staffCode: ["MREC-CSE-DS-68"] },
  { subCode: "C00P1", subjectName: "Mini Project", type: "Project", hours: 1, staffIncharge: ["G Srikanth"], mobileNo: ["9704663274"], staffCode: ["MREC-CSE-DS-69"] }
];

const DashboardHome = ({ hod, setCurrentView }) => {
  const [selectedSection, setSelectedSection] = useState('C');

  const getSectionData = () => {
    if (selectedSection === 'A') {
      return {
        title: '3rd Year DS-A Section Time Table',
        timetableData: timetableSection1,
        classDetailsData: [{ classId: 'CSE-DS-III-II-1', incharge: classInchargeSection1.name, roomNo: classInchargeSection1.roomNo, academicYear: classInchargeSection1.academicYear }],
        subjectsTable: subjectsDataSection1
      };
    }
    if (selectedSection === 'B') {
      return {
        title: '3rd Year DS-B Section Time Table',
        timetableData: timetableSection2,
        classDetailsData: classDetailsSection2,
        subjectsTable: subjectsDataSection2
      };
    }
    return {
      title: '3rd Year DS-C Section Time Table',
      timetableData: timetable,
      classDetailsData: classDetails,
      subjectsTable: subjectsData
    };
  };

  const section = getSectionData();
  return (
    <div style={styles.content}>
      <div style={styles.welcomeCard}>
        <h2 style={styles.welcomeText}>Welcome, {hod.hodName}!</h2>
        <p style={styles.hodId}>HOD ID: {hod.hodId}</p>
      </div>

      <div style={styles.cardsContainer}>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>HOD Information</h3>
          <div style={styles.infoGrid}>
            <div style={styles.infoItem}>
              <span style={styles.label}>Full Name:</span>
              <span style={styles.value}>{hod.hodName}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.label}>HOD ID:</span>
              <span style={styles.value}>{hod.hodId}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.label}>Branch:</span>
              <span style={styles.value}>{hod.branch}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.label}>Education:</span>
              <span style={styles.value}>{hod.education}</span>
            </div>
          </div>
        </div>

        <div style={styles.actionBoxesContainer}>
          <div style={styles.actionBox} onClick={() => setCurrentView('viewFaculty')}>
            <div style={styles.actionIcon}>👨🏫</div>
            <h3 style={styles.actionTitle}>View Faculty</h3>
            <p style={styles.actionDesc}>See all faculty members</p>
          </div>

          <div style={styles.actionBox} onClick={() => setCurrentView('viewStudents')}>
            <div style={styles.actionIcon}>👥</div>
            <h3 style={styles.actionTitle}>View Students</h3>
            <p style={styles.actionDesc}>See all students data</p>
          </div>

          <div style={styles.actionBox} onClick={() => setCurrentView('manageLeaves')}>
            <div style={styles.actionIcon}>📋</div>
            <h3 style={styles.actionTitle}>Manage Leaves</h3>
            <p style={styles.actionDesc}>Approve/reject leave requests</p>
          </div>

          <div style={styles.actionBox} onClick={() => setCurrentView('allLeaves')}>
            <div style={styles.actionIcon}>📄</div>
            <h3 style={styles.actionTitle}>All Leaves</h3>
            <p style={styles.actionDesc}>View all leave details</p>
          </div>
        </div>
      </div>

      <div style={styles.timetableSection}>
        <div style={styles.sectionSelectorRow}>
          <h2 style={styles.classHeading}>{section.title}</h2>
          <div style={styles.sectionSelector}>
            <label style={styles.selectorLabel}>Select Section:</label>
            <select
              value={selectedSection}
              onChange={(e) => setSelectedSection(e.target.value)}
              style={styles.selectorDropdown}
            >
              <option value="A">3rd Year DS - Section A</option>
              <option value="B">3rd Year DS - Section B</option>
              <option value="C">3rd Year DS - Section C</option>
            </select>
          </div>
        </div>

        <div style={styles.classDetailsRow}>
          {section.classDetailsData.map((cls, index) => (
            <div key={index} style={styles.classDetailsBox}>
              <div style={styles.classDetailItem}>
                <span style={styles.classDetailLabel}>Class ID</span>
                <span style={styles.classDetailValue}>{cls.classId}</span>
              </div>
              <div style={styles.classDetailItem}>
                <span style={styles.classDetailLabel}>Class Incharge</span>
                <span style={styles.classDetailValue}>{cls.incharge}</span>
              </div>
              <div style={styles.classDetailItem}>
                <span style={styles.classDetailLabel}>Room No</span>
                <span style={styles.classDetailValue}>{cls.roomNo}</span>
              </div>
              <div style={styles.classDetailItem}>
                <span style={styles.classDetailLabel}>Academic Year</span>
                <span style={styles.classDetailValue}>{cls.academicYear}</span>
              </div>

            </div>
          ))}
        </div>

        <h3 style={styles.timetableTitle}>Weekly Timetable</h3>
        <div style={styles.subjectLegend}>
          {Object.entries(subjects).map(([code, name]) => (
            <span key={code} style={styles.legendItem}><strong>{code}</strong>: {name}</span>
          ))}
        </div>
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.thDay}>Day / Time</th>
                {timings.map((time, index) => (
                  <th key={index} style={{
                    ...styles.th,
                    backgroundColor: time.includes('Break') ? '#e65c00' : time.includes('Lunch') ? '#2e7d32' : '#e65c00'
                  }}>
                    {time}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.timetableData.map((row, rowIndex) => (
                <tr key={row.day} style={{ backgroundColor: rowIndex % 2 === 0 ? 'white' : '#fafafa' }}>
                  <td style={styles.tdDay}>{row.day}</td>
                  {row.periods.map((period, colIndex) => {
                    const isBreak = period === 'BREAK';
                    const isLunch = period === 'LUNCH';
                    const isPractical = period.startsWith('Practical');
                    return (
                      <td key={colIndex} style={{
                        ...styles.td,
                        backgroundColor: isBreak ? '#fff3e0' : isLunch ? '#e8f5e9' : isPractical ? '#f3e5f5' : 'inherit',
                        color: isBreak ? '#e65c00' : isLunch ? '#2e7d32' : isPractical ? '#6a1b9a' : '#333',
                        fontWeight: isBreak || isLunch ? 'bold' : '500'
                      }}>
                        {period}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 style={{ ...styles.timetableTitle, marginTop: '35px' }}>Subject Details & Staff Incharge</h3>
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={{ ...styles.th, backgroundColor: '#bf360c' }}>Sub Code</th>
                <th style={{ ...styles.th, backgroundColor: '#bf360c' }}>Subject Name</th>
                <th style={{ ...styles.th, backgroundColor: '#bf360c' }}>Hours</th>
                <th style={{ ...styles.th, backgroundColor: '#bf360c' }}>Staff Incharge</th>
                <th style={{ ...styles.th, backgroundColor: '#bf360c' }}>Mobile No</th>
                <th style={{ ...styles.th, backgroundColor: '#bf360c' }}>Staff Code</th>
              </tr>
            </thead>
            <tbody>
              {section.subjectsTable.map((sub, index) => (
                <tr key={sub.subCode} style={{ backgroundColor: index % 2 === 0 ? 'white' : '#fafafa' }}>
                  <td style={{ ...styles.td, fontWeight: 'bold', color: '#e65c00' }}>{sub.subCode}</td>
                  <td style={{ ...styles.td, textAlign: 'left' }}>{sub.subjectName}</td>
                  <td style={styles.td}>{sub.hours}</td>
                  <td style={{ ...styles.td, textAlign: 'left' }}>{sub.staffIncharge.join(', ')}</td>
                  <td style={styles.td}>{sub.mobileNo.join(', ')}</td>
                  <td style={styles.td}>{sub.staffCode.length > 0 ? sub.staffCode.join(', ') : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const ViewFaculty = ({ onBack }) => {
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchFaculty();
  }, []);

  const fetchFaculty = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/hod/faculty');
      const data = await response.json();
      setFaculty(data.faculty);
    } catch (error) {
      console.error('Error fetching faculty:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredFaculty = faculty.filter(fac =>
    fac.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    fac.facultyId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (selectedFaculty) {
    return (
      <div style={styles.content}>
        <button onClick={() => setSelectedFaculty(null)} style={styles.backBtn}>← Back to Faculty List</button>
        <div style={styles.detailCard}>
          <h2 style={styles.detailTitle}>{selectedFaculty.fullName}</h2>
          <div style={styles.detailGrid}>
            <div style={styles.detailSection}>
              <h3 style={styles.sectionTitle}>Faculty Information</h3>
              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>Faculty ID:</span>
                <span style={styles.detailValue}>{selectedFaculty.facultyId}</span>
              </div>
              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>Full Name:</span>
                <span style={styles.detailValue}>{selectedFaculty.fullName}</span>
              </div>
              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>Department:</span>
                <span style={styles.detailValue}>{selectedFaculty.department}</span>
              </div>
              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>Education:</span>
                <span style={styles.detailValue}>{selectedFaculty.education}</span>
              </div>
              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>Total Leaves:</span>
                <span style={styles.detailValue}>{selectedFaculty.totalLeaves}</span>
              </div>
              <h4 style={styles.subSectionTitle}>Subjects Teaching</h4>
              <div style={styles.subjectsList}>
                {selectedFaculty.subjects.map((subject, index) => (
                  <span key={index} style={styles.subject}>{subject}</span>
                ))}
              </div>
            </div>
            
            <div style={styles.detailSection}>
              <h3 style={styles.sectionTitle}>Leave History</h3>
              {selectedFaculty.leaves && selectedFaculty.leaves.length > 0 ? (
                <div style={styles.leavesContainer}>
                  {selectedFaculty.leaves.map((leave, index) => (
                    <div key={index} style={styles.leaveItem}>
                      <div style={styles.leaveItemHeader}>
                        <span style={{
                          ...styles.statusBadge,
                          backgroundColor: leave.status === 'approved' ? '#2e7d32' : 
                                         leave.status === 'rejected' ? '#e74c3c' : '#f39c12'
                        }}>
                          {leave.status.toUpperCase()}
                        </span>
                      </div>
                      <p><strong>Reason:</strong> {leave.reason}</p>
                      <p><strong>Duration:</strong> {new Date(leave.startDate).toLocaleDateString()} - {new Date(leave.endDate).toLocaleDateString()}</p>
                      <p><strong>Applied:</strong> {new Date(leave.appliedDate).toLocaleDateString()}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={styles.noLeaves}>No leave applications found</p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.content}>
      <button onClick={onBack} style={styles.backBtn}>← Back to Dashboard</button>
      <div style={styles.dataContainer}>
        <h2 style={styles.formTitle}>All Faculty Members</h2>
        <div style={styles.searchBar}>
          <input
            type="text"
            placeholder="Search by faculty name or faculty ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={styles.searchInput}
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} style={styles.clearBtn}>Clear</button>
          )}
        </div>
        <p style={styles.resultCount}>
          Showing {filteredFaculty.length} of {faculty.length} faculty members
        </p>
        {loading ? (
          <div style={styles.loading}>Loading faculty...</div>
        ) : filteredFaculty.length === 0 ? (
          <div style={styles.noResults}>No faculty found matching "{searchQuery}"</div>
        ) : (
          <div style={styles.dataGrid}>
            {filteredFaculty.map((fac) => (
              <div 
                key={fac.facultyId} 
                style={styles.dataCard}
                onClick={() => setSelectedFaculty(fac)}
              >
                <h3 style={styles.dataName}>{fac.fullName}</h3>
                <p style={styles.dataId}>Faculty ID: {fac.facultyId}</p>
                <div style={styles.dataInfo}>
                  <p><strong>Department:</strong> {fac.department}</p>
                  <p><strong>Education:</strong> {fac.education}</p>
                  <p><strong>Total Leaves:</strong> {fac.totalLeaves}</p>
                </div>
                <div style={styles.clickHint}>Click for details</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const ViewStudents = ({ onBack }) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/hod/students');
      const data = await response.json();
      setStudents(data.students);
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredStudents = students.filter(student =>
    student.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.rollNo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (selectedStudent) {
    const attendanceColor = selectedStudent.attendancePercentage >= 75 ? '#2e7d32' : '#e65c00';
    const attendanceBg = selectedStudent.attendancePercentage >= 75 ? '#e8f5e9' : '#fff3e0';
    const hasBacklogs = selectedStudent.backlogSubjects && selectedStudent.backlogSubjects.length > 0;

    return (
      <div style={styles.content}>
        <button onClick={() => setSelectedStudent(null)} style={styles.backBtn}>← Back to Students List</button>
        <div style={styles.detailCard}>
          <h2 style={styles.detailTitle}>{selectedStudent.fullName}</h2>

          <div style={styles.highlightRow}>
            <div style={{ ...styles.highlightBox, backgroundColor: attendanceBg, border: `2px solid ${attendanceColor}` }}>
              <span style={{ ...styles.highlightLabel, color: attendanceColor }}>Attendance</span>
              <span style={{ ...styles.highlightValue, color: attendanceColor }}>{selectedStudent.attendancePercentage}%</span>
              <span style={{ ...styles.highlightStatus, color: attendanceColor }}>
                {selectedStudent.attendancePercentage >= 75 ? 'Good Standing' : 'Below Required 75%'}
              </span>
            </div>
            <div style={{ ...styles.highlightBox, backgroundColor: hasBacklogs ? '#fff3e0' : '#e8f5e9', border: `2px solid ${hasBacklogs ? '#e65c00' : '#2e7d32'}` }}>
              <span style={{ ...styles.highlightLabel, color: hasBacklogs ? '#e65c00' : '#2e7d32' }}>Backlogs</span>
              <span style={{ ...styles.highlightValue, color: hasBacklogs ? '#e65c00' : '#2e7d32' }}>{hasBacklogs ? selectedStudent.backlogSubjects.length : 0}</span>
              <span style={{ ...styles.highlightStatus, color: hasBacklogs ? '#e65c00' : '#2e7d32' }}>
                {hasBacklogs ? 'Has Pending Backlogs' : 'No Backlogs'}
              </span>
            </div>
            <div style={{ ...styles.highlightBox, backgroundColor: '#fff3e0', border: '2px solid #e65c00' }}>
              <span style={{ ...styles.highlightLabel, color: '#e65c00' }}>Days Present</span>
              <span style={{ ...styles.highlightValue, color: '#e65c00' }}>{selectedStudent.totalDaysPresent || 0}/{selectedStudent.totalDays || 0}</span>
              <span style={{ ...styles.highlightStatus, color: '#e65c00' }}>Classes Attended</span>
            </div>
            <div style={{ ...styles.highlightBox, backgroundColor: '#e8f5e9', border: '2px solid #2e7d32' }}>
              <span style={{ ...styles.highlightLabel, color: '#2e7d32' }}>CGPA</span>
              <span style={{ ...styles.highlightValue, color: '#2e7d32' }}>{selectedStudent.cgpa}</span>
              <span style={{ ...styles.highlightStatus, color: '#2e7d32' }}>{selectedStudent.cgpa >= 7 ? 'Good Performance' : 'Needs Improvement'}</span>
            </div>
          </div>

          <div style={styles.detailGrid}>
            <div style={styles.detailSection}>
              <h3 style={styles.sectionTitle}>Personal Information</h3>
              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>Roll Number:</span>
                <span style={styles.detailValue}>{selectedStudent.rollNo}</span>
              </div>
              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>Full Name:</span>
                <span style={styles.detailValue}>{selectedStudent.fullName}</span>
              </div>
              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>Father's Name:</span>
                <span style={styles.detailValue}>{selectedStudent.fatherName}</span>
              </div>
              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>Mother's Name:</span>
                <span style={styles.detailValue}>{selectedStudent.motherName}</span>
              </div>
              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>Phone Number:</span>
                <span style={styles.detailValue}>{selectedStudent.phoneNo}</span>
              </div>
              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>Address:</span>
                <span style={styles.detailValue}>{selectedStudent.address}</span>
              </div>
            </div>

            <div style={styles.detailSection}>
              <h3 style={styles.sectionTitle}>Academic Information</h3>
              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>CGPA:</span>
                <span style={{ ...styles.detailValue, backgroundColor: '#e8f5e9', color: '#2e7d32', padding: '4px 12px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' }}>{selectedStudent.cgpa}</span>
              </div>
              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>Attendance:</span>
                <span style={{ ...styles.detailValue, backgroundColor: attendanceBg, color: attendanceColor, padding: '4px 12px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' }}>{selectedStudent.attendancePercentage}%</span>
              </div>
              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>Days Present:</span>
                <span style={styles.detailValue}>{selectedStudent.totalDaysPresent || 0}</span>
              </div>
              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>Total Days:</span>
                <span style={styles.detailValue}>{selectedStudent.totalDays || 0}</span>
              </div>

              <h4 style={styles.subSectionTitle}>Backlog Subjects</h4>
              <div style={styles.backlogContainer}>
                {hasBacklogs ? (
                  selectedStudent.backlogSubjects.map((subject, index) => (
                    <span key={index} style={styles.backlogSubject}>{subject}</span>
                  ))
                ) : (
                  <span style={styles.noBacklog}>No Backlog Subjects</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.content}>
      <button onClick={onBack} style={styles.backBtn}>← Back to Dashboard</button>
      <div style={styles.dataContainer}>
        <h2 style={styles.formTitle}>All Students</h2>
        <div style={styles.searchBar}>
          <input
            type="text"
            placeholder="Search by student name or roll number..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={styles.searchInput}
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} style={styles.clearBtn}>Clear</button>
          )}
        </div>
        <p style={styles.resultCount}>Showing {filteredStudents.length} of {students.length} students</p>
        {loading ? (
          <div style={styles.loading}>Loading students...</div>
        ) : filteredStudents.length === 0 ? (
          <div style={styles.noResults}>No students found matching "{searchQuery}"</div>
        ) : (
          <div style={styles.dataGrid}>
            {filteredStudents.map((student) => (
              <div
                key={student.rollNo}
                style={styles.dataCard}
                onClick={() => setSelectedStudent(student)}
              >
                <h3 style={styles.dataName}>{student.fullName}</h3>
                <p style={styles.dataId}>Roll No: {student.rollNo}</p>
                <div style={styles.dataInfo}>
                  <p><strong>CGPA:</strong> {student.cgpa}</p>
                  <p style={{ color: student.attendancePercentage < 75 ? '#e65c00' : '#2e7d32', fontWeight: 'bold' }}>
                    <strong>Attendance:</strong> {student.attendancePercentage}%
                    {student.attendancePercentage < 75 ? ' - Low' : ' - Good'}
                  </p>
                  <p style={{ color: student.backlogSubjects && student.backlogSubjects.length > 0 ? '#e65c00' : '#2e7d32', fontWeight: 'bold' }}>
                    <strong>Backlogs:</strong> {student.backlogSubjects ? student.backlogSubjects.length : 0}
                  </p>
                </div>
                <div style={styles.clickHint}>Click for details</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const ManageLeaves = ({ onBack }) => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/hod/leaves');
      const data = await response.json();
      setLeaves(data.leaves);
    } catch (error) {
      console.error('Error fetching leaves:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateLeaveStatus = async (facultyId, leaveId, status) => {
    setUpdating(leaveId);
    try {
      const response = await fetch('http://localhost:5000/api/hod/update-leave-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ facultyId, leaveId, status })
      });

      if (response.ok) {
        fetchLeaves();
      }
    } catch (error) {
      console.error('Error updating leave status:', error);
    } finally {
      setUpdating(null);
    }
  };

  return (
    <div style={styles.content}>
      <button onClick={onBack} style={styles.backBtn}>← Back to Dashboard</button>
      <div style={styles.dataContainer}>
        <h2 style={styles.formTitle}>Leave Management</h2>
        {loading ? (
          <div style={styles.loading}>Loading leaves...</div>
        ) : (
          <div style={styles.leavesGrid}>
            {leaves.map((leave) => (
              <div key={leave.leaveId} style={styles.leaveCard}>
                <div style={styles.leaveHeader}>
                  <h3 style={styles.facultyName}>{leave.facultyName}</h3>
                  <span style={{
                    ...styles.statusBadge,
                    backgroundColor: leave.status === 'approved' ? '#2e7d32' : 
                                   leave.status === 'rejected' ? '#e74c3c' : '#f39c12'
                  }}>
                    {leave.status.toUpperCase()}
                  </span>
                </div>
                <p style={styles.facultyId}>Faculty ID: {leave.facultyId}</p>
                <div style={styles.leaveDetails}>
                  <p><strong>Reason:</strong> {leave.reason}</p>
                  <p><strong>Assigned To:</strong> {leave.assignedTo}</p>
                  <p><strong>Start Date:</strong> {new Date(leave.startDate).toLocaleDateString()}</p>
                  <p><strong>End Date:</strong> {new Date(leave.endDate).toLocaleDateString()}</p>
                  <p><strong>Applied Date:</strong> {new Date(leave.appliedDate).toLocaleDateString()}</p>
                </div>
                {leave.status === 'pending' && (
                  <div style={styles.actionButtons}>
                    <button
                      onClick={() => updateLeaveStatus(leave.facultyId, leave.leaveId, 'approved')}
                      disabled={updating === leave.leaveId}
                      style={{...styles.actionBtn, ...styles.approveBtn}}
                    >
                      {updating === leave.leaveId ? 'Updating...' : 'Approve'}
                    </button>
                    <button
                      onClick={() => updateLeaveStatus(leave.facultyId, leave.leaveId, 'rejected')}
                      disabled={updating === leave.leaveId}
                      style={{...styles.actionBtn, ...styles.rejectBtn}}
                    >
                      {updating === leave.leaveId ? 'Updating...' : 'Reject'}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const AllLeaves = ({ onBack }) => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/hod/leaves');
      const data = await response.json();
      setLeaves(data.leaves);
    } catch (error) {
      console.error('Error fetching leaves:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.content}>
      <button onClick={onBack} style={styles.backBtn}>← Back to Dashboard</button>
      <div style={styles.dataContainer}>
        <h2 style={styles.formTitle}>All Leave Applications</h2>
        {loading ? (
          <div style={styles.loading}>Loading leaves...</div>
        ) : (
          <div style={styles.leavesGrid}>
            {leaves.map((leave) => (
              <div key={leave.leaveId} style={styles.leaveCard}>
                <div style={styles.leaveHeader}>
                  <h3 style={styles.facultyName}>{leave.facultyName}</h3>
                  <span style={{
                    ...styles.statusBadge,
                    backgroundColor: leave.status === 'approved' ? '#2e7d32' : 
                                   leave.status === 'rejected' ? '#e74c3c' : '#f39c12'
                  }}>
                    {leave.status.toUpperCase()}
                  </span>
                </div>
                <p style={styles.facultyId}>Faculty ID: {leave.facultyId}</p>
                <div style={styles.leaveDetails}>
                  <p><strong>Reason:</strong> {leave.reason}</p>
                  <p><strong>Assigned To:</strong> {leave.assignedTo}</p>
                  <p><strong>Start Date:</strong> {new Date(leave.startDate).toLocaleDateString()}</p>
                  <p><strong>End Date:</strong> {new Date(leave.endDate).toLocaleDateString()}</p>
                  <p><strong>Applied Date:</strong> {new Date(leave.appliedDate).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
    fontFamily: 'Arial, sans-serif'
  },
  content: {
    padding: '30px 40px'
  },
  welcomeCard: {
    backgroundColor: '#e65c00',
    padding: '30px',
    borderRadius: '10px',
    marginBottom: '30px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    textAlign: 'center',
    color: 'white'
  },
  welcomeText: {
    margin: '0 0 10px 0',
    fontSize: '28px',
    fontWeight: 'bold'
  },
  hodId: {
    margin: 0,
    fontSize: '18px',
    opacity: 0.9
  },
  cardsContainer: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '30px'
  },
  card: {
    backgroundColor: 'white',
    padding: '25px',
    borderRadius: '10px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    border: '1px solid #e1e8ed'
  },
  cardTitle: {
    margin: '0 0 20px 0',
    color: '#e65c00',
    fontSize: '20px',
    fontWeight: 'bold',
    borderBottom: '2px solid #2e7d32',
    paddingBottom: '10px'
  },
  infoGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  infoItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 0',
    borderBottom: '1px solid #ecf0f1'
  },
  label: {
    fontWeight: 'bold',
    color: '#34495e',
    fontSize: '14px'
  },
  value: {
    color: '#2c3e50',
    fontSize: '14px',
    fontWeight: '500'
  },
  actionBoxesContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '20px'
  },
  actionBox: {
    backgroundColor: 'white',
    padding: '30px 20px',
    borderRadius: '10px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'transform 0.3s, box-shadow 0.3s',
    border: '2px solid transparent'
  },
  actionIcon: {
    fontSize: '40px',
    marginBottom: '15px'
  },
  actionTitle: {
    margin: '0 0 10px 0',
    color: '#e65c00',
    fontSize: '18px',
    fontWeight: 'bold'
  },
  actionDesc: {
    margin: 0,
    color: '#7f8c8d',
    fontSize: '14px'
  },
  backBtn: {
    backgroundColor: '#95a5a6',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '5px',
    cursor: 'pointer',
    marginBottom: '20px',
    fontSize: '14px'
  },
  dataContainer: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
  },
  formTitle: {
    margin: '0 0 25px 0',
    color: '#e65c00',
    fontSize: '24px',
    fontWeight: 'bold',
    textAlign: 'center'
  },
  dataGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '20px'
  },
  dataCard: {
    backgroundColor: '#f8f9fa',
    padding: '20px',
    borderRadius: '8px',
    border: '1px solid #e9ecef',
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s'
  },
  clickHint: {
    marginTop: '10px',
    fontSize: '12px',
    color: '#6c757d',
    fontStyle: 'italic',
    textAlign: 'center'
  },
  detailCard: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
  },
  detailTitle: {
    margin: '0 0 30px 0',
    color: '#e65c00',
    fontSize: '28px',
    fontWeight: 'bold',
    textAlign: 'center',
    borderBottom: '3px solid #2e7d32',
    paddingBottom: '15px'
  },
  detailGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '40px'
  },
  detailSection: {
    backgroundColor: '#f8f9fa',
    padding: '25px',
    borderRadius: '8px',
    border: '1px solid #e9ecef'
  },
  sectionTitle: {
    margin: '0 0 20px 0',
    color: '#e65c00',
    fontSize: '20px',
    fontWeight: 'bold',
    borderBottom: '2px solid #2e7d32',
    paddingBottom: '8px'
  },
  subSectionTitle: {
    margin: '20px 0 10px 0',
    color: '#e65c00',
    fontSize: '16px',
    fontWeight: 'bold'
  },
  detailItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 0',
    borderBottom: '1px solid #dee2e6'
  },
  detailLabel: {
    fontWeight: 'bold',
    color: '#495057',
    fontSize: '14px'
  },
  detailValue: {
    color: '#2c3e50',
    fontSize: '14px',
    fontWeight: '500'
  },
  cgpaValue: {
    backgroundColor: '#2e7d32',
    color: 'white',
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '12px'
  },
  attendanceValue: {
    backgroundColor: 'white',
    color: 'white',
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '12px'
  },
  backlogContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    marginTop: '10px'
  },
  backlogSubject: {
    backgroundColor: '#e74c3c',
    color: 'white',
    padding: '6px 12px',
    borderRadius: '15px',
    fontSize: '12px',
    fontWeight: 'bold'
  },
  noBacklog: {
    color: '#2e7d32',
    fontWeight: 'bold',
    fontSize: '14px',
    fontStyle: 'italic'
  },
  leavesContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  leaveItem: {
    backgroundColor: 'white',
    padding: '15px',
    borderRadius: '6px',
    border: '1px solid #dee2e6'
  },
  leaveItemHeader: {
    display: 'flex',
    justifyContent: 'flex-end',
    marginBottom: '10px'
  },
  noLeaves: {
    color: '#6c757d',
    fontStyle: 'italic',
    textAlign: 'center',
    padding: '20px'
  },
  dataName: {
    margin: '0 0 5px 0',
    color: '#e65c00',
    fontSize: '18px',
    fontWeight: 'bold'
  },
  dataId: {
    margin: '0 0 15px 0',
    color: '#6c757d',
    fontSize: '14px'
  },
  dataInfo: {
    fontSize: '14px',
    lineHeight: '1.5'
  },
  subjectsContainer: {
    marginTop: '10px'
  },
  subjectsList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '5px',
    marginTop: '5px'
  },
  subject: {
    backgroundColor: '#2e7d32',
    color: 'white',
    padding: '3px 8px',
    borderRadius: '12px',
    fontSize: '11px',
    fontWeight: 'bold'
  },
  leavesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '20px'
  },
  leaveCard: {
    backgroundColor: '#f8f9fa',
    padding: '20px',
    borderRadius: '8px',
    border: '1px solid #e9ecef'
  },
  leaveHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px'
  },
  facultyName: {
    margin: 0,
    color: '#e65c00',
    fontSize: '18px',
    fontWeight: 'bold'
  },
  facultyId: {
    margin: '0 0 15px 0',
    color: '#6c757d',
    fontSize: '14px'
  },
  statusBadge: {
    color: 'white',
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: 'bold'
  },
  leaveDetails: {
    fontSize: '14px',
    lineHeight: '1.5',
    marginBottom: '15px'
  },
  actionButtons: {
    display: 'flex',
    gap: '10px'
  },
  actionBtn: {
    padding: '8px 16px',
    border: 'none',
    borderRadius: '5px',
    fontSize: '14px',
    fontWeight: 'bold',
    cursor: 'pointer',
    flex: 1
  },
  approveBtn: {
    backgroundColor: '#2e7d32',
    color: 'white'
  },
  rejectBtn: {
    backgroundColor: '#e74c3c',
    color: 'white'
  },
  timetableSection: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    marginTop: '30px'
  },
  classHeading: {
    color: 'white',
    fontSize: '20px',
    fontWeight: 'bold',
    textAlign: 'center',
    backgroundColor: '#bf360c',
    padding: '12px 20px',
    borderRadius: '8px',
    marginBottom: '0',
    letterSpacing: '1px',
    flex: 1
  },
  sectionSelectorRow: {
    display: 'flex',
    alignItems: 'stretch',
    justifyContent: 'space-between',
    gap: '20px',
    marginBottom: '25px'
  },
  sectionSelector: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    backgroundColor: '#fff3e0',
    padding: '12px 15px',
    borderRadius: '8px',
    border: '2px solid #e65c00',
    height: '100%',
    boxSizing: 'border-box'
  },
  selectorLabel: {
    fontWeight: 'bold',
    color: '#e65c00',
    fontSize: '14px',
    whiteSpace: 'nowrap'
  },
  selectorDropdown: {
    padding: '8px 12px',
    border: '1px solid #e65c00',
    borderRadius: '6px',
    fontSize: '14px',
    color: '#333',
    backgroundColor: 'white',
    cursor: 'pointer',
    outline: 'none'
  },
  inchargeBox: {
    backgroundColor: '#fff3e0',
    border: '1px solid #e65c00',
    borderRadius: '8px',
    padding: '15px 20px',
    marginBottom: '20px'
  },
  inchargeTitle: {
    color: '#e65c00',
    fontSize: '15px',
    fontWeight: 'bold',
    marginBottom: '10px'
  },
  inchargeGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '10px',
    fontSize: '14px',
    color: '#444'
  },
  classDetailsRow: {
    display: 'flex',
    marginBottom: '25px'
  },
  classDetailsBox: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    width: '100%',
    border: '2px solid #e65c00',
    borderRadius: '8px',
    overflow: 'hidden'
  },
  classDetailItem: {
    display: 'flex',
    flexDirection: 'column',
    padding: '12px 20px',
    borderRight: '1px solid #e65c00',
    backgroundColor: 'white'
  },
  classDetailLabel: {
    fontSize: '11px',
    fontWeight: 'bold',
    color: '#e65c00',
    textTransform: 'uppercase',
    marginBottom: '4px'
  },
  classDetailValue: {
    fontSize: '15px',
    fontWeight: 'bold',
    color: '#333'
  },
  timetableTitle: {
    color: '#e65c00',
    fontSize: '22px',
    fontWeight: 'bold',
    marginBottom: '15px',
    borderBottom: '2px solid #2e7d32',
    paddingBottom: '10px'
  },
  subjectLegend: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    marginBottom: '20px',
    padding: '15px',
    backgroundColor: '#f9f9f9',
    borderRadius: '8px',
    fontSize: '13px',
    color: '#444'
  },
  legendItem: {
    backgroundColor: 'white',
    padding: '5px 10px',
    borderRadius: '5px',
    border: '1px solid #ddd',
    fontSize: '12px'
  },
  tableWrapper: {
    overflowX: 'auto'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '13px',
    minWidth: '900px'
  },
  th: {
    padding: '10px 8px',
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    border: '1px solid #ddd',
    fontSize: '12px'
  },
  thDay: {
    padding: '10px 15px',
    backgroundColor: '#bf360c',
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    border: '1px solid #ddd',
    minWidth: '90px'
  },
  tdDay: {
    padding: '12px 15px',
    backgroundColor: '#fff3e0',
    color: '#e65c00',
    fontWeight: 'bold',
    textAlign: 'center',
    border: '1px solid #ddd'
  },
  td: {
    padding: '10px 8px',
    textAlign: 'center',
    border: '1px solid #ddd',
    fontSize: '12px'
  },
  loading: {
    textAlign: 'center',
    padding: '50px',
    fontSize: '18px',
    color: '#6c757d'
  },
  searchBar: {
    display: 'flex',
    gap: '10px',
    marginBottom: '15px',
    alignItems: 'center'
  },
  searchInput: {
    flex: 1,
    padding: '12px 16px',
    border: '2px solid #e65c00',
    borderRadius: '8px',
    fontSize: '15px',
    outline: 'none',
    boxSizing: 'border-box'
  },
  clearBtn: {
    padding: '12px 20px',
    backgroundColor: '#e65c00',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 'bold'
  },
  resultCount: {
    color: '#6c757d',
    fontSize: '13px',
    marginBottom: '20px'
  },
  noResults: {
    textAlign: 'center',
    padding: '50px',
    fontSize: '16px',
    color: '#6c757d',
    fontStyle: 'italic'
  },
  highlightRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '20px',
    marginBottom: '30px'
  },
  highlightBox: {
    padding: '20px',
    borderRadius: '10px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  highlightLabel: {
    fontSize: '13px',
    fontWeight: 'bold',
    textTransform: 'uppercase'
  },
  highlightValue: {
    fontSize: '28px',
    fontWeight: 'bold'
  },
  highlightStatus: {
    fontSize: '12px',
    fontWeight: '500'
  }
};

export default HODDashboard;
