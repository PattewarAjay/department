import { useState, useEffect } from 'react';

const FacultyDashboard = ({ faculty, onLogout }) => {
  const [currentView, setCurrentView] = useState('dashboard');

  const renderContent = () => {
    switch (currentView) {
      case 'applyLeave':
        return <ApplyLeave faculty={faculty} onBack={() => setCurrentView('dashboard')} />;
      case 'updateAttendance':
        return <UpdateAttendance onBack={() => setCurrentView('dashboard')} />;
      case 'viewStudents':
        return <ViewStudents onBack={() => setCurrentView('dashboard')} />;
      case 'viewLeaves':
        return <ViewLeaves faculty={faculty} onBack={() => setCurrentView('dashboard')} />;
      default:
        return <DashboardHome faculty={faculty} setCurrentView={setCurrentView} />;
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

const DashboardHome = ({ faculty, setCurrentView }) => {
  return (
    <div style={styles.dashboardContent}>
      <div style={styles.welcomeCard}>
        <h2 style={styles.welcomeText}>Welcome, {faculty.fullName}!</h2>
        <p style={styles.facultyId}>Faculty ID: {faculty.facultyId}</p>
      </div>

      <div style={styles.cardsContainer}>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Faculty Information</h3>
          <div style={styles.infoGrid}>
            <div style={styles.infoItem}>
              <span style={styles.label}>Full Name:</span>
              <span style={styles.value}>{faculty.fullName}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.label}>Department:</span>
              <span style={styles.value}>{faculty.department}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.label}>Education:</span>
              <span style={styles.value}>{faculty.education}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.label}>Total Leaves:</span>
              <span style={styles.value}>{faculty.totalLeaves}</span>
            </div>
          </div>
          <div style={styles.subjectsContainer}>
            <h4 style={styles.subjectsTitle}>Subjects Teaching:</h4>
            <div style={styles.subjectsList}>
              {faculty.subjects.map((subject, index) => (
                <span key={index} style={styles.subject}>{subject}</span>
              ))}
            </div>
          </div>
        </div>

        <div style={styles.actionBoxesContainer}>
          <div style={styles.actionBox} onClick={() => setCurrentView('applyLeave')}>
            <div style={styles.actionIcon}>📝</div>
            <h3 style={styles.actionTitle}>Apply Leave</h3>
            <p style={styles.actionDesc}>Submit leave application</p>
          </div>

          <div style={styles.actionBox} onClick={() => setCurrentView('updateAttendance')}>
            <div style={styles.actionIcon}>✅</div>
            <h3 style={styles.actionTitle}>Update Attendance</h3>
            <p style={styles.actionDesc}>Mark student attendance</p>
          </div>

          <div style={styles.actionBox} onClick={() => setCurrentView('viewStudents')}>
            <div style={styles.actionIcon}>👥</div>
            <h3 style={styles.actionTitle}>View Students</h3>
            <p style={styles.actionDesc}>See all students data</p>
          </div>

          <div style={styles.actionBox} onClick={() => setCurrentView('viewLeaves')}>
            <div style={styles.actionIcon}>📋</div>
            <h3 style={styles.actionTitle}>My Leaves</h3>
            <p style={styles.actionDesc}>View leave status</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const ApplyLeave = ({ faculty, onBack }) => {
  const [formData, setFormData] = useState({
    reason: '',
    startDate: '',
    endDate: '',
    assignedTo: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('http://localhost:5000/api/faculty/apply-leave', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          facultyId: faculty.facultyId,
          ...formData
        })
      });

      const data = await response.json();
      setMessage(data.message);
      
      if (response.ok) {
        setFormData({ reason: '', startDate: '', endDate: '', assignedTo: '' });
      }
    } catch (error) {
      setMessage('Error applying leave');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.content}>
      <button onClick={onBack} style={styles.backBtn}>← Back to Dashboard</button>
      <div style={styles.formCard}>
        <h2 style={styles.formTitle}>Apply for Leave</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Reason for Leave</label>
            <textarea
              value={formData.reason}
              onChange={(e) => setFormData({...formData, reason: e.target.value})}
              style={styles.textarea}
              placeholder="Enter reason for leave"
              required
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Start Date</label>
            <input
              type="date"
              value={formData.startDate}
              onChange={(e) => setFormData({...formData, startDate: e.target.value})}
              style={styles.input}
              required
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>End Date</label>
            <input
              type="date"
              value={formData.endDate}
              onChange={(e) => setFormData({...formData, endDate: e.target.value})}
              style={styles.input}
              required
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Assign Work To (Faculty Name)</label>
            <input
              type="text"
              value={formData.assignedTo}
              onChange={(e) => setFormData({...formData, assignedTo: e.target.value})}
              style={styles.input}
              placeholder="Enter name of faculty handling your work"
              required
            />
          </div>
          {message && <div style={styles.message}>{message}</div>}
          <button type="submit" disabled={loading} style={styles.submitBtn}>
            {loading ? 'Applying...' : 'Apply Leave'}
          </button>
        </form>
      </div>
    </div>
  );
};

