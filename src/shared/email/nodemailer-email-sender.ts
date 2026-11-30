
import nodemailer from "nodemailer";
import type { EmailSender } from "../../modules/users/application/ports/email-sender.port.js";

export class NodemailerEmailSender implements EmailSender {
  private transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  async sendVerificationEmail(
    email: string,
    verificationCode: string,
  ): Promise<void> {
    await this.transporter.sendMail({
      from: `"Library System" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Verify Your Library Account 🌿",

      text: `Welcome to Library System! Your verification code is ${verificationCode}. It expires in 2 minutes.`,

      html: `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Verify Your Library Account</title>
        </head>

        <body style="
          margin: 0;
          padding: 0;
          background-color: #f0faf6;
          font-family: Arial, Helvetica, sans-serif;
          color: #334155;
        ">

          <table width="100%" cellpadding="0" cellspacing="0"
            style="background-color: #f0faf6; padding: 40px 15px;">

            <tr>
              <td align="center">

                <table width="100%" cellpadding="0" cellspacing="0"
                  style="
                    max-width: 520px;
                    background-color: #ffffff;
                    border-radius: 18px;
                    overflow: hidden;
                    box-shadow: 0 8px 30px rgba(16, 185, 129, 0.08);
                  ">

                  <!-- Header -->
                  <tr>
                    <td align="center"
                      style="
                        background-color: #a7f3d0;
                        padding: 35px 20px;
                      ">

                      <div style="font-size: 42px;">📚</div>

                      <h1 style="
                        margin: 12px 0 5px;
                        color: #065f46;
                        font-size: 27px;
                      ">
                        Library System
                      </h1>

                      <p style="
                        margin: 0;
                        color: #047857;
                        font-size: 14px;
                      ">
                        Your gateway to a world of knowledge
                      </p>

                    </td>
                  </tr>

                  <!-- Content -->
                  <tr>
                    <td style="padding: 35px 30px;">

                      <h2 style="
                        margin: 0 0 15px;
                        color: #065f46;
                        font-size: 23px;
                        text-align: center;
                      ">
                        Welcome to Our Library!
                      </h2>

                      <p style="
                        font-size: 15px;
                        line-height: 1.8;
                        color: #64748b;
                        text-align: center;
                        margin-bottom: 25px;
                      ">
                        Thank you for joining us!
                        Please verify your email address using
                        the verification code below.
                      </p>

                      <p style="
                        text-align: center;
                        color: #475569;
                        font-size: 14px;
                        margin-bottom: 12px;
                      ">
                        Your verification code
                      </p>

                      <!-- OTP -->
                      <div style="
                        background-color: #ecfdf5;
                        border: 2px dashed #6ee7b7;
                        border-radius: 12px;
                        padding: 22px 10px;
                        text-align: center;
                        margin: 0 auto 25px;
                      ">

                        <span style="
                          color: #047857;
                          font-size: 34px;
                          font-weight: bold;
                          letter-spacing: 9px;
                        ">
                          ${verificationCode}
                        </span>

                      </div>

                      <p style="
                        text-align: center;
                        color: #64748b;
                        font-size: 13px;
                        line-height: 1.7;
                      ">
                        This code will expire in
                        <strong style="color: #059669;">2 minutes</strong>.
                        Please do not share it with anyone.
                      </p>

                      <hr style="
                        border: none;
                        border-top: 1px solid #e2e8f0;
                        margin: 28px 0;
                      " />

                      <p style="
                        text-align: center;
                        color: #94a3b8;
                        font-size: 12px;
                        line-height: 1.7;
                      ">
                        If you didn't create a Library System account,
                        you can safely ignore this email.
                      </p>

                    </td>
                  </tr>

                  <!-- Footer -->
                  <tr>
                    <td align="center"
                      style="
                        background-color: #f0fdf4;
                        padding: 20px;
                      ">

                      <p style="
                        margin: 0;
                        color: #059669;
                        font-size: 13px;
                        font-weight: bold;
                      ">
                        Made with care for book lovers 💚
                      </p>

                      <p style="
                        margin: 8px 0 0;
                        color: #94a3b8;
                        font-size: 11px;
                      ">
                        © Library System. All rights reserved.
                      </p>

                    </td>
                  </tr>

                </table>

              </td>
            </tr>

          </table>

        </body>
        </html>
      `,
    });
  }
}
