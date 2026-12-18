import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { CreditCard, Lock, CheckCircle } from 'lucide-react';

export default function Payment() {
  const navigate = useNavigate();
  const location = useLocation();
  const selectedPlan = location.state?.plan;

  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: ''
  });
  const [processing, setProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!selectedPlan) {
      navigate('/');
    }
  }, [selectedPlan, navigate]);

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    return parts.length ? parts.join(' ') : value;
  };

  const formatExpiryDate = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.slice(0, 2) + '/' + v.slice(2, 4);
    }
    return v;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;

    if (name === 'cardNumber') {
      formattedValue = formatCardNumber(value);
    } else if (name === 'expiryDate') {
      formattedValue = formatExpiryDate(value);
    } else if (name === 'cvv') {
      formattedValue = value.replace(/[^0-9]/gi, '').slice(0, 3);
    }

    setCardDetails(prev => ({ ...prev, [name]: formattedValue }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (cardDetails.cardNumber.replace(/\s/g, '').length !== 16) {
      newErrors.cardNumber = 'Card number must be 16 digits';
    }
    if (!cardDetails.cardName.trim()) {
      newErrors.cardName = 'Cardholder name is required';
    }
    if (cardDetails.expiryDate.length !== 5) {
      newErrors.expiryDate = 'Invalid expiry date';
    }
    if (cardDetails.cvv.length !== 3) {
      newErrors.cvv = 'CVV must be 3 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePayment = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setProcessing(false);
      setPaymentSuccess(true);
      
      setTimeout(() => {
        // Save subscription to user
        const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
        const isNewUser = currentUser.isNewUser === true;
        
        const updatedUser = {
          ...currentUser,
          subscription: {
            plan: selectedPlan.id,
            planName: selectedPlan.name,
            price: selectedPlan.price,
            startDate: new Date().toISOString(),
            status: 'active',
            cardDetails: {
              last4: cardDetails.cardNumber.slice(-4),
              cardName: cardDetails.cardName
            }
          },
          isNewUser: false
        };
        localStorage.setItem('currentUser', JSON.stringify(updatedUser));
        
        // Update in registeredUsers
        const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        const userIndex = registeredUsers.findIndex(u => u.user?.email === currentUser.email);
        if (userIndex !== -1) {
          registeredUsers[userIndex].user.subscription = updatedUser.subscription;
          registeredUsers[userIndex].user.isNewUser = false;
          localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
        }
        
        localStorage.removeItem('pendingSubscription');
        
        // Check if user has completed profile
        const hasProfile = updatedUser.fitnessGoal || updatedUser.weight || updatedUser.height;
        
        if (isNewUser || !hasProfile) {
          // New user or incomplete profile - go to profile page
          navigate('/fitness-profile');
        } else {
          // Existing user with complete profile - go to dashboard
          navigate('/dashboard');
        }
      }, 2000);
    }, 3000);
  };

  if (!selectedPlan) return null;

  if (paymentSuccess) {
    return (
      <div style={{
        minHeight: '100vh',
        background: '#000',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}>
        <div style={{
          textAlign: 'center',
          animation: 'fadeIn 0.5s ease-in'
        }}>
          <CheckCircle size={80} color="#3b82f6" style={{ marginBottom: '20px' }} />
          <h2 style={{ color: 'white', fontSize: '2rem', marginBottom: '10px' }}>Payment Successful!</h2>
          <p style={{ color: 'rgba(255,255,255,0.7)' }}>Redirecting to registration...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        maxWidth: '900px',
        width: '100%',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '30px',
        '@media (max-width: 768px)': {
          gridTemplateColumns: '1fr'
        }
      }}>
        {/* Order Summary */}
        <div style={{
          background: 'rgba(255,255,255,0.05)',
          borderRadius: '20px',
          padding: '40px',
          border: '1px solid rgba(255,255,255,0.1)',
          backdropFilter: 'blur(10px)'
        }}>
          <h3 style={{ color: 'white', marginBottom: '20px', fontSize: '1.5rem' }}>Order Summary</h3>
          
          <div style={{
            background: `linear-gradient(135deg, ${selectedPlan.color}20, ${selectedPlan.color}10)`,
            borderRadius: '15px',
            padding: '25px',
            marginBottom: '30px',
            border: `1px solid ${selectedPlan.color}40`
          }}>
            <h4 style={{ color: selectedPlan.color, fontSize: '1.8rem', marginBottom: '10px' }}>
              {selectedPlan.name} Plan
            </h4>
            <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '20px' }}>Monthly Subscription</p>
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ color: 'rgba(255,255,255,0.7)' }}>Subtotal</span>
                <span style={{ color: 'white' }}>{selectedPlan.price}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ color: 'rgba(255,255,255,0.7)' }}>Tax</span>
                <span style={{ color: 'white' }}>$0.00</span>
              </div>
              <div style={{
                borderTop: '1px solid rgba(255,255,255,0.1)',
                paddingTop: '15px',
                marginTop: '15px',
                display: 'flex',
                justifyContent: 'space-between'
              }}>
                <span style={{ color: 'white', fontWeight: 'bold', fontSize: '1.2rem' }}>Total</span>
                <span style={{ color: selectedPlan.color, fontWeight: 'bold', fontSize: '1.5rem' }}>
                  {selectedPlan.price}
                </span>
              </div>
            </div>
          </div>

          <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}>
            <p style={{ marginBottom: '10px' }}>✓ Cancel anytime</p>
            <p style={{ marginBottom: '10px' }}>✓ Secure payment processing</p>
            <p>✓ 30-day money-back guarantee</p>
          </div>
        </div>

        {/* Payment Form */}
        <div style={{
          background: 'rgba(255,255,255,0.05)',
          borderRadius: '20px',
          padding: '40px',
          border: '1px solid rgba(255,255,255,0.1)',
          backdropFilter: 'blur(10px)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '30px' }}>
            <Lock size={24} color="#3b82f6" style={{ marginRight: '10px' }} />
            <h3 style={{ color: 'white', fontSize: '1.5rem', margin: 0 }}>Secure Payment</h3>
          </div>

          <form onSubmit={handlePayment}>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem' }}>
                Card Number
              </label>
              <div style={{ position: 'relative' }}>
                <CreditCard style={{
                  position: 'absolute',
                  left: '15px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'rgba(255,255,255,0.5)'
                }} size={20} />
                <input
                  type="text"
                  name="cardNumber"
                  value={cardDetails.cardNumber}
                  onChange={handleInputChange}
                  placeholder="1234 5678 9012 3456"
                  maxLength="19"
                  required
                  style={{
                    width: '100%',
                    padding: '14px 14px 14px 50px',
                    background: 'rgba(255,255,255,0.05)',
                    border: errors.cardNumber ? '1px solid #ef4444' : '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '10px',
                    color: 'white',
                    fontSize: '1rem',
                    letterSpacing: '0.05em'
                  }}
                />
              </div>
              {errors.cardNumber && (
                <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '5px', display: 'block' }}>
                  {errors.cardNumber}
                </span>
              )}
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem' }}>
                Cardholder Name
              </label>
              <input
                type="text"
                name="cardName"
                value={cardDetails.cardName}
                onChange={handleInputChange}
                placeholder="JOHN DOE"
                required
                style={{
                  width: '100%',
                  padding: '14px',
                  background: 'rgba(255,255,255,0.05)',
                  border: errors.cardName ? '1px solid #ef4444' : '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '10px',
                  color: 'white',
                  fontSize: '1rem',
                  textTransform: 'uppercase'
                }}
              />
              {errors.cardName && (
                <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '5px', display: 'block' }}>
                  {errors.cardName}
                </span>
              )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '30px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem' }}>
                  Expiry Date
                </label>
                <input
                  type="text"
                  name="expiryDate"
                  value={cardDetails.expiryDate}
                  onChange={handleInputChange}
                  placeholder="MM/YY"
                  maxLength="5"
                  required
                  style={{
                    width: '100%',
                    padding: '14px',
                    background: 'rgba(255,255,255,0.05)',
                    border: errors.expiryDate ? '1px solid #ef4444' : '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '10px',
                    color: 'white',
                    fontSize: '1rem'
                  }}
                />
                {errors.expiryDate && (
                  <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '5px', display: 'block' }}>
                    {errors.expiryDate}
                  </span>
                )}
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem' }}>
                  CVV
                </label>
                <input
                  type="text"
                  name="cvv"
                  value={cardDetails.cvv}
                  onChange={handleInputChange}
                  placeholder="123"
                  maxLength="3"
                  required
                  style={{
                    width: '100%',
                    padding: '14px',
                    background: 'rgba(255,255,255,0.05)',
                    border: errors.cvv ? '1px solid #ef4444' : '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '10px',
                    color: 'white',
                    fontSize: '1rem'
                  }}
                />
                {errors.cvv && (
                  <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '5px', display: 'block' }}>
                    {errors.cvv}
                  </span>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={processing}
              style={{
                width: '100%',
                padding: '16px',
                background: processing ? '#666' : `linear-gradient(135deg, ${selectedPlan.color}, ${selectedPlan.color}dd)`,
                border: 'none',
                borderRadius: '12px',
                color: 'white',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                cursor: processing ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px'
              }}
            >
              {processing ? (
                <>
                  <div style={{
                    width: '20px',
                    height: '20px',
                    border: '3px solid rgba(255,255,255,0.3)',
                    borderTop: '3px solid white',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                  }} />
                  Processing Payment...
                </>
              ) : (
                <>
                  <Lock size={20} />
                  Pay {selectedPlan.price}
                </>
              )}
            </button>
          </form>

          <div style={{ marginTop: '20px', textAlign: 'center' }}>
            <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', marginBottom: '10px' }}>
              🔒 Your payment information is secure and encrypted
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', opacity: 0.6 }}>
              <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>💳 Visa</span>
              <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>💳 Mastercard</span>
              <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>💳 Amex</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        @media (max-width: 768px) {
          div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
