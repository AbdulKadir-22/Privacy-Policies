

function App() {
  // ---- EDIT THESE VALUES ----
  const companyName = "Ramazan Amaal Tracker";
  const websiteUrl = "www.abdulkadir.in";
  const contactEmail = "akadir22086@gmail.com";
  const lastUpdated = "February 13, 2026";

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      
      {/* HEADER */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-green-700">
            {companyName}
          </h1>
          <a
            href={`https://${websiteUrl}`}
            className="text-sm text-gray-500 hover:text-green-700"
          >
            Back to Home
          </a>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-3xl mx-auto px-6 py-12">
        
        {/* Title */}
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            Privacy Policy
          </h2>
          <p className="text-gray-500">Last Updated: {lastUpdated}</p>
        </div>

        <div className="space-y-10">

          {/* Introduction */}
          <section>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              1. Introduction
            </h3>
            <p className="leading-relaxed text-gray-600">
              Welcome to Ramazan Amaal Tracker. Your privacy is very important to us.
              This application is designed to help users track their daily Ramadan
              activities such as Salah, Roza, Tilawat, and Zikr in a private and
              respectful manner.
            </p>
            <p className="leading-relaxed text-gray-600 mt-4">
              Ramazan Amaal Tracker follows a privacy-first approach. Most of your
              data remains stored locally on your device and is not transmitted to
              our servers. This Privacy Policy explains what limited information we
              collect, how it is used, and how we protect your data.
            </p>
          </section>

          {/* Data We Collect */}
          <section>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              2. Data We Collect
            </h3>
            <p className="leading-relaxed text-gray-600 mb-4">
              We collect only minimal information required for the application to
              function properly:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li>
                <strong className="text-gray-800">Name (Optional):</strong>{" "}
                Provided during onboarding for personalization purposes only.
              </li>
              <li>
                <strong className="text-gray-800">
                  Device Notification Token:
                </strong>{" "}
                Used solely to send important announcements or reminders through
                push notifications.
              </li>
              <li>
                <strong className="text-gray-800">Technical Information:</strong>{" "}
                Basic device information required by Firebase Cloud Messaging
                to deliver notifications.
              </li>
            </ul>
            <p className="leading-relaxed text-gray-600 mt-4">
              We do NOT collect or store your prayer records, fasting records,
              tilawat progress, zikr counts, or any religious activity data on
              our servers.
            </p>
          </section>

          {/* How We Use Data */}
          <section>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              3. How We Use Your Data
            </h3>
            <p className="leading-relaxed text-gray-600">
              The limited data we collect is used only for the following purposes:
            </p>

            <div className="mt-4 bg-white p-6 rounded-lg border border-gray-200">
              <ul className="space-y-3 text-gray-600">
                <li>• To send important announcements or Islamic reminders through notifications.</li>
                <li>• To maintain basic application functionality.</li>
                <li>• To improve app stability and user experience.</li>
              </ul>
            </div>

            <p className="leading-relaxed text-gray-600 mt-4">
              Your personal worship data remains entirely on your device and is
              never accessed by us.
            </p>
          </section>

          {/* Data Storage */}
          <section>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              4. Data Storage & Security
            </h3>
            <p className="leading-relaxed text-gray-600">
              All tracking data including prayers, fasting, tilawat, zikr, and
              reports are stored locally on your device using secure local
              storage. This data is not transmitted to external servers.
            </p>
            <p className="leading-relaxed text-gray-600 mt-4">
              We take reasonable measures to protect any limited information
              handled by our systems and use trusted services such as Firebase
              Cloud Messaging only for delivering notifications.
            </p>
          </section>

          {/* Third Party */}
          <section>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              5. Third-Party Services
            </h3>
            <p className="leading-relaxed text-gray-600">
              Ramazan Amaal Tracker uses Firebase Cloud Messaging (Google)
              solely for sending push notifications. Firebase may collect
              limited technical information necessary for message delivery.
            </p>
          </section>

          {/* Privacy Rights */}
          <section>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              6. Your Privacy Rights
            </h3>
            <p className="leading-relaxed text-gray-600">
              Since most data is stored locally on your device, you can remove
              all stored information at any time by uninstalling the application
              or clearing app data from your device settings.
            </p>
          </section>

          {/* Contact */}
          <section>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              7. Contact Us
            </h3>
            <p className="leading-relaxed text-gray-600">
              If you have any questions about this Privacy Policy or our privacy
              practices, please contact us at:
            </p>
            <a
              href={`mailto:${contactEmail}`}
              className="inline-block mt-4 text-green-700 font-semibold hover:underline"
            >
              {contactEmail}
            </a>
          </section>

        </div>
      </main>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 py-8 mt-12">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p>
            &copy; {new Date().getFullYear()} {companyName}.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
