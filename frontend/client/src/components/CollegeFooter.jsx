const CollegeFooter = () => {
  return (
    <div style={styles.footerContainer}>
      <div style={styles.mainFooter}>
        <div style={styles.footerSection}>
          <h3 style={styles.footerTitle}>Quick Links</h3>
          <ul style={styles.footerList}>
            <li style={styles.footerListItem}>Academic Calendar</li>
            <li style={styles.footerListItem}>Examination Results</li>
            <li style={styles.footerListItem}>Fee Structure</li>
            <li style={styles.footerListItem}>Library</li>
            <li style={styles.footerListItem}>Student Portal</li>
            <li style={styles.footerListItem}>Faculty Portal</li>
          </ul>
        </div>
        
        <div style={styles.footerSection}>
          <h3 style={styles.footerTitle}>Departments</h3>
          <ul style={styles.footerList}>
            <li style={styles.footerListItem}>Computer Science & Engineering</li>
            <li style={styles.footerListItem}>Information Technology</li>
            <li style={styles.footerListItem}>Electronics & Communication</li>
            <li style={styles.footerListItem}>Mechanical Engineering</li>
            <li style={styles.footerListItem}>Civil Engineering</li>
            <li style={styles.footerListItem}>Data Science</li>
          </ul>
        </div>
        
        <div style={styles.footerSection}>
          <h3 style={styles.footerTitle}>Contact Information</h3>
          <div style={styles.contactDetails}>
            <p>Malla Reddy Deemed to be University</p>
            <p>Maisammaguda, Dhulapally</p>
            <p>Hyderabad - 500100, Telangana, India</p>
            <p>Phone: +91-40-2345-6789</p>
            <p>Fax: +91-40-2345-6790</p>
            <p>Email: info@mallareddyuniversity.ac.in</p>
          </div>
        </div>
        
        <div style={styles.footerSection}>
          <h3 style={styles.footerTitle}>Accreditations</h3>
          <div style={styles.accreditationLogos}>
            {[
              { label: 'A+', text: 'NAAC A+ Grade' },
              { label: 'NBA', text: 'NBA Accredited' },
              { label: 'UGC', text: 'UGC Recognized' },
              { label: 'ISO', text: 'ISO 9001:2015' },
            ].map((item, index) => (
              <div key={index} style={styles.accreditationItem}>
                <div style={styles.accreditationLogo}>{item.label}</div>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div style={styles.bottomFooter}>
        <div style={styles.bottomContent}>
          <div style={styles.copyright}>
            <p>© 2024 Malla Reddy Deemed to be University. All Rights Reserved.</p>
            <p>Approved by AICTE | Recognized by UGC | Deemed to be University</p>
          </div>
          <div style={styles.policies}>
            <span style={styles.policyLink}>Privacy Policy</span>
            <span style={styles.separator}>|</span>
            <span style={styles.policyLink}>Terms & Conditions</span>
            <span style={styles.separator}>|</span>
            <span style={styles.policyLink}>Disclaimer</span>
            <span style={styles.separator}>|</span>
            <span style={styles.policyLink}>RTI</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  footerContainer: { backgroundColor: '#bf360c', color: 'white', marginTop: 'auto' },
  mainFooter: { padding: '40px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', maxWidth: '1200px', margin: '0 auto' },
  footerSection: { display: 'flex', flexDirection: 'column' },
  footerTitle: { margin: '0 0 20px 0', fontSize: '18px', fontWeight: 'bold', color: '#fff', borderBottom: '2px solid #2e7d32', paddingBottom: '10px' },
  footerList: { listStyle: 'none', padding: 0, margin: 0 },
  footerListItem: { padding: '5px 0', fontSize: '14px', color: '#ffe0b2', cursor: 'pointer' },
  contactDetails: { fontSize: '14px', lineHeight: '1.8', color: '#ffe0b2' },
  accreditationLogos: { display: 'flex', flexDirection: 'column', gap: '15px' },
  accreditationItem: { display: 'flex', alignItems: 'center', gap: '10px' },
  accreditationLogo: { fontSize: '11px', fontWeight: 'bold', width: '40px', height: '28px', backgroundColor: '#2e7d32', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '4px' },
  bottomFooter: { backgroundColor: '#7f2700', padding: '20px 40px', borderTop: '2px solid #2e7d32' },
  bottomContent: { maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' },
  copyright: { fontSize: '12px', lineHeight: '1.6', color: '#ffe0b2' },
  policies: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12px' },
  policyLink: { cursor: 'pointer', textDecoration: 'underline', color: '#ffe0b2' },
  separator: { color: '#ff8a65' }
};

export default CollegeFooter;
