import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | Las Vegas Nevada Home Sales',
  description:
    'How Las Vegas Nevada Home Sales collects, uses and protects the information you share on this website.',
  alternates: {
    canonical: 'https://lasvegasnevadahomesales.com/privacy-policy',
  },
};

const EFFECTIVE_DATE = 'December 16, 2026';

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-white">
      <section className="mx-auto max-w-3xl px-4 py-16 text-gray-800">
        <h1 className="mb-2 text-4xl font-bold text-gray-900">Privacy Policy</h1>
        <p className="mb-10 text-sm text-gray-500">Effective {EFFECTIVE_DATE}</p>

        <div className="space-y-8 leading-relaxed">
          <section>
            <h2 className="mb-3 text-2xl font-semibold text-gray-900">Who we are</h2>
            <p>
              This website is run by Dr. Jan Duffy, a licensed real estate agent with Berkshire
              Hathaway HomeServices Nevada Properties (Nevada license S.0197614.LLC), 8850 W. Sunset
              Rd, Suite 200, Las Vegas, NV 89148. When this policy says &quot;we&quot; or
              &quot;us&quot;, it means Dr. Jan Duffy and her team.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-gray-900">What we collect</h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>What you type into a form:</strong> your name, email, phone number, and
                anything you add, such as your price range, timeline or a message.
              </li>
              <li>
                <strong>Details sent with a form:</strong> the page you sent it from, your browser
                type and your IP address. We use these to know which page you came from and to
                block spam.
              </li>
              <li>
                <strong>How you use the site:</strong> pages you visit and links you click, gathered
                by the tools listed below.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-gray-900">How we use it</h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>To answer your question and help you buy, sell or value a home.</li>
              <li>
                To contact you by phone, text or email about the request you made. Some texts or
                calls may be sent with automated tools.
              </li>
              <li>To send market updates or listings if you asked for them.</li>
              <li>To keep the site working, find problems and improve it.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-gray-900">Who we share it with</h2>
            <p className="mb-3">We do not sell your personal information. We share it only with:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Follow Up Boss</strong>, the contact system where your form goes so we can
                reply and keep track of our conversation.
              </li>
              <li>
                <strong>Berkshire Hathaway HomeServices Nevada Properties</strong>, the brokerage
                that oversees our work, when it is needed for your transaction or its records.
              </li>
              <li>
                <strong>Website tools:</strong> Vercel (hosting and visit counts), Google Analytics
                and Google Tag Manager (visit counts), Google Maps (maps), RealScout (home search
                and home value tools), and the Follow Up Boss website tracker (which pages a
                visitor views). Each has its own privacy policy.
              </li>
              <li>Anyone the law requires us to share it with.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-gray-900">Texts and calls</h2>
            <p>
              We only call or text you about the request you sent us. You do not have to agree to
              calls or texts to buy or sell a home with us. To stop texts, reply STOP. To stop
              calls or emails, tell us by phone or email, or use the unsubscribe link in any email.
              Message and data rates may apply.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-gray-900">Cookies</h2>
            <p>
              The tools above use cookies and similar files to count visits and remember your
              choices. You can block or delete cookies in your browser settings. Parts of the site,
              like home search, may not work as well without them.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-gray-900">How long we keep it</h2>
            <p>
              We keep your details as long as we are helping you, and afterward as long as real
              estate record rules require. You can ask us to delete them sooner where the law
              allows.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-gray-900">Your choices</h2>
            <p>
              You can ask to see, correct or delete the information we have about you, or ask us
              to stop contacting you. Call or text (702) 500-1981 or email{' '}
              <a
                href="mailto:info@lasvegasnevadahomesales.com"
                className="text-blue-700 underline"
              >
                info@lasvegasnevadahomesales.com
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-gray-900">Children</h2>
            <p>We do not knowingly collect information from children under 13.</p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-gray-900">Changes</h2>
            <p>
              If we change this policy, we will post the new version here with a new effective
              date.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-gray-900">Equal Housing Opportunity</h2>
            <p>
              We follow the Fair Housing Act and Nevada fair housing law, and we serve everyone
              equally.
            </p>
          </section>
        </div>
      </section>
    </main>
  );
}
