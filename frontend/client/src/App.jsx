import { useState } from 'react';
import StudentLogin from './components/StudentLogin';
import StudentDashboard from './components/StudentDashboard';
import FacultyLogin from './components/FacultyLogin';
import FacultyDashboard from './components/FacultyDashboard';
import HODLogin from './components/HODLogin';
import HODDashboard from './components/HODDashboard';
import CollegeHeader from './components/CollegeHeader';
import CollegeFooter from './components/CollegeFooter';
import HomePage from './pages/HomePage';
import AcademicsPage from './pages/AcademicsPage';
import AdmissionsPage from './pages/AdmissionsPage';
import ResearchPage from './pages/ResearchPage';
import PlacementsPage from './pages/PlacementsPage';
import ContactPage from './pages/ContactPage';

function App() {
  const [student, setStudent] = useState(null);
  const [faculty, setFaculty] = useState(null);
  const [hod, setHod] = useState(null);
  const [userType, setUserType] = useState('student');
  const [activePage, setActivePage] = useState(null);

  const handleNavClick = (page) => {
    setActivePage(page === 'Home' ? null : page);
    setStudent(null);
    setFaculty(null);
    setHod(null);
  };

  const renderPage = () => {
    switch (activePage) {
      case 'Academics': return <AcademicsPage />;
      case 'Admissions': return <AdmissionsPage />;
      case 'Research': return <ResearchPage />;
      case 'Placements': return <PlacementsPage />;
      case 'Contact': return <ContactPage />;
      default: return null;
    }
  }; // 'student', 'faculty', or 'hod'

  const handleStudentLogin = (studentData) => {
    setStudent(studentData);
  };

  const handleFacultyLogin = (facultyData) => {
    setFaculty(facultyData);
  };

  const handleHODLogin = (hodData) => {
    setHod(hodData);
  };

  const handleLogout = () => {
    setStudent(null);
    setFaculty(null);
    setHod(null);
  };

  const renderLoginSelection = () => (
    <div style={styles.pageContainer}>
      <CollegeHeader onNavClick={handleNavClick} />
      <div style={styles.selectionContainer}>
        <div style={styles.contentWrapper}>
          <div style={styles.portalHeader}>
            <h1 style={styles.title}>Academic Management Portal</h1>
            <p style={styles.subtitle}>Select your portal to access the system</p>
          </div>
          <div style={styles.buttonContainer}>
            <button 
              onClick={() => setUserType('student')} 
              style={{...styles.typeBtn, ...(userType === 'student' ? styles.activeBtn : {})}}
            >
              <span style={styles.btnIcon}>STUDENT</span>
              Student Portal
            </button>
            <button 
              onClick={() => setUserType('faculty')} 
              style={{...styles.typeBtn, ...(userType === 'faculty' ? styles.activeBtn : {})}}
            >
              <span style={styles.btnIcon}>FACULTY</span>
              Faculty Portal
            </button>
            <button 
              onClick={() => setUserType('hod')} 
              style={{...styles.typeBtn, ...(userType === 'hod' ? styles.activeBtn : {})}}
            >
              <span style={styles.btnIcon}>ADMIN</span>
              HOD Admin
            </button>
          </div>
          <div style={styles.loginWrapper}>
            {userType === 'student' ? (
              <StudentLogin onLogin={handleStudentLogin} />
            ) : userType === 'faculty' ? (
              <FacultyLogin onLogin={handleFacultyLogin} />
            ) : (
              <HODLogin onLogin={handleHODLogin} />
            )}
          </div>
        </div>
      </div>
      <CollegeFooter />
    </div>
  );

  return (
    <div style={styles.pageContainer}>
      {student ? (
        <>
          <CollegeHeader userType="student" userName={student.fullName} onLogout={handleLogout} onNavClick={handleNavClick} />
          <StudentDashboard student={student} onLogout={handleLogout} />
          <CollegeFooter />
        </>
      ) : faculty ? (
        <>
          <CollegeHeader userType="faculty" userName={faculty.fullName} onLogout={handleLogout} onNavClick={handleNavClick} />
          <FacultyDashboard faculty={faculty} onLogout={handleLogout} />
          <CollegeFooter />
        </>
      ) : hod ? (
        <>
          <CollegeHeader userType="hod" userName={hod.hodName} onLogout={handleLogout} onNavClick={handleNavClick} />
          <HODDashboard hod={hod} onLogout={handleLogout} />
          <CollegeFooter />
        </>
      ) : activePage ? (
        <>
          <CollegeHeader onNavClick={handleNavClick} />
          {renderPage()}
          <CollegeFooter />
        </>
      ) : (
        renderLoginSelection()
      )}
    </div>
  );
}

const styles = {
  pageContainer: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#f5f7fa'
  },
  selectionContainer: {
    flex: 1,
    backgroundColor: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'Arial, sans-serif',
    padding: '40px 20px'
  },
  contentWrapper: {
    textAlign: 'center',
    width: '100%',
    maxWidth: '600px'
  },
  portalHeader: {
    marginBottom: '40px'
  },
  title: {
    color: '#e65c00',
    fontSize: '36px',
    fontWeight: 'bold',
    margin: '0 0 15px 0',
    textShadow: 'none'
  },
  subtitle: {
    color: '#bf360c',
    fontSize: '18px',
    margin: 0,
    fontWeight: '300'
  },
  buttonContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    marginBottom: '50px',
    flexWrap: 'wrap'
  },
  typeBtn: {
    backgroundColor: '#fff3e0',
    color: '#e65c00',
    border: '2px solid #e65c00',
    padding: '15px 25px',
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.3s',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
    minWidth: '140px'
  },
  btnIcon: {
    fontSize: '14px',
    fontWeight: 'bold',
    backgroundColor: '#e65c00',
    color: 'white',
    padding: '4px 8px',
    borderRadius: '4px'
  },
  activeBtn: {
    backgroundColor: '#e65c00',
    color: 'white',
    border: '2px solid #e65c00',
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 25px rgba(230,92,0,0.3)'
  },
  loginWrapper: {
    display: 'flex',
    justifyContent: 'center'
  }
};

export default App;
