export const metadata = { title: 'Privacy Policy | GoViraleza' };

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-(--bg) text-(--muted)">
      <div className="mx-auto max-w-3xl px-6 py-20">
        <h1 className="text-3xl font-bold text-(--txt) mb-2">Privacy Policy</h1>
        <p className="text-sm text-(--muted-2) mb-12">Last updated: December 13, 2026</p>

        <div className="prose prose-invert prose-sm prose-zinc max-w-none space-y-8 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-(--txt) [&_h2]:mt-10 [&_h2]:mb-4 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-(--txt) [&_p]:leading-relaxed [&_ul]:space-y-2 [&_li]:text-(--muted)">

          <p>
            This Privacy Policy describes how GoViraleza (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) collects, uses, stores, and protects your personal information when you use our Service. By using the Service, you consent to the data practices described in this policy.
          </p>

          <h2>1. Information We Collect</h2>

          <h3>1.1 Account Information</h3>
          <p>When you create an account, we collect:</p>
          <ul>
            <li>Your name</li>
            <li>Email address</li>
            <li>Password (stored as a bcrypt hash, never in plain text)</li>
          </ul>

          <h3>1.2 Brand and Business Information</h3>
          <p>When you configure brands in the Service, we collect:</p>
          <ul>
            <li>Brand name and slug</li>
            <li>Instagram handle</li>
            <li>Website URL (optional)</li>
            <li>Brand description (optional)</li>
            <li>Brand colors and logo</li>
            <li>Brand voice preferences (tone, style, do&apos;s and don&apos;ts)</li>
          </ul>

          <h3>1.3 Third-Party API Keys</h3>
          <p>
            When you connect third-party services (Buffer, Pixabay, Gemini, etc.), we store your API keys encrypted using AES-256 encryption. We never store API keys in plain text. These keys are used solely to make API calls on your behalf.
          </p>

          <h3>1.4 Instagram Data</h3>
          <p>We collect publicly available Instagram data including:</p>
          <ul>
            <li>Public profile information (follower count, following count, post count, bio)</li>
            <li>Public post data (captions, likes, comments, timestamps)</li>
            <li>Public hashtag usage</li>
          </ul>
          <p>
            This data is collected from publicly accessible Instagram pages and is used solely for analytics and competitor intelligence features within the Service.
          </p>

          <h3>1.5 Generated Content</h3>
          <p>We store content you create through the Service, including:</p>
          <ul>
            <li>AI-generated captions, hooks, and hashtags</li>
            <li>Processed images with overlays</li>
            <li>Draft and scheduled posts</li>
          </ul>

          <h3>1.6 Usage Data</h3>
          <p>We may collect anonymous usage data including pages visited, features used, and error logs for the purpose of improving the Service.</p>

          <h2>2. How We Use Your Information</h2>
          <p>We use your information to:</p>
          <ul>
            <li>Provide and maintain the Service</li>
            <li>Generate AI-powered content tailored to your brands</li>
            <li>Perform competitor analysis on your behalf</li>
            <li>Schedule posts through connected services (e.g., Buffer)</li>
            <li>Calculate analytics and insights for your accounts</li>
            <li>Communicate with you about the Service (e.g., security alerts, updates)</li>
            <li>Improve and develop new features</li>
            <li>Comply with legal obligations</li>
          </ul>

          <h2>3. Data Sharing and Third Parties</h2>
          <p>
            <strong className="text-(--txt)">We do not sell, rent, or trade your personal information to third parties.</strong>
          </p>
          <p>Your data may be shared with third-party services only as necessary to provide the Service:</p>
          <ul>
            <li><strong className="text-(--txt)">Cerebras AI and Google Gemini:</strong> Your brand information, brand voice settings and content context are sent to one of these two AI services to write captions, hooks and other text. Which one is used can change from time to time. We do not send your account details (your name, email address or password).</li>
            <li><strong className="text-(--txt)">Buffer:</strong> Post content and scheduling information are sent when you schedule posts.</li>
            <li><strong className="text-(--txt)">Pixabay / Image Providers:</strong> Search queries are sent to find images. No personal data is shared.</li>
            <li><strong className="text-(--txt)">Google Gemini (images):</strong> Image generation prompts are sent when you use AI image generation, using the Gemini key you connected. We do not add your account details to these prompts.</li>
            <li><strong className="text-(--txt)">Meta (Facebook and Instagram):</strong> If you connect an Instagram or Facebook account, we keep the access token that Meta gives us (stored encrypted), along with the Instagram account ID, username, account type, name and profile picture. We use it to publish posts, read insights and run ads that you set up. You can disconnect at any time.</li>
            <li><strong className="text-(--txt)">Resend:</strong> Your email address is sent to our email service when you ask for a password reset email.</li>
            <li><strong className="text-(--txt)">Vercel Blob and GitHub:</strong> Images that go with your posts may be stored in Vercel Blob storage or in a public GitHub repository so that Buffer and Instagram can fetch them. Anyone with the link can see these images.</li>
            <li><strong className="text-(--txt)">Instagram:</strong> We access publicly available data. We do not use your Instagram login credentials.</li>
            <li><strong className="text-(--txt)">Neon (Database):</strong> Your data is stored in a PostgreSQL database hosted by Neon. Data is encrypted in transit.</li>
            <li><strong className="text-(--txt)">Vercel (Hosting):</strong> The Service is hosted on Vercel. Vercel may collect server logs and performance data.</li>
          </ul>

          <h2>4. Data Security</h2>
          <p>We implement reasonable security measures to protect your data:</p>
          <ul>
            <li>Passwords are hashed using bcrypt with salt rounds</li>
            <li>API keys are encrypted using AES-256 before storage</li>
            <li>All data transmission uses HTTPS/TLS encryption</li>
            <li>Database access is restricted and authenticated</li>
            <li>Sessions use JWT tokens with secure, HTTP-only cookies</li>
          </ul>
          <p>
            <strong className="text-(--txt)">However, no method of transmission or storage is 100% secure. We cannot guarantee absolute security of your data. You acknowledge and accept this inherent risk.</strong>
          </p>

          <h2>5. Data Retention</h2>
          <p>
            We retain your data for as long as your account is active. If you delete your account, we will delete your personal data within 30 days, except where retention is required by law or for legitimate business purposes (e.g., resolving disputes, enforcing agreements).
          </p>
          <p>
            Scraped Instagram data (public post data and profile stats) may be retained in aggregate, anonymized form for analytics purposes after account deletion.
          </p>

          <h2>6. Your Rights</h2>
          <p>Depending on your jurisdiction, you may have the right to:</p>
          <ul>
            <li><strong className="text-(--txt)">Access:</strong> Request a copy of the personal data we hold about you</li>
            <li><strong className="text-(--txt)">Rectification:</strong> Request correction of inaccurate data</li>
            <li><strong className="text-(--txt)">Deletion:</strong> Request deletion of your personal data</li>
            <li><strong className="text-(--txt)">Portability:</strong> Request your data in a structured, machine-readable format</li>
            <li><strong className="text-(--txt)">Objection:</strong> Object to certain processing of your data</li>
            <li><strong className="text-(--txt)">Withdrawal of Consent:</strong> Withdraw consent at any time where processing is based on consent</li>
          </ul>
          <p>
            To exercise any of these rights, contact us at <strong className="text-(--txt)">privacy@goviraleza.com</strong>.
          </p>

          <h2>7. Cookies and Tracking</h2>
          <p>
            We use essential cookies for authentication and session management. We do not use third-party advertising cookies or tracking pixels.
          </p>

          <h2>8. Children&apos;s Privacy</h2>
          <p>
            The Service is not intended for use by anyone under the age of 18. We do not knowingly collect personal information from children. If we become aware that we have collected data from a child under 18, we will delete it promptly.
          </p>

          <h2>9. International Data Transfers</h2>
          <p>
            Your data may be transferred to and processed in countries other than your country of residence, including the United States and Australia. By using the Service, you consent to such transfers. We ensure appropriate safeguards are in place for international data transfers.
          </p>

          <h2>10. GDPR Compliance (European Users)</h2>
          <p>If you are located in the European Economic Area (EEA), the following applies:</p>
          <ul>
            <li>Our legal basis for processing is your consent (account creation) and legitimate interest (service provision)</li>
            <li>You have the right to lodge a complaint with your local data protection authority</li>
            <li>We process data in accordance with GDPR principles of data minimization and purpose limitation</li>
          </ul>

          <h2>11. CCPA Compliance (California Users)</h2>
          <p>If you are a California resident:</p>
          <ul>
            <li>You have the right to know what personal information we collect and how it is used</li>
            <li>You have the right to request deletion of your personal information</li>
            <li>We do not sell personal information</li>
            <li>We will not discriminate against you for exercising your privacy rights</li>
          </ul>

          <h2>12. Australian Privacy Act Compliance</h2>
          <p>
            We comply with the Australian Privacy Principles (APPs) under the Privacy Act 1988 (Cth). We collect personal information only for purposes directly related to providing the Service. You may access and correct your personal information by contacting us.
          </p>

          <h2>12.1 Automated decisions</h2>
          <p>
            The Service uses computer programs to make some choices for you. None of them decides anything about your legal rights, your access to credit, work or housing, or a government benefit. The ones that matter are:
          </p>
          <ul>
            <li><strong className="text-(--txt)">Autopilot:</strong> If you switch Autopilot on for a brand, the Service writes posts on the schedule you choose, using AI and the brand information you gave us. By default it saves them as drafts for you to review. If you choose the automatic mode, it schedules them straight to Buffer without you reading each one first. You can switch Autopilot off at any time.</li>
            <li><strong className="text-(--txt)">Quality check on drafts:</strong> The Service scores its own drafts and may hold back or replace a draft it rates as weak.</li>
          </ul>
          <p>
            If you want a person to look at anything the Service did for you, or to correct it, contact privacy@goviraleza.com.
          </p>

          <h2>13. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated date. Your continued use of the Service after changes constitutes acceptance of the updated policy. We encourage you to review this policy periodically.
          </p>

          <h2>14. Data Breach Notification</h2>
          <p>
            In the event of a data breach that may affect your personal information, we will assess it promptly. If it is likely to cause serious harm, we will tell the people affected as soon as we reasonably can, by email to the address on your account, and we will tell the Office of the Australian Information Commissioner and any other regulator where the law requires it. Our notice will say what happened, what information was involved and what you can do.
          </p>

          <h2>15. Contact</h2>
          <p>
            For privacy-related inquiries, contact us at: <strong className="text-(--txt)">privacy@goviraleza.com</strong>
          </p>
          <p>
            For general inquiries: <strong className="text-(--txt)">support@goviraleza.com</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
