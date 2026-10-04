import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | SplitHuddle",
  description:
    "Read the SplitHuddle Privacy Policy to understand how we collect, use, and protect your information.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#f8fafc] text-slate-900">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-10 sm:px-8">
          <div className="mb-3 inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700">
            SplitHuddle
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Privacy Policy
          </h1>

          <p className="mt-4 text-sm text-slate-500">
            Last Updated: October 4, 2026
          </p>
        </div>
      </header>

      {/* Content */}
      <article className="mx-auto max-w-5xl px-6 py-12 sm:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="prose prose-slate max-w-none">
            <p className="lead text-lg leading-8 text-slate-600">
              Welcome to <strong>SplitHuddle</strong> ("SplitHuddle", "we",
              "us", or "our"). SplitHuddle helps users manage shared
              expenses, split bills, track payments, manage groups, and
              collect payments through shareable links.
            </p>

            <p>
              This Privacy Policy explains what information we collect, how
              we use it, how we protect it, and the choices available to you
              when you use SplitHuddle.
            </p>

            <p>
              By using SplitHuddle, you agree to the practices described in
              this Privacy Policy.
            </p>

            <Section title="1. Information We Collect">
              <p>
                We believe expense management should be simple and private.
                We only collect information that is reasonably necessary to
                provide and improve SplitHuddle.
              </p>

              <h3>1.1 Information You Provide</h3>

              <p>
                Depending on how you use SplitHuddle, you may provide:
              </p>

              <ul>
                <li>Name or display name</li>
                <li>Email address</li>
                <li>Phone number, if you choose to provide it</li>
                <li>Group names</li>
                <li>Member names</li>
                <li>Expense and bill information</li>
                <li>Expense amounts</li>
                <li>Split amounts and percentages</li>
                <li>Notes and descriptions</li>
                <li>Payment status</li>
                <li>UPI ID or UPI payment information you provide</li>
                <li>Budget and recurring-expense information</li>
                <li>Claims and settlement information</li>
                <li>Information provided when contacting support</li>
              </ul>

              <h3>1.2 Guest Users</h3>

              <p>
                SplitHuddle supports sharing payment and expense links with
                people who do not have a SplitHuddle account.
              </p>

              <p>Guests may be able to:</p>

              <ul>
                <li>Open a SplitHuddle link</li>
                <li>View their assigned expense or claim</li>
                <li>Pay using their preferred UPI application</li>
                <li>Mark an expense as paid</li>
                <li>Submit a note or dispute</li>
              </ul>

              <p>
                Guests do not necessarily need to create an account or
                install the SplitHuddle app.
              </p>
            </Section>

            <Section title="2. Information We Do Not Collect">
              <p>
                SplitHuddle is designed so that it does not need access to
                your bank account or UPI account.
              </p>

              <ul>
                <li>We do not store your UPI PIN.</li>
                <li>We do not ask for your bank account password.</li>
                <li>We do not ask for your UPI app password.</li>
                <li>We do not process or hold your money.</li>
                <li>
                  We do not act as a bank, payment gateway, or wallet.
                </li>
                <li>
                  We do not automatically access your bank account balance.
                </li>
                <li>
                  Guests do not need an account merely to pay through a
                  shared link.
                </li>
              </ul>
            </Section>

            <Section title="3. How We Use Information">
              <p>We may use information to:</p>

              <ul>
                <li>Create and manage expenses</li>
                <li>Calculate and display expense splits</li>
                <li>Create and manage groups</li>
                <li>Generate and operate Split Links</li>
                <li>Enable claim-based splitting</li>
                <li>Show payment and settlement status</li>
                <li>Allow users to confirm payments</li>
                <li>Allow users to report disputes or add notes</li>
                <li>Maintain saved members and split rules</li>
                <li>Provide budgets and recurring expense features</li>
                <li>Generate reports and insights</li>
                <li>Improve application functionality and user experience</li>
                <li>Detect abuse, fraud, spam, or misuse</li>
                <li>Respond to support requests</li>
                <li>Maintain security and reliability</li>
                <li>Comply with applicable legal obligations</li>
              </ul>
            </Section>

            <Section title="4. Split Links">
              <p>
                SplitHuddle allows users to create links that can be shared
                through WhatsApp, messaging applications, email, or other
                communication platforms.
              </p>

              <p>
                Anyone who has access to a shared SplitHuddle link may be
                able to view the information made available through that
                link.
              </p>

              <p>
                For this reason, do not include highly sensitive or
                confidential information in an expense, note, or shared
                link.
              </p>

              <p>
                You are responsible for sharing SplitHuddle links only with
                people you trust.
              </p>
            </Section>

            <Section title="5. Payments and UPI">
              <p>
                SplitHuddle does not hold, receive, or transfer your money.
              </p>

              <p>
                When a user chooses to pay a split using UPI, SplitHuddle
                may generate a UPI payment intent containing information
                necessary to initiate the payment, such as:
              </p>

              <ul>
                <li>UPI ID of the recipient</li>
                <li>Recipient name</li>
                <li>Amount</li>
                <li>Currency</li>
                <li>Payment description or transaction note</li>
              </ul>

              <p>
                The UPI payment is completed through the user's selected UPI
                application or payment service.
              </p>

              <p>
                SplitHuddle does not control the payment process after the
                user leaves SplitHuddle to complete the payment.
              </p>

              <p>
                Payment providers and UPI applications may collect and
                process information according to their own privacy policies
                and terms.
              </p>

              <div className="my-6 rounded-xl border border-amber-200 bg-amber-50 p-5 text-amber-900">
                <strong>Important:</strong> Marking an expense as "Paid"
                inside SplitHuddle does not independently verify that a bank
                or UPI transaction was successfully completed.
              </div>
            </Section>

            <Section title="6. Data Storage">
              <p>
                Depending on the feature and version of SplitHuddle you use,
                information may be stored:
              </p>

              <ul>
                <li>Locally on your device</li>
                <li>In SplitHuddle systems</li>
                <li>
                  In secure third-party infrastructure used to provide
                  SplitHuddle services
                </li>
              </ul>

              <p>
                We take reasonable measures to protect information against
                unauthorized access, alteration, disclosure, or destruction.
              </p>

              <p>
                However, no method of electronic storage or transmission over
                the internet is completely secure, and we cannot guarantee
                absolute security.
              </p>
            </Section>

            <Section title="7. Data Stored on Your Device">
              <p>
                Some SplitHuddle information may be stored locally on your
                device to provide features, improve performance, or allow the
                application to work without unnecessary data transmission.
              </p>

              <p>This may include:</p>

              <ul>
                <li>Saved members</li>
                <li>Groups</li>
                <li>Split rules</li>
                <li>Expense records</li>
                <li>Preferences</li>
                <li>Budget information</li>
                <li>Other application data</li>
              </ul>
            </Section>

            <Section title="8. Cookies and Similar Technologies">
              <p>
                The SplitHuddle website may use cookies, local storage,
                session storage, or similar technologies where necessary to:
              </p>

              <ul>
                <li>Maintain application functionality</li>
                <li>Remember preferences</li>
                <li>Maintain sessions</li>
                <li>Improve security</li>
                <li>Understand basic application usage</li>
                <li>Improve performance</li>
              </ul>
            </Section>

            <Section title="9. Analytics">
              <p>
                We may use analytics or similar technologies to understand
                how users interact with SplitHuddle, identify technical
                problems, measure performance, and improve the product.
              </p>

              <p>Depending on the services used, this may include:</p>

              <ul>
                <li>Device or browser information</li>
                <li>Approximate location derived from technical information</li>
                <li>Pages or features used</li>
                <li>Application events</li>
                <li>Performance information</li>
                <li>Crash or diagnostic information</li>
              </ul>
            </Section>

            <Section title="10. Advertising">
              <p>
                If SplitHuddle displays advertisements, advertising providers
                may process certain information according to their own
                privacy policies.
              </p>

              <p>
                This may include information such as device information,
                advertising identifiers, and general usage information,
                depending on the advertising technology being used.
              </p>
            </Section>

            <Section title="11. Third-Party Services">
              <p>
                SplitHuddle may use third-party services to provide
                functionality such as:
              </p>

              <ul>
                <li>Hosting</li>
                <li>Database infrastructure</li>
                <li>Authentication</li>
                <li>Analytics</li>
                <li>Error monitoring</li>
                <li>Advertising</li>
                <li>Payment or UPI-related functionality</li>
                <li>Email and customer support</li>
                <li>Security and fraud prevention</li>
              </ul>
            </Section>

            <Section title="12. WhatsApp and Other Messaging Applications">
              <p>
                SplitHuddle may allow you to share expense links through
                WhatsApp or other messaging applications.
              </p>

              <p>
                When you choose to share a link, the selected messaging
                service processes the message according to its own privacy
                policy.
              </p>
            </Section>

            <Section title="13. Information You Share With Other Users">
              <p>
                SplitHuddle is a collaborative expense-management
                application. Information you add to a group or shared expense
                may be visible to other people who have access to that group
                or shared link.
              </p>

              <p>This may include:</p>

              <ul>
                <li>Your name</li>
                <li>Your assigned share</li>
                <li>Expense details</li>
                <li>Payment status</li>
                <li>Notes</li>
                <li>Claim information</li>
                <li>Dispute information</li>
              </ul>
            </Section>

            <Section title="14. Data Retention">
              <p>
                We retain information only for as long as reasonably
                necessary to:
              </p>

              <ul>
                <li>Provide the requested services</li>
                <li>Maintain your account or shared expenses</li>
                <li>Maintain transaction and settlement records</li>
                <li>Resolve disputes</li>
                <li>Prevent abuse or fraud</li>
                <li>Comply with legal obligations</li>
                <li>Enforce our agreements</li>
                <li>Resolve security or technical issues</li>
              </ul>
            </Section>

            <Section title="15. Your Privacy Choices">
              <p>
                Depending on the features you use, you may be able to:
              </p>

              <ul>
                <li>Edit information you have provided</li>
                <li>Delete locally stored application data</li>
                <li>Remove or manage expenses and groups</li>
                <li>Request deletion of personal information</li>
                <li>Request access to personal information we hold</li>
                <li>Contact us regarding privacy questions</li>
                <li>
                  Withdraw certain permissions through your device or browser
                  settings
                </li>
              </ul>

              <p>
                Some information may need to be retained where required by
                law or reasonably necessary for security, fraud prevention,
                dispute resolution, or legitimate business purposes.
              </p>
            </Section>

            <Section title="16. Children's Privacy">
              <p>
                SplitHuddle is not intended for children under the age
                required by applicable law to independently use such
                services.
              </p>

              <p>
                We do not knowingly collect personal information from
                children in violation of applicable law.
              </p>
            </Section>

            <Section title="17. Security">
              <p>
                We use reasonable technical and organizational measures
                designed to protect information.
              </p>

              <ul>
                <li>Secure communications</li>
                <li>Access controls</li>
                <li>Authentication and authorization controls</li>
                <li>Secure infrastructure</li>
                <li>Monitoring and error detection</li>
                <li>Protection against unauthorized access</li>
              </ul>

              <p>
                However, no online service can guarantee complete security.
              </p>
            </Section>

            <Section title="18. International Data Processing">
              <p>
                SplitHuddle may use service providers or infrastructure
                located in countries other than your own.
              </p>

              <p>
                Where information is transferred internationally, we take
                reasonable steps to ensure that applicable privacy and
                data-protection requirements are addressed.
              </p>
            </Section>

            <Section title="19. Changes to This Privacy Policy">
              <p>
                We may update this Privacy Policy from time to time to
                reflect changes in SplitHuddle, applicable laws, technology,
                or our practices.
              </p>

              <p>
                When we make changes, we may update the "Last Updated" date
                at the top of this page.
              </p>
            </Section>

            <Section title="20. Contact Us">
              <p>
                If you have questions, concerns, requests, or complaints
                regarding this Privacy Policy or the way SplitHuddle handles
                information, please contact us:
              </p>

              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-5">
                <p className="mb-0">
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:help.splithuddle@gmail.com"
                    className="font-medium text-indigo-600 hover:text-indigo-700"
                  >
                    help.splithuddle@gmail.com
                  </a>
                </p>
              </div>
            </Section>

            <Section title="21. Summary">
              <p>
                SplitHuddle is designed around a simple principle:{" "}
                <strong>
                  manage shared money without unnecessary complexity.
                </strong>
              </p>

              <p>
                You can create a split, share it with friends, and let them
                pay through their own UPI application without requiring them
                to install SplitHuddle or create an account.
              </p>

              <p>
                SplitHuddle does not hold your money, does not collect your
                UPI PIN, and does not require access to your bank account
                credentials.
              </p>

              <p>
                Please use shared links responsibly and avoid including
                sensitive information that other participants should not see.
              </p>
            </Section>
          </div>
        </div>

        {/* Footer */}
        <footer className="py-8 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} SplitHuddle. All rights reserved.
        </footer>
      </article>
    </main>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12 first:mt-0">
      <h2 className="mb-5 border-b border-slate-200 pb-3 text-2xl font-bold tracking-tight text-slate-900">
        {title}
      </h2>

      <div className="space-y-4 leading-7 text-slate-600">
        {children}
      </div>
    </section>
  );
}