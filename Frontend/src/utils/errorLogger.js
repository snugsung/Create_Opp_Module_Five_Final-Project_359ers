export const logNetworkError = (error, context = "") => {
  console.group("Network/API Error");
  if (context) console.error("Context:", context);

  if (error?.status) console.error("Status:", error.status);
  if (error?.url) console.error("URL:", error.url);
  if (error?.method) console.error("Method:", error.method);

  console.error("Error:", error);
  console.groupEnd();
};

export const createUserFriendlyError = (error) => {
  if (!error?.status || error.status === 0) {
    return "Unable to connect. Please try again.";
  }

  // Generic status-based messages
  switch (error.status) {
    case 404:
      return "We couldn’t find what you were looking for.";
    case 500:
      return "Something went wrong on our end. Please try again.";
    default:
      return "Something went wrong. Please try again.";
  }
};
