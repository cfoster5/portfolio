import { Metadata } from "next";
import { alternatesFor, siteName } from "@/lib/site";
import Link from "next/link";

const title = "Simply Water Privacy Policy";
const description =
  "What Simply Water collects, why, and how to have your data deleted.";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/simply-water/privacy"),
  openGraph: {
    type: "website",
    siteName,
    locale: "en_US",
    url: "/simply-water/privacy",
    title,
    description,
    images: ["/simply-water.png"],
  },
  icons: {
    icon: "/simply-water.png",
    apple: "/simply-water.png",
    shortcut: "/simply-water.png",
  },
};

export default function PrivacyPolicy() {
  return (
    <main className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
      <article className="prose prose-neutral mx-auto dark:prose-invert">
        <h1>Simply Water Privacy Policy</h1>
        <p>Last updated December 31, 2026</p>

        <p>
          This policy covers the Simply Water app for iPhone, iPad, and Android.
          Simply Water is made by Corey Foster, an independent developer. “We”
          in this policy means Corey Foster.
        </p>
        <ul>
          <li>You don’t need an account, and we don’t ask for your name.</li>
          <li>
            Your water history is stored on your device. We also receive usage
            data, which includes the amounts you log.
          </li>
          <li>
            Simply Water has no ads. We don’t sell your data or use it for
            advertising.
          </li>
        </ul>

        <h2>What stays on your device</h2>
        <p>
          Your water entries, daily goal, and settings are saved on your device.
          If you back up your device with Apple or Google, that backup can
          include them.
        </p>

        <h2>What we collect</h2>
        <p>
          The app sends the following data when you use it. There’s currently no
          setting to turn this off.
        </p>
        <ul>
          <li>
            <strong>Water amounts and goals.</strong> The amount you log each
            time, your daily goal, and your unit of measure.
          </li>
          <li>
            <strong>How you use the app.</strong> The screens you open and
            actions you take, such as changing your goal, sharing the app, or
            deleting entries.
          </li>
          <li>
            <strong>Purchases.</strong> Whether you bought or restored Simply
            Water Pro, and the product and price. Apple or Google handles the
            payment, so we never receive your card details.
          </li>
          <li>
            <strong>Device details.</strong> Your device model, operating
            system, language, time zone, and app version.
          </li>
          <li>
            <strong>Random IDs.</strong> Identifiers created for your copy of
            the app. They let us tell one copy from another and don’t contain
            your name or email address.
          </li>
          <li>
            <strong>IP address and approximate location.</strong> We receive
            your IP address and use it to estimate your location, such as your
            city. The app doesn’t ask for permission to use your device’s
            location, and it doesn’t use GPS.
          </li>
          <li>
            <strong>Messages you send us.</strong> If you email us, we receive
            your email address and whatever you write.
          </li>
        </ul>

        <h2>How we use it</h2>
        <ul>
          <li>To unlock Simply Water Pro and restore your purchase</li>
          <li>To see which features people use and decide what to improve</li>
          <li>To find and fix problems, and deliver app updates</li>
          <li>To decide when to ask whether you’d like to rate the app</li>
          <li>To reply when you contact us</li>
        </ul>

        <h2>Who processes it</h2>
        <p>These companies process data for us so the app can work:</p>
        <ul>
          <li>
            <strong>PostHog</strong> handles usage data.{" "}
            <a href="https://posthog.com/privacy">PostHog privacy policy</a>
          </li>
          <li>
            <strong>RevenueCat</strong> handles purchase status.{" "}
            <a href="https://www.revenuecat.com/privacy">
              RevenueCat privacy policy
            </a>
          </li>
          <li>
            <strong>Expo</strong> delivers app updates.{" "}
            <a href="https://expo.dev/privacy">Expo privacy policy</a>
          </li>
        </ul>
        <p>
          Apple and Google handle downloads and payments under their own privacy
          policies. We may also disclose data if the law requires it.
        </p>
        <p>
          Your data may be processed in the United States and other countries
          where these companies operate.
        </p>

        <h2>Security</h2>
        <p>
          Data the app sends is encrypted on its way to these companies. No
          method of storing or sending data is completely secure.
        </p>

        <h2>Keeping and deleting your data</h2>
        <p>
          You can delete water entries in the app at any time. Deleting the app
          removes its data from your device, but not from backups or from the
          usage data we’ve already received.
        </p>
        <p>
          We keep usage data for as long as we need it for the purposes above.
          To ask for a copy of the data we hold about you, or to have it
          deleted, email{" "}
          <a href="mailto:support@coreyfoster.dev?subject=Simply%20Water%20Privacy">
            support@coreyfoster.dev
          </a>
          . Because the app doesn’t have accounts, we may ask for details that
          help us find your data, such as your purchase receipt or when you
          installed the app.
        </p>

        <h2>Children</h2>
        <p>
          Simply Water isn’t directed at children under 13. If you believe a
          child under 13 has sent us personal information, email us and we’ll
          delete it.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          If this policy changes, we’ll post the new version here and update the
          date at the top.
        </p>

        <h2>Contact</h2>
        <p>
          Email questions to{" "}
          <a href="mailto:support@coreyfoster.dev?subject=Simply%20Water%20Privacy">
            support@coreyfoster.dev
          </a>
          .
        </p>
        <p>
          <Link href="/simply-water">Back to Simply Water</Link>
        </p>
      </article>
    </main>
  );
}
