const AdmissionsPage = () => {
  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Admissions 2025-26</h1>
        <p style={styles.heroSubtitle}>Begin Your Journey Towards Engineering Excellence</p>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Admission Process</h2>
        <div style={styles.stepsGrid}>
          {[
            { step: '01', title: 'Entrance Exam', desc: 'Qualify MHT-CET / JEE Main conducted by respective authorities.' },
            { step: '02', title: 'Centralized Admission', desc: 'Register on the official CAP portal and fill in your preferences.' },
            { step: '03', title: 'Merit List', desc: 'Allotment based on merit rank and category reservation norms.' },
            { step: '04', title: 'Document Verification', desc: 'Report to the college with original documents for verification.' },
            { step: '05', title: 'Fee Payment', desc: 'Pay the admission fee to confirm your seat at the institution.' },
            { step: '06', title: 'Enrollment', desc: 'Complete enrollment formalities and receive your student ID.' },
          ].map((item, index) => (
            <div key={index} style={styles.stepCard}>
              <div style={styles.stepNumber}>{item.step}</div>
              <h3 style={styles.stepTitle}>{item.title}</h3>
              <p style={styles.stepDesc}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.graySection}>
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Eligibility Criteria</h2>
          <div style={styles.eligibilityGrid}>
            <div style={styles.eligibilityCard}>
              <h3 style={styles.eligibilityTitle}>B.E. Programs</h3>
              <ul style={styles.eligibilityList}>
                <li>Passed HSC (10+2) or equivalent with Physics, Chemistry, and Mathematics</li>
                <li>Minimum 45% aggregate marks (40% for reserved categories)</li>
                <li>Valid MHT-CET or JEE Main score</li>
                <li>Maharashtra State domicile or All India quota</li>
              </ul>
            </div>
            <div style={styles.eligibilityCard}>
              <h3 style={styles.eligibilityTitle}>M.E. Programs</h3>
              <ul style={styles.eligibilityList}>
                <li>B.E./B.Tech in relevant discipline from recognized university</li>
                <li>Minimum 50% aggregate marks</li>
                <li>Valid GATE score preferred</li>
                <li>Direct admission based on merit for non-GATE candidates</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Fee Structure 2024-25</h2>
        <div style={styles.feeTable}>
          <div style={styles.feeHeader}>
            <span>Program</span>
            <span>Annual Tuition Fee</span>
            <span>Development Fee</span>
            <span>Total</span>
          </div>
          {[
            { program: 'B.E. (All Branches)', tuition: 'Rs. 1,20,000', dev: 'Rs. 15,000', total: 'Rs. 1,35,000' },
            { program: 'M.E. (All Branches)', tuition: 'Rs. 95,000', dev: 'Rs. 10,000', total: 'Rs. 1,05,000' },
          ].map((item, index) => (
            <div key={index} style={{ ...styles.feeRow, backgroundColor: index % 2 === 0 ? 'white' : '#f5f7fa' }}>
              <span style={styles.feeProgram}>{item.program}</span>
              <span style={styles.feeAmount}>{item.tuition}</span>
              <span style={styles.feeAmount}>{item.dev}</span>
              <span style={{ ...styles.feeAmount, color: '#e65c00', fontWeight: 'bold' }}>{item.total}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.contactSection}>
        <h2 style={styles.sectionTitle}>Admission Helpdesk</h2>
        <div style={styles.contactGrid}>
          <div style={styles.contactCard}>
            <h4 style={styles.contactTitle}>Admission Office</h4>
            <p>Phone: +91-22-2444-9010</p>
            <p>Email: admissions@samyuktha.edu.in</p>
            <p>Timings: Mon-Sat, 9:00 AM - 5:00 PM</p>
          </div>
          <div style={styles.contactCard}>
            <h4 style={styles.contactTitle}>Important Dates</h4>
            <p>Application Start: March 1, 2025</p>
            <p>Last Date: June 30, 2025</p>
            <p>CAP Rounds: July 2025</p>
          </div>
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
  stepsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '25px' },
  stepCard: { backgroundColor: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)', textAlign: 'center' },
  stepNumber: { width: '50px', height: '50px', backgroundColor: '#e65c00', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: 'bold', margin: '0 auto 15px auto' },
  stepTitle: { color: '#bf360c', fontSize: '18px', fontWeight: 'bold', marginBottom: '10px' },
  stepDesc: { color: '#666', fontSize: '14px', lineHeight: '1.6' },
  eligibilityGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px' },
  eligibilityCard: { backgroundColor: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)', borderLeft: '4px solid #e65c00' },
  eligibilityTitle: { color: '#bf360c', fontSize: '20px', fontWeight: 'bold', marginBottom: '20px' },
  eligibilityList: { paddingLeft: '20px', color: '#555', lineHeight: '2', fontSize: '15px' },
  feeTable: { maxWidth: '900px', margin: '0 auto', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.08)' },
  feeHeader: { display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', padding: '18px 25px', backgroundColor: '#bf360c', color: 'white', fontWeight: 'bold', fontSize: '14px' },
  feeRow: { display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', padding: '18px 25px', alignItems: 'center' },
  feeProgram: { color: '#333', fontSize: '15px', fontWeight: '500' },
  feeAmount: { color: '#555', fontSize: '14px' },
  contactSection: { backgroundColor: 'white', padding: '60px 40px', borderTop: '1px solid #e0e0e0' },
  contactGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', maxWidth: '800px', margin: '0 auto' },
  contactCard: { backgroundColor: '#f5f7fa', padding: '25px', borderRadius: '10px', borderTop: '4px solid #e65c00', lineHeight: '1.8', fontSize: '15px', color: '#444' },
  contactTitle: { color: '#bf360c', fontSize: '18px', fontWeight: 'bold', marginBottom: '15px' }
};

export default AdmissionsPage;
