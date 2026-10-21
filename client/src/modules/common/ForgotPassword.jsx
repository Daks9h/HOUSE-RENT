import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { forgotPassword } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import './ForgotPassword.css';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await forgotPassword(email);
      showToast(response.data?.message || 'Password reset link sent!', 'success');
      setIsSubmitted(true);
    } catch (error) {
      const errorMsg =
        error.response?.data?.message ||
        'Failed to process password reset. Please try again.';
      showToast(errorMsg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-password-container">
      <div className="forgot-password-card">
        <h2 className="title">Forgot Password?</h2>
        
        {!isSubmitted ? (
          <>
            <p className="subtitle">
              Don't worry! Enter your registered email address and we'll send you a reset link.
            </p>
            <form onSubmit={handleSubmit} className="forgot-password-form">
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? 'Sending Link...' : 'Send Reset Link'}
              </button>
            </form>
          </>
        ) : (
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h3>Email sent!</h3>
            <p>
              Please check your inbox at <strong>{email}</strong>. We have sent the password reset instructions.
            </p>
            <button 
              onClick={() => setIsSubmitted(false)} 
              className="back-btn"
            >
              Back to Login
            </button>
          </div>
        )}
        
        <div className="footer-links">
          <Link to="/login" className="login-link">Remember password? Log in</Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
