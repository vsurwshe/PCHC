// Utility function to format date to YYYY-MM-DD
function formatDate(date) {
  const d = new Date(date);
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const year = d.getFullYear();
  return `${year}-${month}-${day}`;
}

// Utility function to parse YYYY-MM-DD to readable format
function parseDate(dateString) {
  const [year, month, day] = dateString.split('-');
  return new Date(year, month - 1, day);
}

// Utility function to get today's date in YYYY-MM-DD format
function getTodayDate() {
  return formatDate(new Date());
}

// Utility function to validate email
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Utility function to validate phone number
function isValidPhoneNumber(phone) {
  const phoneRegex = /^[0-9]{10,}$/;
  return phoneRegex.test(phone.replace(/\D/g, ''));
}

// Utility function to validate time slot format
function isValidTimeSlot(time) {
  const timeRegex = /^([01]?[0-9]|2[0-3]):[0-5][0-9]\s?(AM|PM)?$/i;
  return timeRegex.test(time);
}

export { 
  formatDate, 
  parseDate, 
  getTodayDate, 
  isValidEmail, 
  isValidPhoneNumber,
  isValidTimeSlot
};
