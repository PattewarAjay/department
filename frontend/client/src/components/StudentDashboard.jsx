const StudentDashboard = ({ student, onLogout }) => {
  return (
    <div style={styles.container}>
      <div style={styles.content}>

        <div style={styles.cardsContainer}>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Personal Information</h3>
            <div style={styles.infoGrid}>
              <div style={styles.infoItem}>
                <span style={styles.label}>Full Name:</span>
                <span style={styles.value}>{student.fullName}</span>
              </div>
              <div style={styles.infoItem}>
                <span style={styles.label}>Father's Name:</span>
                <span style={styles.value}>{student.fatherName}</span>
              </div>
              <div style={styles.infoItem}>
                <span style={styles.label}>Mother's Name:</span>
                <span style={styles.value}>{student.motherName}</span>
              </div>
              <div style={styles.infoItem}>
                <span style={styles.label}>Phone Number:</span>
                <span style={styles.value}>{student.phoneNo}</span>
              </div>
              <div style={styles.infoItem}>
                <span style={styles.label}>Address:</span>
                <span style={styles.value}>{student.address}</span>
              </div>
            </div>
          </div>

          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Academic Information</h3>
            <div style={styles.infoGrid}>
              <div style={styles.infoItem}>
                <span style={styles.label}>CGPA:</span>
                <span style={{...styles.value, ...styles.cgpa}}>{student.cgpa}</span>
              </div>
              <div style={styles.infoItem}>
                <span style={styles.label}>Attendance:</span>
                <span style={{...styles.value, ...styles.attendance}}>
                  {student.attendancePercentage}%
                </span>
              </div>
              <div style={styles.infoItem}>
                <span style={styles.label}>Days Present:</span>
                <span style={styles.value}>{student.totalDaysPresent || 0}</span>
              </div>
              <div style={styles.infoItem}>
                <span style={styles.label}>Total Days:</span>
                <span style={styles.value}>{student.totalDays || 0}</span>
              </div>
            </div>
          </div>

          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Backlog Subjects</h3>
            <div style={styles.backlogContainer}>
              {student.backlogSubjects && student.backlogSubjects.length > 0 ? (
                student.backlogSubjects.map((subject, index) => (
                  <span key={index} style={styles.backlogSubject}>
                    {subject}
                  </span>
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
  rollNo: {
    margin: 0,
    fontSize: '18px',
    opacity: 0.9
  },
  cardsContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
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
    color: '#bf360c',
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
    color: '#e65c00',
    fontSize: '14px'
  },
  value: {
    color: '#bf360c',
    fontSize: '14px',
    fontWeight: '500'
  },
  cgpa: {
    backgroundColor: '#2e7d32',
    color: 'white',
    padding: '5px 10px',
    borderRadius: '15px',
    fontSize: '12px'
  },
  attendance: {
    backgroundColor: '#2e7d32',
    color: 'white',
    padding: '5px 10px',
    borderRadius: '15px',
    fontSize: '12px'
  },
  backlogContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px'
  },
  backlogSubject: {
    backgroundColor: '#e74c3c',
    color: 'white',
    padding: '8px 15px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: 'bold'
  },
  noBacklog: {
    color: '#2e7d32',
    fontWeight: 'bold',
    fontSize: '14px'
  }
};

export default StudentDashboard;
