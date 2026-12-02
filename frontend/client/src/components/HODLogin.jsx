import { useState } from 'react';
import axios from 'axios';

const HODLogin = ({ onLogin }) => {
  const [hodId, setHodId] = useState('');
  const [secretPassword, setSecretPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('http://localhost:5000/api/hod/login', {
        hodId,
        secretPassword
      });

      if (response.data.success) {
        onLogin(response.data.hod);
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.loginBox}>
      <h2 style={styles.title}>HOD Admin Login</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.inputGroup}>
          <label style={styles.label}>HOD ID</label>
          <input
            type="text"
            value={hodId}
            onChange={(e) => setHodId(e.target.value)}
            style={styles.input}
            placeholder="Enter your HOD ID"
            required
          />
        </div>
        <div style={styles.inputGroup}>
          <label style={styles.label}>Secret Password</label>
          <input
            type="password"
            value={secretPassword}
            onChange={(e) => setSecretPassword(e.target.value)}
            style={styles.input}
            placeholder="Enter your secret password"
            required
          />
        </div>
        {error && <div style={styles.error}>{error}</div>}
        <button type="submit" disabled={loading} style={styles.button}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </div>
  );
};

const styles = {
  loginBox: {
    backgroundColor: 'white',
    padding: '40px',
    borderRadius: '10px',
    boxShadow: '0 15px 35px rgba(0, 0, 0, 0.1)',
    width: '400px',
    maxWidth: '90%'
  },
  title: {
    textAlign: 'center',
    marginBottom: '30px',
    color: '#333',
    fontSize: '28px',
    fontWeight: 'bold'
  },
  form: {
    display: 'flex',
    flexDirection: 'column'
  },
  inputGroup: {
    marginBottom: '20px'
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    color: '#555',
    fontWeight: '500'
  },
  input: {
    width: '100%',
    padding: '12px',
    border: '2px solid #ddd',
    borderRadius: '6px',
    fontSize: '16px',
    transition: 'border-color 0.3s',
    boxSizing: 'border-box'
  },
  button: {
    backgroundColor: '#e65c00',
    color: 'white',
    padding: '12px',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'background-color 0.3s'
  },
  error: {
    color: '#e74c3c',
    marginBottom: '15px',
    textAlign: 'center',
    padding: '10px',
    backgroundColor: '#fdf2f2',
    borderRadius: '4px',
    border: '1px solid #fecaca'
  }
};

export default HODLogin;
