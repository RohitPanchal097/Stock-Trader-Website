// Google Sheets form submission utility
const GOOGLE_SCRIPT_URL = 'YOUR_DEPLOYED_SCRIPT_URL'; // Replace with your script URL

export const submitToGoogleSheets = async (formData) => {
  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors', // Important for CORS handling
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    return {
      success: true,
      message: 'Form submitted successfully'
    };
  } catch (error) {
    console.error('Error submitting form:', error);
    return {
      success: false,
      message: 'Error submitting form. Please try again.'
    };
  }
};

// Example form data structure
export const formTypes = {
  CONTACT: 'contact',
  QUERY: 'query',
  SUBSCRIPTION: 'subscription'
};

// Utility function to format form data based on form type
export const formatFormData = (type, data) => {
  const timestamp = new Date().toISOString();
  
  switch(type) {
    case formTypes.CONTACT:
      return {
        type: 'Contact Form',
        timestamp,
        ...data
      };
      
    case formTypes.QUERY:
      return {
        type: 'Query Form',
        timestamp,
        ...data
      };
      
    case formTypes.SUBSCRIPTION:
      return {
        type: 'Subscription Form',
        timestamp,
        ...data
      };
      
    default:
      return {
        type: 'Other',
        timestamp,
        ...data
      };
  }
}; 