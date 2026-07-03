import { resend } from "@/lib/resend";

export const sendEmailVerification = async ({
  verificationCode,
}: {
  email: string;
  verificationCode: string;
}) => {
  return await resend.emails.send({
    from: "onboarding@resend.dev",
    to: "nguyenvantin3041997@gmail.com", // for now, always send to this email for developing
    subject: "Xác thực tài khoản Task-Tracker",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e4e4e7; border-radius: 8px;">
        <h2 style="color: #18181b; margin-bottom: 16px;">Xác thực tài khoản của bạn</h2>
        <p style="color: #3f3f46; font-size: 16px; line-height: 24px;">Cảm ơn bạn đã đăng ký tài khoản tại Task-Tracker. Dưới đây là mã xác thực của bạn:</p>
        <div style="background-color: #f4f4f5; border-radius: 6px; padding: 16px; text-align: center; margin: 24px 0;">
          <span style="font-family: monospace; font-size: 32px; font-weight: bold; letter-spacing: 4px; color: #18181b;">${verificationCode}</span>
        </div>
        <p style="color: #71717a; font-size: 14px; line-height: 20px;">Mã này sẽ được sử dụng để xác thực địa chỉ email đăng ký của bạn. Vui lòng không chia sẻ mã này với bất kỳ ai.</p>
        <hr style="border: 0; border-top: 1px solid #e4e4e7; margin: 24px 0;" />
        <p style="color: #a1a1aa; font-size: 12px; text-align: center;">© ${new Date().getFullYear()} Task-Tracker. All rights reserved.</p>
      </div>
    `,
  });
};
