import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | MivPlay",
  description:
    "Privacy Policy for MivPlay, an offline music and video player with a built-in creator studio.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#08080A] text-white">
      <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 lg:py-20">
        <header className="mb-10 border-b border-white/10 pb-8">
          <p className="mb-3 text-sm font-medium text-white/50">MivPlay</p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-white/50">
            Last updated: October 3, 2026
          </p>
        </header>

        <article className="space-y-10 text-[15px] leading-7 text-white/75">
          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              1. Introduction
            </h2>
            <p>
              MivPlay is an offline music and video player with a built-in
              creator studio. We designed MivPlay with privacy in mind. The
              app is intended to let you play, organize, create, edit, and
              manage media stored on your device without requiring streaming
              or cloud storage for its core functionality.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              2. Information and Device Data
            </h2>
            <p>
              MivPlay primarily works with media and information available on
              your device. Depending on the features you use, the app may
              access:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Audio and video files in your local media library.</li>
              <li>Media metadata such as titles, albums, artists, and duration.</li>
              <li>Playlists and locally stored playback information.</li>
              <li>Files that you explicitly select for import, backup, restore, editing, or export.</li>
              <li>Your device camera and microphone when you choose recording features.</li>
            </ul>
            <p className="mt-3">
              Permissions are requested only when a feature requires them.
              You can control permissions through your device settings.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              3. Local Media and Offline Processing
            </h2>
            <p>
              MivPlay&apos;s core playback and creator features are designed to
              process your audio and video locally on your device. Your local
              media files are not uploaded to MivPlay servers for streaming,
              playback, or cloud storage.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              4. Creator Studio
            </h2>
            <p>
              If you use the Creator Studio, MivPlay may access your
              microphone, camera, and local storage as required to record,
              edit, trim, process, caption, export, or share content that you
              choose to create. Recordings and edited media are handled on
              your device unless you explicitly choose to share or export
              them using another service.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              5. App Data and Local Storage
            </h2>
            <p>
              MivPlay may store app-related information locally on your
              device, such as playlists, favorites, playback statistics,
              library information, settings, and other information needed to
              provide app features. This information is intended to remain on
              your device unless you explicitly export, back up, or share it.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              6. Advertising and Third-Party Services
            </h2>
            <p>
              MivPlay may use third-party services such as Google AdMob to
              display advertisements. Advertising providers may collect or
              process certain device, advertising, or usage information in
              accordance with their own privacy policies and applicable laws.
            </p>
            <p className="mt-3">
              During development and testing, MivPlay may use Google&apos;s
              official test advertisements. Test advertisements are used for
              development and testing purposes and are not intended to
              represent production advertising.
            </p>
            <p className="mt-3">
              MivPlay does not sell your local audio or video files to
              advertisers.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              7. How Information Is Used
            </h2>
            <p>
              Information available to MivPlay is used to provide and improve
              features such as local media playback, library organization,
              playlists, equalizer functionality, recording, editing,
              backups, exports, and app settings. We do not use your personal
              local media for unrelated purposes.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              8. Data Sharing
            </h2>
            <p>
              MivPlay does not upload or share your local audio and video
              library with MivPlay servers as part of its normal offline
              playback functionality. If you explicitly use a system share,
              export, backup, or another third-party feature, the selected
              content may be transferred to the service or destination you
              choose.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              9. Data Security
            </h2>
            <p>
              We aim to minimize the amount of information that needs to leave
              your device. Because MivPlay primarily processes media locally,
              the security of your device and operating system also plays an
              important role in protecting your files and app data.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              10. Children&apos;s Privacy
            </h2>
            <p>
              MivPlay is not intended to knowingly collect personal
              information from children. If you believe that a child has
              provided personal information through a service associated with
              MivPlay, please contact us so we can review the situation.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              11. Data Retention and Deletion
            </h2>
            <p>
              Local media and locally stored app data remain on your device
              until you delete them, clear the app&apos;s data, uninstall the
              app, or otherwise remove them using your device or MivPlay&apos;s
              available features. Data shared with third-party services is
              subject to those services&apos; own retention policies.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              12. Changes to This Privacy Policy
            </h2>
            <p>
              We may update this Privacy Policy when MivPlay&apos;s features,
              services, or applicable requirements change. Any updated version
              will be published on this page with a revised &quot;Last
              updated&quot; date.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              13. Contact Us
            </h2>
            <p>
              If you have questions, concerns, or requests regarding this
              Privacy Policy or MivPlay&apos;s privacy practices, contact us
              at:
            </p>
            <p className="mt-3">
              <a
                href="mailto:help.mivplay@gmail.com"
                className="font-medium text-white underline underline-offset-4"
              >
                help.mivplay@gmail.com
              </a>
            </p>
          </section>
        </article>

        <footer className="mt-14 border-t border-white/10 pt-6 text-sm text-white/40">
          © {new Date().getFullYear()} MivPlay. All rights reserved.
        </footer>
      </div>
    </main>
  );
}
