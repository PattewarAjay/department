const CollegeHeader = ({ userType, userName, onLogout, onNavClick }) => {
  return (
    <div style={styles.headerContainer}>
      <div style={styles.topBar}>
        <div style={styles.contactInfo}>
          <span>Phone: +91-9876543210</span>
          <span>Email: info@mallareddyuniversity.ac.in</span>
          <span>Website: www.mallareddyuniversity.ac.in</span>
        </div>
        <div style={styles.socialLinks}>
          <span>Follow Us: Facebook | Twitter | Instagram</span>
        </div>
      </div>
      
      <div style={styles.mainHeader}>
        <div style={styles.logoSection}>
          <div style={styles.logo}>MRDU</div>
          <div style={styles.collegeInfo}>
            <h1 style={styles.collegeName}>Malla Reddy Deemed to be University</h1>
            <p style={styles.collegeTagline}>Excellence in Education Since 1985</p>
            <p style={styles.accreditation}>NAAC 'A+' Grade | NBA Accredited | Deemed to be University</p>
          </div>
        </div>
        
        {userName && (
          <div style={styles.userSection}>
            <div style={styles.userInfo}>
              <span style={styles.welcomeText}>Welcome, {userName}</span>
              <span style={styles.userRole}>{userType.toUpperCase()} PORTAL</span>
            </div>
            <button onClick={onLogout} style={styles.logoutButton}>
              Logout
            </button>
          </div>
        )}
      </div>
      
      <div style={styles.navBar}>
        <div style={styles.navItems}>
          {['Home', 'Academics', 'Admissions', 'Research', 'Placements', 'Contact'].map((item) => (
            <span
              key={item}
              style={styles.navItem}
              onClick={() => onNavClick && onNavClick(item)}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  headerContainer: {
    width: '100%',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
  },
  topBar: {
    backgroundColor: '#2e7d32',
    color: 'white',
    padding: '8px 40px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '12px'
  },
  contactInfo: {
    display: 'flex',
    gap: '20px'
  },
  socialLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  mainHeader: {
    backgroundColor: 'white',
    padding: '20px 40px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '4px solid #e65c00'
  },
  logoSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px'
  },
  logo: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#e65c00',
    backgroundColor: '#fff3e0',
    padding: '15px 18px',
    borderRadius: '8px',
    border: '2px solid #e65c00'
  },
  collegeInfo: {
    display: 'flex',
    flexDirection: 'column'
  },
  collegeName: {
    margin: 0,
    fontSize: '26px',
    fontWeight: 'bold',
    color: '#e65c00',
    fontFamily: 'Georgia, serif'
  },
  collegeTagline: {
    margin: '5px 0',
    fontSize: '14px',
    color: '#666',
    fontStyle: 'italic'
  },
  accreditation: {
    margin: 0,
    fontSize: '12px',
    color: '#2e7d32',
    fontWeight: '600'
  },
  userSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px'
  },
  userInfo: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end'
  },
  welcomeText: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#e65c00'
  },
  userRole: {
    fontSize: '12px',
    color: 'white',
    backgroundColor: '#2e7d32',
    padding: '4px 10px',
    borderRadius: '12px',
    marginTop: '4px',
    fontWeight: 'bold'
  },
  logoutButton: {
    backgroundColor: '#e65c00',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 'bold'
  },
  navBar: {
    backgroundColor: '#e65c00',
    padding: '12px 40px'
  },
  navItems: {
    display: 'flex',
    gap: '30px'
  },
  navItem: {
    color: 'white',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    padding: '8px 14px',
    borderRadius: '4px',
    transition: 'background-color 0.3s'
  }
};

export default CollegeHeader;
