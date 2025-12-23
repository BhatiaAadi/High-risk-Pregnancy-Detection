// 192.168.1.27

// const API_BASE_URL = 'http://192.168.137.108:8000';
const API_BASE_URL = 'http://192.168.162.238:8000';


/**
 * Sends the form data to the backend API for a risk prediction.
 * @param {object} formData - The data collected from the input form.
 * @returns {Promise<object>} - A promise that resolves to the prediction result from the API.
 */
export const getPrediction = async (formData) => {
  try {
    // We use the "fetch" API, which is built into React Native, to make a network request.
    // This is an "async" function, which means it can "await" for the network response.
    const response = await fetch(`${API_BASE_URL}/predict`, {
      method: 'POST', // We are sending data, so we use the POST method.
      headers: {
        // This header tells the server that we are sending data in JSON format.
        'Content-Type': 'application/json',
      },
      // JSON.stringify converts our JavaScript object into a JSON string,
      // which is the format the API expects.
      body: JSON.stringify(formData),
    });

    // The API will send back a response. We first check if the request was successful.
    // A status code of 200-299 means success.
    if (!response.ok) {
      // If the server returned an error (like 400 for bad data or 500 for a server error),
      // we throw an error here to be caught by the 'catch' block below.
      const errorData = await response.json(); // Try to get error details from the body
      throw new Error(errorData.detail || 'Something went wrong on the server.');
    }

    // If the response was successful, we parse the JSON body of the response.
    const predictionResult = await response.json();
    return predictionResult;

  } catch (error) {
    // This 'catch' block handles network errors (e.g., no internet connection)
    // or the error we threw above.
    console.error('API Error:', error);
    // We re-throw the error so the screen component knows something went wrong.
    throw error;
  }
};
