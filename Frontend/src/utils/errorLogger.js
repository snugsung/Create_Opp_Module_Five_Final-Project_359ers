/**
 * Logs network errors with detailed information
 */
export const logNetworkError = (error, context = '') => {
  const timestamp = new Date().toISOString();
  const errorDetails = {
    timestamp,
    context,
    message: error.message,
    status: error.status,
    statusText: error.statusText,
    url: error.url,
    method: error.method,
    stack: error.stack
  };
  
  console.error(`[${timestamp}] Network Error in ${context}:`, errorDetails);
  
  return errorDetails;
};

export const createUserFriendlyError = (error) => {
  if (error.status !== undefined) {
    return `[Error ${error.status}] ${error.message || 'Something went wrong'}`;
  }
  return error.message || 'Oops, something went wrong';
};