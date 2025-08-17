// EmailJS Configuration
// Get these values from your EmailJS account: https://www.emailjs.com/

export const EMAILJS_CONFIG = {
    PUBLIC_KEY: "REMOVED_PUBLIC_KEY",
    SERVICE_ID: "REMOVED_SERVICE_ID",
    TEMPLATE_ID: "REMOVED_TEMPLATE_ID"
};

// Template variables that will be available in your EmailJS template
export const EMAIL_TEMPLATE_VARIABLES = {
    from_name: "{{from_name}}",
    from_email: "{{from_email}}",
    subject: "{{subject}}",
    message: "{{message}}",
    to_name: "{{to_name}}"
}; 