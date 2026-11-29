import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/privacy-policy",
  title: "Privacy Policy - dgputt",
  description:
    "How dgputt collects, uses and protects your data in the disc golf putting app.",
});

export default function PrivacyPolicy() {
  return (
    <article className="max-w-200 mx-auto p-4 text-left space-y-8">
      <h1>dgputt Privacy Policy</h1>
      <p>
        Last updated: <time dateTime="2023-12-06">06.12.2023</time>
      </p>
      <p>
        This Privacy Policy applies to the dgputt mobile application, provided
        by FFD700 AS ("we," "us," or "our"). It describes how we collect, use,
        and share information in connection with your use of the dgputt app (the
        "Service"). By using the Service, you agree to the collection and use of
        information in accordance with this policy.
      </p>

      <article>
        <h2>Information Collection and Use</h2>
        <p>
          For a better experience, while using our Service, we use Google
          Analytics to collect data regarding app usage and user interactions.
          This information helps us understand user behavior, improve our
          Service, and enhance user experience. The data collected by Google
          Analytics may include your device type, operating system, app usage
          statistics, performance data, and other anonymized metrics. We do not
          collect personally identifiable information through Google Analytics.
        </p>
      </article>

      <article>
        <h2>Log Data</h2>
        <p>
          In the event of an error in the app, we collect data and information
          (through third-party products) on your device called Log Data. This
          may include your device&apos;s Internet Protocol (IP) address, device
          name, operating system version, the configuration of the app when
          utilizing our Service, the time and date of your use of the Service,
          and other statistics. This information is used solely for diagnosing
          and resolving app issues.
        </p>
      </article>

      <article>
        <h2>Cookies</h2>
        <p>
          The Service uses third-party code and libraries that use "cookies" to
          collect information and improve their services. You have the option to
          accept or refuse these cookies. If you choose to refuse cookies, some
          portions of this Service may not function as intended.
        </p>
      </article>

      <article>
        <h2>Service Providers</h2>
        <p>
          We may employ third-party companies and individuals to facilitate our
          Service or perform Service-related services. These third parties have
          access to non-personal data solely for performing these tasks on our
          behalf and are obligated not to disclose or use the information for
          any other purpose.
        </p>
      </article>

      <article>
        <h2>Security</h2>
        <p>
          We are committed to protecting your information. We use commercially
          acceptable means of protecting non-personal data but remember that no
          method of electronic storage or transmission over the internet is 100%
          secure.
        </p>
      </article>

      <article>
        <h2>Links to Other Sites</h2>
        <p>
          Our Service may contain links to other sites. We have no control over
          and assume no responsibility for the content, privacy policies, or
          practices of any third-party sites or services.
        </p>
      </article>

      <article>
        <h2>Children&apos;s Privacy</h2>
        <p>
          Our Service does not address anyone under the age of 13. We do not
          knowingly collect personal information from children under 13. If we
          become aware that a child under 13 has provided us with personal
          information, we take steps to remove such information and terminate
          the child&apos;s account.
        </p>
      </article>

      <article>
        <h2>Changes to This Privacy Policy</h2>
        <p>
          We may update our Privacy Policy from time to time. We will notify you
          of any changes by posting the new Privacy Policy on this page. You are
          advised to review this Privacy Policy periodically for any changes.
        </p>
      </article>

      <hr />

      <article>
        <h2>Contact Us</h2>
        <p>
          If you have any questions or suggestions about our Privacy Policy,
          please contact us at{" "}
          <a
            href="mailto:contact@dgputt.app"
            className="underline underline-offset-4 hover:text-primary"
          >
            contact@dgputt.app
          </a>
          .
        </p>
      </article>

      <p>This Privacy Policy was created for FFD700 AS.</p>
    </article>
  );
}
