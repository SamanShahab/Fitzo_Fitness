// ============================================
// HOW TO USE REACT-TOASTIFY IN YOUR PROJECT
// ============================================

// STEP 1: Import toast functions in your component
import { showSuccess, showError, showInfo, showWarning, showLoading, updateToast } from '../utils/toast';

// STEP 2: Use in your functions

// Example 1: Simple Success Message
const handleSave = () => {
  // Your save logic here
  showSuccess('Settings saved successfully!');
};

// Example 2: Simple Error Message
const handleDelete = () => {
  try {
    // Your delete logic here
    showSuccess('Item deleted successfully!');
  } catch (error) {
    showError('Failed to delete item!');
  }
};

// Example 3: Info Message
const handleInfo = () => {
  showInfo('Please fill all required fields');
};

// Example 4: Warning Message
const handleWarning = () => {
  showWarning('This action cannot be undone!');
};

// Example 5: Loading Toast (for async operations)
const handleAsyncOperation = async () => {
  const toastId = showLoading('Processing...');
  
  try {
    // Your async operation here
    await someAsyncFunction();
    updateToast(toastId, 'success', 'Operation completed!');
  } catch (error) {
    updateToast(toastId, 'error', 'Operation failed!');
  }
};

// ============================================
// REPLACE ALL alert() CALLS WITH TOAST
// ============================================

// OLD WAY (Don't use):
// alert('Success!');
// alert('Error occurred!');

// NEW WAY (Use this):
// showSuccess('Success!');
// showError('Error occurred!');

// ============================================
// EXAMPLES FOR COMMON SCENARIOS
// ============================================

// Login Success
showSuccess('Welcome back! Login successful');

// Login Failed
showError('Invalid credentials. Please try again');

// Form Validation
showWarning('Please fill all required fields');

// Data Saved
showSuccess('Data saved successfully!');

// API Error
showError('Failed to fetch data. Please try again');

// Class Added
showSuccess('Class added successfully!');

// Workout Completed
showSuccess('Workout completed! Great job!');

// Payment Success
showSuccess('Payment processed successfully!');

// Export for reference
export {
  handleSave,
  handleDelete,
  handleInfo,
  handleWarning,
  handleAsyncOperation
};
