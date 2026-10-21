const { Resend } = require("resend");

const getResendClient = () => {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  return new Resend(apiKey);
};

/**
 * Sends a password reset email
 * @param {string} to - Recipient email
 * @param {string} resetUrl - Full URL to password reset form
 */
const sendPasswordResetEmail = async (to, resetUrl) => {
  const resend = getResendClient();
  const from = process.env.EMAIL_FROM || "Homify <onboarding@resend.dev>";
  const htmlContent = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff;">
      <h2 style="color: #0f172a; margin-top: 0;">Reset Your Homify Password</h2>
      <p style="color: #475569; font-size: 15px; line-height: 1.6;">
        You recently requested to reset your password for your Homify account. Click the button below to set a new password:
      </p>
      <div style="margin: 28px 0; text-align: center;">
        <a href="${resetUrl}" style="background-color: #6366f1; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-weight: 600; font-size: 15px; display: inline-block;">
          Reset Password
        </a>
      </div>
      <p style="color: #64748b; font-size: 13px; line-height: 1.5;">
        This link is valid for <strong>1 hour</strong>. If you did not request a password reset, you can safely ignore this email.
      </p>
      <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
      <p style="color: #94a3b8; font-size: 12px; line-height: 1.4; word-break: break-all;">
        Or copy and paste this link in your browser:<br />
        <a href="${resetUrl}" style="color: #6366f1;">${resetUrl}</a>
      </p>
    </div>
  `;

  console.log(`[EMAIL] Attempting to send password reset to: ${to}`);
  console.log(`[EMAIL-DEBUG] Reset URL: ${resetUrl}`);

  if (resend) {
    try {
      const response = await resend.emails.send({
        from,
        to,
        subject: "Homify - Password Reset Request",
        html: htmlContent,
      });

      if (response.error) {
        console.warn("[EMAIL-RESEND-WARNING]", response.error.message);
        return { success: true, simulated: true, warning: response.error.message };
      }

      console.log(`[EMAIL] Sent successfully via Resend. ID: ${response.data?.id}`);
      return { success: true, id: response.data?.id };
    } catch (err) {
      console.warn("[EMAIL-RESEND-ERROR] Falling back to console token:", err.message);
      return { success: true, simulated: true, warning: err.message };
    }
  }

  return { success: true, simulated: true, note: "No RESEND_API_KEY configured" };
};

/**
 * Sends a contact form notification to admin
 * @param {object} contactData - { name, email, subject, message }
 */
const sendContactFormEmail = async ({ name, email, subject, message }) => {
  const resend = getResendClient();
  const from = process.env.EMAIL_FROM || "Homify <onboarding@resend.dev>";
  const to = process.env.CONTACT_EMAIL || "support@homify.com";

  const htmlContent = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px;">
      <h2 style="color: #0f172a; margin-top: 0;">New Contact Form Message</h2>
      <p><strong>From:</strong> ${name} &lt;${email}&gt;</p>
      <p><strong>Subject:</strong> ${subject}</p>
      <div style="margin: 20px 0; padding: 16px; background-color: #f8fafc; border-left: 4px solid #6366f1; border-radius: 4px;">
        <p style="white-space: pre-wrap; margin: 0; color: #334155;">${message}</p>
      </div>
      <p style="color: #64748b; font-size: 13px;">Received via Homify Contact Us form.</p>
    </div>
  `;

  console.log(`[CONTACT-EMAIL] New contact message from ${name} (${email}): ${subject}`);

  if (resend) {
    try {
      const response = await resend.emails.send({
        from,
        to,
        reply_to: email,
        subject: `[Homify Contact] ${subject} - from ${name}`,
        html: htmlContent,
      });

      if (response.error) {
        console.warn("[CONTACT-RESEND-WARNING]", response.error.message);
        return { success: true, simulated: true, warning: response.error.message };
      }

      return { success: true, id: response.data?.id };
    } catch (err) {
      console.warn("[CONTACT-RESEND-ERROR]", err.message);
      return { success: true, simulated: true, warning: err.message };
    }
  }

  return { success: true, simulated: true };
};

module.exports = {
  sendPasswordResetEmail,
  sendContactFormEmail,
};
