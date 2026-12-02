const ResearchPage = () => {
  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Research & Innovation</h1>
        <p style={styles.heroSubtitle}>Advancing Knowledge Through Cutting-Edge Research</p>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Research Centers</h2>
        <div style={styles.centerGrid}>
          {[
            { name: 'Center for Artificial Intelligence & Machine Learning', desc: 'Focused on deep learning, NLP, and computer vision research with industry collaborations.', projects: 12, publications: 45 },
            { name: 'IoT & Embedded Systems Lab', desc: 'Research in smart devices, sensor networks, and real-time embedded applications.', projects: 8, publications: 30 },
            { name: 'Renewable Energy Research Center', desc: 'Exploring solar, wind, and hybrid energy systems for sustainable development.', projects: 6, publications: 22 },
            { name: 'Data Analytics & Cloud Computing Lab', desc: 'Big data processing, cloud infrastructure, and distributed computing research.', projects: 10, publications: 38 },
          ].map((center, index) => (
            <div key={index} style={styles.centerCard}>
              <h3 style={styles.centerName}>{center.name}</h3>
              <p style={styles.centerDesc}>{center.desc}</p>
              <div style={styles.centerStats}>
                <div style={styles.centerStat}>
                  <span style={styles.statNum}>{center.projects}</span>
                  <span style={styles.statLbl}>Active Projects</span>
                </div>
                <div style={styles.centerStat}>
                  <span style={styles.statNum}>{center.publications}</span>
                  <span style={styles.statLbl}>Publications</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.graySection}>
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Funded Research Projects</h2>
          <div style={styles.projectTable}>
            <div style={styles.tableHeader}>
              <span>Project Title</span>
              <span>Funding Agency</span>
              <span>Amount</span>
              <span>Status</span>
            </div>
            {[
              { title: 'AI-Based Disease Detection System', agency: 'DST', amount: 'Rs. 25 Lakhs', status: 'Ongoing' },
              { title: 'Smart Grid Energy Management', agency: 'MNRE', amount: 'Rs. 18 Lakhs', status: 'Ongoing' },
              { title: 'Autonomous Vehicle Navigation', agency: 'AICTE', amount: 'Rs. 12 Lakhs', status: 'Completed' },
              { title: 'Blockchain for Supply Chain', agency: 'SERB', amount: 'Rs. 20 Lakhs', status: 'Ongoing' },
              { title: 'Water Quality Monitoring IoT', agency: 'DST', amount: 'Rs. 8 Lakhs', status: 'Completed' },
            ].map((proj, index) => (
              <div key={index} style={{ ...styles.tableRow, backgroundColor: index % 2 === 0 ? 'white' : '#f5f7fa' }}>
                <span style={styles.projectTitle}>{proj.title}</span>
                <span style={styles.tableCell}>{proj.agency}</span>
                <span style={styles.tableCell}>{proj.amount}</span>
                <span style={{ ...styles.statusBadge, backgroundColor: proj.status === 'Ongoing' ? '#e65c00' : '#2e7d32' }}>{proj.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Research Highlights</h2>
        <div style={styles.highlightGrid}>
          {[
            { number: '150+', label: 'Research Publications' },
            { number: '25+', label: 'Patents Filed' },
            { number: '8', label: 'Patents Granted' },
            { number: 'Rs. 2 Cr+', label: 'Research Funding' },
          ].map((item, index) => (
            <div key={index} style={styles.highlightCard}>
              <h2 style={styles.highlightNumber}>{item.number}</h2>
              <p style={styles.highlightLabel}>{item.label}</p>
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
  centerGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '25px' },
  centerCard: { backgroundColor: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)', borderTop: '4px solid #e65c00' },
  centerName: { color: '#bf360c', fontSize: '18px', fontWeight: 'bold', marginBottom: '12px' },
  centerDesc: { color: '#666', fontSize: '14px', lineHeight: '1.6', marginBottom: '20px' },
  centerStats: { display: 'flex', gap: '20px', borderTop: '1px solid #eee', paddingTop: '15px' },
  centerStat: { display: 'flex', flexDirection: 'column', alignItems: 'center' },
  statNum: { fontSize: '24px', fontWeight: 'bold', color: '#e65c00' },
  statLbl: { fontSize: '12px', color: '#888' },
  projectTable: { borderRadius: '10px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.08)' },
  tableHeader: { display: 'grid', gridTemplateColumns: '3fr 1fr 1fr 1fr', padding: '18px 25px', backgroundColor: '#bf360c', color: 'white', fontWeight: 'bold', fontSize: '14px' },
  tableRow: { display: 'grid', gridTemplateColumns: '3fr 1fr 1fr 1fr', padding: '18px 25px', alignItems: 'center' },
  projectTitle: { color: '#333', fontSize: '14px', fontWeight: '500' },
  tableCell: { color: '#555', fontSize: '14px' },
  statusBadge: { color: 'white', padding: '4px 12px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold', textAlign: 'center', width: 'fit-content' },
  highlightGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '25px' },
  highlightCard: { backgroundColor: '#e65c00', color: 'white', padding: '40px 20px', borderRadius: '10px', textAlign: 'center', boxShadow: '0 4px 15px rgba(0,0,0,0.15)' },
  highlightNumber: { fontSize: '42px', fontWeight: 'bold', margin: '0 0 10px 0' },
  highlightLabel: { fontSize: '16px', opacity: 0.9, margin: 0 }
};

export default ResearchPage;
