const ContactPage = () => {
  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Contact Us</h1>
        <p style={styles.heroSubtitle}>We Are Here to Help You</p>
      </div>

      <div style={styles.section}>
        <div style={styles.contactGrid}>
          <div style={styles.infoSection}>
            <h2 style={styles.infoTitle}>Get In Touch</h2>
            <div style={styles.infoCards}>
              {[
                { label: 'Address', value: 'Samyuktha College of Engineering, Mahim Causeway, Mahim (West), Mumbai - 400016, Maharashtra, India' },
                { label: 'Phone', value: '+91-22-2444-9000 / +91-22-2444-9001' },
                { label: 'Email', value: 'info@samyuktha.edu.in' },
                { label: 'Website', value: 'www.samyuktha.edu.in' },
                { label: 'Office Hours', value: 'Monday to Saturday: 9:00 AM - 5:00 PM' },
              ].map((item, index) => (
                <div key={index} style={styles.infoCard}>
                  <span style={styles.infoLabel}>{item.label}</span>
                  <span style={styles.infoValue}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={styles.departmentSection}>
            <h2 style={styles.infoTitle}>Department Contacts</h2>
            <div style={styles.deptList}>
              {[
                { dept: 'Computer Science & Engineering', email: 'cse@samyuktha.edu.in', phone: '9000' },
                { dept: 'Information Technology', email: 'it@samyuktha.edu.in', phone: '9001' },
                { dept: 'Electronics & Communication', email: 'ece@samyuktha.edu.in', phone: '9002' },
                { dept: 'Mechanical Engineering', email: 'mech@samyuktha.edu.in', phone: '9003' },
                { dept: 'Civil Engineering', email: 'civil@samyuktha.edu.in', phone: '9004' },
                { dept: 'Data Science', email: 'ds@samyuktha.edu.in', phone: '9005' },
              ].map((dept, index) => (
                <div key={index} style={styles.deptCard}>
                  <h4 style={styles.deptName}>{dept.dept}</h4>
                  <p style={styles.deptContact}>Email: {dept.email}</p>
                  <p style={styles.deptContact}>Ext: {dept.phone}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={styles.graySection}>
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Important Contacts</h2>
          <div style={styles.importantGrid}>
            {[
              { title: 'Principal Office', email: 'principal@samyuktha.edu.in', phone: '+91-22-2444-9100' },
              { title: 'Admission Office', email: 'admissions@samyuktha.edu.in', phone: '+91-22-2444-9010' },
              { title: 'Examination Cell', email: 'exams@samyuktha.edu.in', phone: '+91-22-2444-9020' },
              { title: 'Placement Cell', email: 'placements@samyuktha.edu.in', phone: '+91-22-2444-9030' },
              { title: 'Library', email: 'library@samyuktha.edu.in', phone: '+91-22-2444-9040' },
              { title: 'Student Grievance', email: 'grievance@samyuktha.edu.in', phone: '+91-22-2444-9050' },
            ].map((item, index) => (
              <div key={index} style={styles.importantCard}>
                <h4 style={styles.importantTitle}>{item.title}</h4>
                <p style={styles.importantContact}>{item.email}</p>
                <p style={styles.importantContact}>{item.phone}</p>
              </div>
            ))}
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
  contactGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' },
  infoSection: {},
  infoTitle: { fontSize: '24px', fontWeight: 'bold', color: '#bf360c', marginBottom: '25px', borderBottom: '2px solid #e65c00', paddingBottom: '10px' },
  infoCards: { display: 'flex', flexDirection: 'column', gap: '15px' },
  infoCard: { backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.06)', display: 'flex', flexDirection: 'column', gap: '5px', borderLeft: '4px solid #e65c00' },
  infoLabel: { color: '#e65c00', fontSize: '13px', fontWeight: 'bold', textTransform: 'uppercase' },
  infoValue: { color: '#444', fontSize: '15px', lineHeight: '1.5' },
  departmentSection: {},
  deptList: { display: 'flex', flexDirection: 'column', gap: '12px' },
  deptCard: { backgroundColor: 'white', padding: '18px 20px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.06)' },
  deptName: { color: '#bf360c', fontSize: '15px', fontWeight: 'bold', margin: '0 0 8px 0' },
  deptContact: { color: '#666', fontSize: '13px', margin: '2px 0' },
  importantGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' },
  importantCard: { backgroundColor: 'white', padding: '25px', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)', borderTop: '4px solid #e65c00', textAlign: 'center' },
  importantTitle: { color: '#bf360c', fontSize: '17px', fontWeight: 'bold', marginBottom: '12px' },
  importantContact: { color: '#555', fontSize: '14px', margin: '5px 0' }
};

export default ContactPage;
