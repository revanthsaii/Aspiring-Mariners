/**
 * Adapter stub for third-party email marketing platforms
 * (e.g. Mailchimp, ConvertKit, SendGrid, Brevo, or ActiveCampaign).
 * Can be switched by configuring the chosen provider's API key.
 */

export interface NewsletterSubscriberPayload {
  email: string;
  consentTimestamp: Date;
  source: string;
}

export interface NewsletterAdapter {
  subscribe(payload: NewsletterSubscriberPayload): Promise<{ success: boolean; providerId?: string }>;
}

class DefaultNewsletterAdapter implements NewsletterAdapter {
  private providerKey: string | undefined;

  constructor() {
    this.providerKey = process.env.NEWSLETTER_PROVIDER_KEY;
  }

  async subscribe(payload: NewsletterSubscriberPayload): Promise<{ success: boolean; providerId?: string }> {
    // If a provider key is configured in production, forward to third-party API here
    if (this.providerKey && this.providerKey.trim().length > 0) {
      console.log(
        `[Newsletter Adapter] Forwarding subscriber to configured provider: ${payload.email}`
      );
      // Example integration stub:
      // await fetch('https://api.provider.com/v1/subscribers', { ... });
      return { success: true, providerId: `ext-${Date.now()}` };
    }

    // Default: internal database handles subscriber records
    console.log(
      `[Newsletter Adapter] Handled internally via PostgreSQL/Prisma: ${payload.email} at ${payload.consentTimestamp.toISOString()}`
    );
    return { success: true };
  }
}

export const newsletterAdapter: NewsletterAdapter = new DefaultNewsletterAdapter();