const UpdateAttendance = ({ onBack }) => {
  const [formData, setFormData] = useState({
    rollNo: '',
    date: '',
    status: 'present'
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('http://localhost:5000/api/faculty/update-attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      setMessage(data.message);
      
      if (response.ok) {
        setFormData({ rollNo: '', date: '', status: 'present' });
      }
    } catch (error) {
      setMessage('Error updating attendance');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.content}>
      <button onClick={onBack} style={styles.backBtn}>← Back to Dashboard</button>
      <div style={styles.formCard}>
        <h2 style={styles.formTitle}>Update Student Attendance</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Student Roll Number</label>
            <input
              type="text"
              value={formData.rollNo}
              onChange={(e) => setFormData({...formData, rollNo: e.target.value})}
              style={styles.input}
              placeholder="Enter student roll number"
              required
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Date</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({...formData, date: e.target.value})}
              style={styles.input}
              required
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Status</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({...formData, status: e.target.value})}
              style={styles.input}
            >
              <option value="present">Present</option>
              <option value="absent">Absent</option>
            </select>
          </div>
          {message && <div style={styles.message}>{message}</div>}
          <button type="submit" disabled={loading} style={styles.submitBtn}>
            {loading ? 'Updating...' : 'Update Attendance'}
          </button>
        </form>
      </div>
    </div>
  );
};

