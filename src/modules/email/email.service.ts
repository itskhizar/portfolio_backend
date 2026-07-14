import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { Resend } from 'resend';

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  private transporter: nodemailer.Transporter | null = null;
  private resend: Resend | null = null;
  private fromEmail: string;

  constructor(private configService: ConfigService) {
    this.fromEmail = this.configService.get<string>('EMAIL_FROM') || 'onboarding@resend.dev';

    const resendApiKey = this.configService.get<string>('RESEND_API_KEY');
    if (resendApiKey && resendApiKey !== 're_placeholder') {
      this.resend = new Resend(resendApiKey);
      this.logger.log('Resend client initialized');
    } else {
      const host = this.configService.get<string>('SMTP_HOST');
      const port = parseInt(this.configService.get<string>('SMTP_PORT') || '587', 10);
      const user = this.configService.get<string>('SMTP_USER');
      const pass = this.configService.get<string>('SMTP_PASS');

      if (host && user && pass && pass !== 'placeholder') {
        this.transporter = nodemailer.createTransport({
          host,
          port,
          secure: port === 465,
          auth: { user, pass },
        });
        this.logger.log('Nodemailer SMTP transporter initialized');
      } else {
        this.logger.warn('No valid email configuration found. Falling back to console logging.');
      }
    }
  }

  async sendEmail(to: string, subject: string, html: string): Promise<void> {
    try {
      if (this.resend) {
        await this.resend.emails.send({
          from: this.fromEmail,
          to,
          subject,
          html,
        });
        this.logger.log(`Email sent to ${to} via Resend`);
      } else if (this.transporter) {
        await this.transporter.sendMail({
          from: this.fromEmail,
          to,
          subject,
          html,
        });
        this.logger.log(`Email sent to ${to} via SMTP`);
      } else {
        this.logger.log(`[SIMULATED EMAIL SENT]
To: ${to}
Subject: ${subject}
Body: ${html.substring(0, 500)}...`);
      }
    } catch (error) {
      this.logger.error(`Failed to send email to ${to}: ${error.message}`, error.stack);
    }
  }
}
