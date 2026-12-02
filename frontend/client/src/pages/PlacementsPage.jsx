const PlacementsPage = () => {
  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Placements</h1>
        <p style={styles.heroSubtitle}>Connecting Talent with Opportunity</p>
      </div>

      <div style={styles.statsBar}>
        {[
          { number: '95%', label: 'Placement Rate' },
          { number: '12 LPA', label: 'Highest Package' },
          { number: '5.8 LPA', label: 'Average Package' },
          { number: '200+', label: 'Recruiting Companies' },
          { number: '850+', label: 'Students Placed (2024)' },
        ].map((stat, index) => (
          <div key={index} style={styles.statItem}>
            <h2 style={styles.statNumber}>{stat.number}</h2>
            <p style={styles.statLabel}>{stat.label}</p>
          </div>
        ))}
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Top Recruiters</h2>
        <div style={styles.recruitersGrid}>
          {['TCS', 'Infosys', 'Wipro', 'Cognizant', 'Accenture', 'HCL Technologies',
            'Tech Mahindra', 'Capgemini', 'IBM', 'Oracle', 'Microsoft', 'Amazon'].map((company, index) => (
            <div key={index} style={styles.recruiterCard}>
              <span style={styles.recruiterName}>{company}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.graySection}>
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Placement Statistics 2023-24</h2>
          <div style={styles.statsTable}>
            <div style={styles.tableHeader}>
              <span>Department</span>
              <span>Students Eligible</span>
              <span>Students Placed</span>
              <span>Placement %</span>
              <span>Avg Package</span>
            </div>
            {[
              { dept: 'Computer Science', eligible: 115, placed: 112, percent: '97%', avg: '7.2 LPA' },
              { dept: 'Information Technology', eligible: 58, placed: 55, percent: '95%', avg: '6.8 LPA' },
              { dept: 'Electronics & Comm.', eligible: 57, placed: 52, percent: '91%', avg: '5.5 LPA' },
              { dept: 'Mechanical', eligible: 56, placed: 50, percent: '89%', avg: '4.8 LPA' },
              { dept: 'Civil', eligible: 55, placed: 48, percent: '87%', avg: '4.2 LPA' },
              { dept: 'Data Science', eligible: 58, placed: 56, percent: '97%', avg: '7.5 LPA' },
            ].map((row, index) => (
              <div key={index} style={{ ...styles.tableRow, backgroundColor: index % 2 === 0 ? 'white' : '#f5f7fa' }}>
                <span style={styles.deptName}>{row.dept}</span>
                <span style={styles.tableCell}>{row.eligible}</span>
                <span style={styles.tableCell}>{row.placed}</span>
                <span style={{ ...styles.tableCell, color: '#2e7d32', fontWeight: 'bold' }}>{row.percent}</span>
                <span style={{ ...styles.tableCell, color: '#e65c00', fontWeight: 'bold' }}>{row.avg}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Training & Development</h2>
        <div style={styles.trainingGrid}>
          {[
            { title: 'Aptitude Training', desc: 'Quantitative aptitude, logical reasoning, and verbal ability sessions conducted throughout the year.' },
            { title: 'Technical Skills', desc: 'Domain-specific technical training including coding, DSA, and system design workshops.' },
            { title: 'Soft Skills', desc: 'Communication, group discussions, and personality development programs.' },
            { title: 'Mock Interviews', desc: 'Regular mock interview sessions with industry professionals and alumni.' },
          ].map((item, index) => (
            <div key={index} style={styles.trainingCard}>
              <h3 style={styles.trainingTitle}>{item.title}</h3>
              <p style={styles.trainingDesc}>{item.desc}</p>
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
  statsBar: { backgroundColor: '#bf360c', color: 'white', padding: '30px 40px', display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '20px' },
  statItem: { textAlign: 'center' },
  statNumber: { margin: 0, fontSize: '32px', fontWeight: 'bold', color: '#ffe0b2' },
  statLabel: { margin: '5px 0 0 0', fontSize: '13px', opacity: 0.9 },
  section: { padding: '60px 40px', maxWidth: '1200px', margin: '0 auto' },
  graySection: { backgroundColor: '#eef0f5' },
  sectionTitle: { fontSize: '30px', fontWeight: 'bold', color: '#bf360c', textAlign: 'center', marginBottom: '40px', borderBottom: '3px solid #e65c00', paddingBottom: '15px' },
  recruitersGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '20px' },
  recruiterCard: { backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)', textAlign: 'center', border: '1px solid #e0e0e0' },
  recruiterName: { color: '#bf360c', fontSize: '16px', fontWeight: 'bold' },
  statsTable: { borderRadius: '10px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.08)' },
  tableHeader: { display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', padding: '18px 25px', backgroundColor: '#bf360c', color: 'white', fontWeight: 'bold', fontSize: '14px' },
  tableRow: { display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', padding: '18px 25px', alignItems: 'center' },
  deptName: { color: '#333', fontSize: '14px', fontWeight: '500' },
  tableCell: { color: '#555', fontSize: '14px' },
  trainingGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '25px' },
  trainingCard: { backgroundColor: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)', borderLeft: '4px solid #e65c00' },
  trainingTitle: { color: '#bf360c', fontSize: '18px', fontWeight: 'bold', marginBottom: '12px' },
  trainingDesc: { color: '#666', fontSize: '14px', lineHeight: '1.6' }
};

export default PlacementsPage;
