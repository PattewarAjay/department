const AcademicsPage = () => {
  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Academics</h1>
        <p style={styles.heroSubtitle}>Comprehensive Engineering Programs Designed for Excellence</p>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Undergraduate Programs (B.E.)</h2>
        <div style={styles.programGrid}>
          {[
            { dept: 'Computer Science & Engineering', seats: 120, duration: '4 Years', affiliation: 'University of Mumbai' },
            { dept: 'Information Technology', seats: 60, duration: '4 Years', affiliation: 'University of Mumbai' },
            { dept: 'Electronics & Communication', seats: 60, duration: '4 Years', affiliation: 'University of Mumbai' },
            { dept: 'Mechanical Engineering', seats: 60, duration: '4 Years', affiliation: 'University of Mumbai' },
            { dept: 'Civil Engineering', seats: 60, duration: '4 Years', affiliation: 'University of Mumbai' },
            { dept: 'Data Science', seats: 60, duration: '4 Years', affiliation: 'University of Mumbai' },
          ].map((prog, index) => (
            <div key={index} style={styles.programCard}>
              <h3 style={styles.programName}>{prog.dept}</h3>
              <div style={styles.programDetails}>
                <div style={styles.detailRow}><span style={styles.detailLabel}>Intake:</span><span style={styles.detailValue}>{prog.seats} Seats</span></div>
                <div style={styles.detailRow}><span style={styles.detailLabel}>Duration:</span><span style={styles.detailValue}>{prog.duration}</span></div>
                <div style={styles.detailRow}><span style={styles.detailLabel}>Affiliation:</span><span style={styles.detailValue}>{prog.affiliation}</span></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.graySection}>
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Postgraduate Programs (M.E.)</h2>
          <div style={styles.programGrid}>
            {[
              { dept: 'Computer Engineering', seats: 24, duration: '2 Years' },
              { dept: 'VLSI & Embedded Systems', seats: 24, duration: '2 Years' },
              { dept: 'Structural Engineering', seats: 24, duration: '2 Years' },
            ].map((prog, index) => (
              <div key={index} style={styles.programCard}>
                <h3 style={styles.programName}>{prog.dept}</h3>
                <div style={styles.programDetails}>
                  <div style={styles.detailRow}><span style={styles.detailLabel}>Intake:</span><span style={styles.detailValue}>{prog.seats} Seats</span></div>
                  <div style={styles.detailRow}><span style={styles.detailLabel}>Duration:</span><span style={styles.detailValue}>{prog.duration}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Academic Calendar 2024-25</h2>
        <div style={styles.calendarTable}>
          {[
            { event: 'Odd Semester Begins', date: 'July 15, 2024' },
            { event: 'Internal Assessment I', date: 'August 20-25, 2024' },
            { event: 'Internal Assessment II', date: 'October 10-15, 2024' },
            { event: 'Odd Semester End', date: 'November 30, 2024' },
            { event: 'End Semester Exams', date: 'January 10-30, 2025' },
            { event: 'Even Semester Begins', date: 'February 10, 2025' },
            { event: 'Internal Assessment III', date: 'March 15-20, 2025' },
            { event: 'Even Semester End', date: 'May 31, 2025' },
          ].map((item, index) => (
            <div key={index} style={{ ...styles.calendarRow, backgroundColor: index % 2 === 0 ? 'white' : '#f5f7fa' }}>
              <span style={styles.calendarEvent}>{item.event}</span>
              <span style={styles.calendarDate}>{item.date}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { flex: 1, backgroundColor: '#f5f7fa', fontFamily: 'Arial, sans-serif' },
  hero: { backgroundColor: '#e65c00', color: 'white', padding: '60px 40px', textAlign: 'center' },
  heroTitle: { fontSize: '42px', fontWeight: 'bold', margin: '0 0 15px 0', fontFamily: 'Georgia, serif' },
  heroSubtitle: { fontSize: '18px', opacity: 0.9, margin: 0 },
  section: { padding: '60px 40px', maxWidth: '1200px', margin: '0 auto' },
  graySection: { backgroundColor: '#eef0f5' },
  sectionTitle: { fontSize: '30px', fontWeight: 'bold', color: '#bf360c', textAlign: 'center', marginBottom: '40px', borderBottom: '3px solid #e65c00', paddingBottom: '15px' },
  programGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '25px' },
  programCard: { backgroundColor: 'white', padding: '25px', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)', borderTop: '4px solid #e65c00' },
  programName: { color: '#bf360c', fontSize: '18px', fontWeight: 'bold', marginBottom: '20px' },
  programDetails: { display: 'flex', flexDirection: 'column', gap: '10px' },
  detailRow: { display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f0f0f0' },
  detailLabel: { color: '#666', fontSize: '14px', fontWeight: 'bold' },
  detailValue: { color: '#333', fontSize: '14px' },
  calendarTable: { maxWidth: '800px', margin: '0 auto', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.08)' },
  calendarRow: { display: 'flex', justifyContent: 'space-between', padding: '18px 25px', alignItems: 'center' },
  calendarEvent: { color: '#333', fontSize: '15px', fontWeight: '500' },
  calendarDate: { color: '#e65c00', fontSize: '14px', fontWeight: 'bold' }
};

export default AcademicsPage;