const ViewStudents = ({ onBack }) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStudent, setSelectedStudent] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/faculty/students');
      const data = await response.json();
      setStudents(data.students);
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  };

  if (selectedStudent) {
    return (
      <div style={styles.content}>
        <button onClick={() => setSelectedStudent(null)} style={styles.backBtn}>← Back to Students List</button>
        <div style={styles.studentDetailCard}>
          <h2 style={styles.studentDetailTitle}>{selectedStudent.fullName}</h2>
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
                <span style={{...styles.detailValue, ...styles.cgpaValue}}>{selectedStudent.cgpa}</span>
              </div>
              <div style={styles.detailItem}>
                <span style={styles.detailLabel}>Attendance Percentage:</span>
                <span style={{...styles.detailValue, ...styles.attendanceValue}}>{selectedStudent.attendancePercentage}%</span>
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
                {selectedStudent.backlogSubjects && selectedStudent.backlogSubjects.length > 0 ? (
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
      <div style={styles.studentsContainer}>
        <h2 style={styles.formTitle}>All Students Data</h2>
        {loading ? (
          <div style={styles.loading}>Loading students...</div>
        ) : (
          <div style={styles.studentsGrid}>
            {students.map((student) => (
              <div 
                key={student.rollNo} 
                style={styles.studentCard}
                onClick={() => setSelectedStudent(student)}
              >
                <h3 style={styles.studentName}>{student.fullName}</h3>
                <p style={styles.studentRoll}>Roll No: {student.rollNo}</p>
                <div style={styles.studentInfo}>
                  <p><strong>CGPA:</strong> {student.cgpa}</p>
                  <p><strong>Attendance:</strong> {student.attendancePercentage}%</p>
                  <p><strong>Phone:</strong> {student.phoneNo}</p>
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

const ViewLeaves = ({ faculty, onBack }) => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/faculty/${faculty.facultyId}`);
      const data = await response.json();
      setLeaves(data.faculty.leaves || []);
    } catch (error) {
      console.error('Error fetching leaves:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.content}>
      <button onClick={onBack} style={styles.backBtn}>← Back to Dashboard</button>
      <div style={styles.formCard}>
        <h2 style={styles.formTitle}>My Leave Applications</h2>
        {loading ? (
          <div style={styles.loading}>Loading leaves...</div>
        ) : leaves.length === 0 ? (
          <div style={styles.noLeaves}>No leave applications found</div>
        ) : (
          <div style={styles.leavesContainer}>
            {leaves.map((leave, index) => (
              <div key={index} style={styles.leaveCard}>
                <div style={styles.leaveHeader}>
                  <span style={{
                    ...styles.statusBadge,
                    backgroundColor: leave.status === 'approved' ? '#2e7d32' : 
                                   leave.status === 'rejected' ? '#e74c3c' : '#f39c12'
                  }}>
                    {leave.status.toUpperCase()}
                  </span>
                </div>
                <div style={styles.leaveDetails}>
                  <p><strong>Reason:</strong> {leave.reason}</p>
                  <p><strong>Start Date:</strong> {new Date(leave.startDate).toLocaleDateString()}</p>
                  <p><strong>End Date:</strong> {new Date(leave.endDate).toLocaleDateString()}</p>
                  <p><strong>Applied Date:</strong> {new Date(leave.appliedDate).toLocaleDateString()}</p>
                  <p><strong>Assigned To:</strong> {leave.assignedTo}</p>
                  <p><strong>Duration:</strong> {Math.ceil((new Date(leave.endDate) - new Date(leave.startDate)) / (1000 * 60 * 60 * 24)) + 1} days</p>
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
  facultyId: {
    margin: 0,
    fontSize: '18px',
    opacity: 0.9
  },
  dashboardContent: {
    padding: '0'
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
  subjectsContainer: {
    marginTop: '20px'
  },
  subjectsTitle: {
    margin: '0 0 10px 0',
    color: '#bf360c',
    fontSize: '16px'
  },
  subjectsList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px'
  },
  subject: {
    backgroundColor: '#2e7d32',
    color: 'white',
    padding: '5px 12px',
    borderRadius: '15px',
    fontSize: '12px',
    fontWeight: 'bold'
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
    color: '#bf360c',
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
  formCard: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    maxWidth: '600px',
    margin: '0 auto'
  },
  formTitle: {
    margin: '0 0 25px 0',
    color: '#bf360c',
    fontSize: '24px',
    fontWeight: 'bold',
    textAlign: 'center'
  },
  form: {
    display: 'flex',
    flexDirection: 'column'
  },
  inputGroup: {
    marginBottom: '20px'
  },
  input: {
    width: '100%',
    padding: '12px',
    border: '2px solid #ddd',
    borderRadius: '6px',
    fontSize: '16px',
    boxSizing: 'border-box'
  },
  textarea: {
    width: '100%',
    padding: '12px',
    border: '2px solid #ddd',
    borderRadius: '6px',
    fontSize: '16px',
    minHeight: '100px',
    resize: 'vertical',
    boxSizing: 'border-box'
  },
  submitBtn: {
    backgroundColor: '#bf360c',
    color: 'white',
    padding: '12px',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer'
  },
  message: {
    padding: '10px',
    marginBottom: '15px',
    borderRadius: '4px',
    backgroundColor: '#d4edda',
    color: '#155724',
    border: '1px solid #c3e6cb',
    textAlign: 'center'
  },
  studentsContainer: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
  },
  studentsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '20px'
  },
  studentCard: {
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
  studentDetailCard: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
  },
  studentDetailTitle: {
    margin: '0 0 30px 0',
    color: '#bf360c',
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
    color: '#bf360c',
    fontSize: '20px',
    fontWeight: 'bold',
    borderBottom: '2px solid #2e7d32',
    paddingBottom: '8px'
  },
  subSectionTitle: {
    margin: '20px 0 10px 0',
    color: '#bf360c',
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
    color: '#bf360c',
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
    backgroundColor: '#2e7d32',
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
  studentName: {
    margin: '0 0 5px 0',
    color: '#bf360c',
    fontSize: '18px',
    fontWeight: 'bold'
  },
  studentRoll: {
    margin: '0 0 15px 0',
    color: '#6c757d',
    fontSize: '14px'
  },
  studentInfo: {
    fontSize: '14px',
    lineHeight: '1.5'
  },
  loading: {
    textAlign: 'center',
    padding: '50px',
    fontSize: '18px',
    color: '#6c757d'
  },
  leavesContainer: {
    display: 'flex',
    flexDirection: 'column',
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
    justifyContent: 'flex-end',
    marginBottom: '15px'
  },
  statusBadge: {
    color: 'white',
    padding: '6px 15px',
    borderRadius: '15px',
    fontSize: '12px',
    fontWeight: 'bold'
  },
  leaveDetails: {
    fontSize: '14px',
    lineHeight: '1.6'
  },
  noLeaves: {
    textAlign: 'center',
    padding: '40px',
    fontSize: '16px',
    color: '#6c757d',
    fontStyle: 'italic'
  }
};

export default FacultyDashboard;
