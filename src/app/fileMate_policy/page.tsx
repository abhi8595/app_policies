
export default function PrivacyPolicyPage() {
  const effectiveDate = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <main className="min-h-screen bg-[#FAF9F6] px-5 py-12 text-gray-800 sm:px-8">
      <article className="mx-auto max-w-3xl">
        <header className="mb-10 border-b border-gray-200 pb-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-violet-700">
            FileMate
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-gray-500">
            Effective date: {effectiveDate}
          </p>
        </header>

        <div className="space-y-8 text-[15px] leading-7 text-gray-600">
          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              1. Overview
            </h2>
            <p>
              FileMate is a local-first document reader and PDF creator. Your
              privacy is central to how the app is built: the documents you
              open, create, or edit are processed entirely on your device and
              are never uploaded to any server.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              2. Information We Collect
            </h2>
            <p>
              FileMate does not collect, transmit, or store any personal
              information on external servers. The app uses no analytics,
              advertising, or tracking SDKs, and it does not require an account
              or login.
            </p>
            <p className="mt-3">
              FileMate operates fully offline and makes no network requests to
              send your files or usage data anywhere.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              3. How Your Files Are Handled
            </h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                All reading, conversion, OCR, editing, merging, compressing,
                signing, and exporting happen on your device.
              </li>
              <li>
                Files you open are copied into FileMate's private app storage
                so they can be reopened later. They are never shared with us
                or any third party.
              </li>
              <li>
                OCR (text recognition) runs locally using bundled language
                data. No images or extracted text ever leave the device.
              </li>
              <li>
                Files leave your device only when you explicitly choose to
                share or export them through your device's own share sheet.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              4. Data Stored on Your Device
            </h2>
            <p>
              FileMate stores a small amount of data locally in your device's
              private storage:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                A list of your recent files (name, type, size, and dates) for
                quick reopening.
              </li>
              <li>Your appearance/theme preference.</li>
            </ul>
            <p className="mt-3">
              This data stays on your device and is removed if you clear the
              app's data or uninstall the app.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              5. Permissions
            </h2>
            <p>FileMate requests only the permissions needed for its features:</p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                <strong className="text-gray-800">Camera:</strong> To scan pages
                into a PDF.
              </li>
              <li>
                <strong className="text-gray-800">Storage / Photos:</strong> On
                older Android versions, to browse and import files you select.
                On modern Android, the app uses the system file picker and its
                own private storage.
              </li>
              <li>
                <strong className="text-gray-800">Network state:</strong> Only
                to detect connectivity; the app does not upload anything.
              </li>
            </ul>
            <p className="mt-3">
              You can decline optional permissions; some features, such as
              scanning, will then be limited.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              6. Children's Privacy
            </h2>
            <p>
              FileMate does not knowingly collect personal information from
              children. Because the app collects no data at all, none is
              transmitted.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              7. Third-Party Services
            </h2>
            <p>
              FileMate does not integrate any third-party analytics,
              advertising, or cloud services. No data is shared with external
              parties.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              8. Security
            </h2>
            <p>
              Your documents remain on your device and are never uploaded, so
              they are protected by your device's own security. We recommend
              using your device's screen lock.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              9. Changes to This Policy
            </h2>
            <p>
              We may update this policy as the app evolves. Changes will be
              reflected on this page with a new effective date.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              10. Contact
            </h2>
            <p>
              If you have questions about this privacy policy, contact us at:
            </p>
            <a
              href="mailto:contactabhirahtech@gmail.com"
              className="mt-2 inline-block font-medium text-violet-700 underline underline-offset-4 hover:text-violet-900"
            >
              contactabhirahtech@gmail.com
            </a>
          </section>
        </div>

        <footer className="mt-12 border-t border-gray-200 pt-6 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} FileMate. All rights reserved.
        </footer>
      </article>
    </main>
  );
}
