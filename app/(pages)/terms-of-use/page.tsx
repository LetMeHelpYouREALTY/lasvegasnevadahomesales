import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Use | Las Vegas Nevada Home Sales',
  description: 'The terms for using the Las Vegas Nevada Home Sales website.',
  alternates: {
    canonical: 'https://lasvegasnevadahomesales.com/terms-of-use',
  },
};

const EFFECTIVE_DATE = 'December 16, 2026';

export default function TermsOfUsePage() {
  return (
    <main className="bg-white">
      <section className="mx-auto max-w-3xl px-4 py-16 text-gray-800">
        <h1 className="mb-2 text-4xl font-bold text-gray-900">Terms of Use</h1>
        <p className="mb-10 text-sm text-gray-500">Effective {EFFECTIVE_DATE}</p>

        <div className="space-y-8 leading-relaxed">
          <section>
            <h2 className="mb-3 text-2xl font-semibold text-gray-900">About this site</h2>
            <p>
              This website is run by Dr. Jan Duffy, a licensed real estate agent with Berkshire
              Hathaway HomeServices Nevada Properties (Nevada license S.0197614.LLC), 8850 W. Sunset
              Rd, Suite 200, Las Vegas, NV 89148. By using the site, you agree to these terms.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-gray-900">Information on this site</h2>
            <p>
              Listings, prices, market numbers and home value estimates come from outside sources
              and can change at any time. We try to keep them current, but we cannot promise they
              are complete or correct. Please check any detail that matters to you before you rely
              on it. A home value estimate on this site is not an appraisal.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-gray-900">Not legal, tax or loan advice</h2>
            <p>
              Articles and guides here are general information. For legal, tax, loan or inspection
              questions, please talk with a qualified professional.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-gray-900">No agreement until signed</h2>
            <p>
              Sending a form or a message does not create an agency relationship or any contract.
              Those start only with a signed written agreement.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-gray-900">Links to other sites</h2>
            <p>
              Some pages link to or show tools from other companies, such as home search and maps.
              We do not control those sites and are not responsible for them.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-gray-900">Using our content</h2>
            <p>
              The words, photos and design on this site belong to us or to the people who licensed
              them to us. You may view and share pages for personal use. Please do not copy them
              for business use without asking.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-gray-900">Your privacy</h2>
            <p>
              Our{' '}
              <Link href="/privacy-policy" className="text-blue-700 underline">
                Privacy Policy
              </Link>{' '}
              explains what we collect and how we use it.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-semibold text-gray-900">Changes and questions</h2>
            <p>
              We may update these terms and will post the new version here with a new effective
              date. Questions? Call or text (702) 500-1981 or email{' '}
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
