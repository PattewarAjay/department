const HomePage = () => {
  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>Welcome to Samyuktha College of Engineering</h1>
          <p style={styles.heroSubtitle}>Shaping Engineers, Building Futures</p>
          <p style={styles.heroDesc}>
            Established in 1985, Samyuktha College of Engineering is a premier institution
            committed to excellence in technical education, research, and innovation.
          </p>
        </div>
      </div>

      <div style={styles.statsBar}>
        {[
          { number: '5000+', label: 'Students' },
          { number: '300+', label: 'Faculty Members' },
          { number: '12', label: 'Departments' },
          { number: '38', label: 'Years of Excellence' },
          { number: '95%', label: 'Placement Rate' },
        ].map((stat, index) => (
          <div key={index} style={styles.statItem}>
            <h2 style={styles.statNumber}>{stat.number}</h2>
            <p style={styles.statLabel}>{stat.label}</p>
          </div>
        ))}
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>About Our Institution</h2>
        <div style={styles.aboutGrid}>
          {[
            { title: 'Our Vision', text: 'To be a globally recognized institution of excellence in engineering education, research, and innovation, producing competent professionals with strong ethical values.' },
            { title: 'Our Mission', text: 'To provide quality technical education through innovative teaching methodologies, industry collaboration, and research-driven learning to create future-ready engineers.' },
            { title: 'Our Values', text: 'Integrity, Excellence, Innovation, Inclusivity, and Social Responsibility form the core values that guide every aspect of our institution.' },
          ].map((item, index) => (
            <div key={index} style={styles.aboutCard}>
              <h3 style={styles.cardTitle}>{item.title}</h3>
              <p style={styles.cardText}>{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Why Choose SCE?</h2>
        <div style={styles.featuresGrid}>
          {[
            { title: 'NAAC A+ Accredited', desc: 'Recognized for academic excellence and quality education standards.' },
            { title: 'Industry Partnerships', desc: 'Strong ties with 200+ leading companies for internships and placements.' },
            { title: 'Modern Infrastructure', desc: 'State-of-the-art labs, libraries, and smart classrooms.' },
            { title: 'Research Excellence', desc: 'Active research centers with funded projects and publications.' },
            { title: 'Experienced Faculty', desc: 'Highly qualified faculty with industry and academic expertise.' },
            { title: 'Holistic Development', desc: 'Sports, cultural activities, and clubs for overall student growth.' },
          ].map((item, index) => (
            <div key={index} style={styles.featureCard}>
              <h4 style={styles.featureTitle}>{item.title}</h4>
              <p style={styles.featureDesc}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.announcementSection}>
        <h2 style={styles.sectionTitle}>Latest Announcements</h2>
        <div style={styles.announcementList}>
          {[
            { date: 'Dec 20, 2024', text: 'End Semester Examinations scheduled from January 10, 2025.' },
            { date: 'Dec 18, 2024', text: 'Campus recruitment drive by TCS on December 28, 2024.' },
            { date: 'Dec 15, 2024', text: 'Annual Technical Fest "TECHNOVATE 2025" registrations open.' },
            { date: 'Dec 10, 2024', text: 'New research lab inaugurated in the Computer Science Department.' },
            { date: 'Dec 05, 2024', text: 'Scholarship applications open for meritorious students.' },
          ].map((item, index) => (
            <div key={index} style={styles.announcementItem}>
              <span style={styles.announcementDate}>{item.date}</span>
              <span style={styles.announcementText}>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { flex: 1, backgroundColor: '#f5f7fa', fontFamily: 'Arial, sans-serif' },
  hero: { backgroundColor: '#e65c00', color: 'white', padding: '80px 40px', textAlign: 'center' },
  heroContent: { maxWidth: '800px', margin: '0 auto' },
  heroTitle: { fontSize: '42px', fontWeight: 'bold', margin: '0 0 20px 0', fontFamily: 'Georgia, serif' },
  heroSubtitle: { fontSize: '22px', margin: '0 0 20px 0', opacity: 0.9, fontStyle: 'italic' },
  heroDesc: { fontSize: '16px', lineHeight: '1.8', opacity: 0.85 },
  statsBar: { backgroundColor: '#bf360c', color: 'white', padding: '30px 40px', display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '20px' },
  statItem: { textAlign: 'center' },
  statNumber: { margin: 0, fontSize: '36px', fontWeight: 'bold', color: '#ffe0b2' },
  statLabel: { margin: '5px 0 0 0', fontSize: '14px', opacity: 0.9 },
  section: { padding: '60px 40px', maxWidth: '1200px', margin: '0 auto' },
  sectionTitle: { fontSize: '32px', fontWeight: 'bold', color: '#bf360c', textAlign: 'center', marginBottom: '40px', borderBottom: '3px solid #e65c00', paddingBottom: '15px' },
  aboutGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' },
  aboutCard: { backgroundColor: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)', borderTop: '4px solid #e65c00' },
  cardTitle: { color: '#bf360c', fontSize: '20px', fontWeight: 'bold', marginBottom: '15px' },
  cardText: { color: '#555', lineHeight: '1.8', fontSize: '15px' },
  featuresGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '25px' },
  featureCard: { backgroundColor: 'white', padding: '25px', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)', borderLeft: '4px solid #e65c00' },
  featureTitle: { color: '#bf360c', fontSize: '18px', fontWeight: 'bold', marginBottom: '10px' },
  featureDesc: { color: '#666', fontSize: '14px', lineHeight: '1.6' },
  announcementSection: { backgroundColor: 'white', padding: '60px 40px', borderTop: '1px solid #e0e0e0' },
  announcementList: { maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '15px' },
  announcementItem: { display: 'flex', gap: '20px', alignItems: 'flex-start', padding: '15px 20px', backgroundColor: '#f5f7fa', borderRadius: '8px', borderLeft: '4px solid #e65c00' },
  announcementDate: { color: '#e65c00', fontWeight: 'bold', fontSize: '13px', minWidth: '100px' },
  announcementText: { color: '#444', fontSize: '14px', lineHeight: '1.5' }
};

export default HomePage;
