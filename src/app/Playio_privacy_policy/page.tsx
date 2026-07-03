export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-4xl font-bold text-gray-900">
          Privacy Policy
        </h1>

        <p className="mb-8 text-gray-600">
          <strong>App:</strong> Playio <br />
          <strong>Effective Date:</strong> July 3, 2026
        </p>

        <section className="mb-8">
          <h2 className="mb-3 text-2xl font-semibold">Introduction</h2>
          <p className="leading-7 text-gray-700">
            Thank you for using <strong>Playio</strong>. Your privacy is
            important to us. This Privacy Policy explains how Playio handles
            your information.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-2xl font-semibold">
            About Playio
          </h2>
          <p className="leading-7 text-gray-700">
            Playio is an offline media player that allows users to play audio
            and video files already stored on their device. The app does not
            download, upload, stream, or host any media content.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-2xl font-semibold">
            Information We Collect
          </h2>

          <p className="leading-7 text-gray-700">
            Playio <strong>does not collect, store, or transmit any personal
            information</strong> to us or any third party.
          </p>

          <p className="mt-4 leading-7 text-gray-700">
            The app only scans your device storage to display and play audio
            and video files that already exist on your device. This scanning
            happens locally on your device and no file information is uploaded
            to any server.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-2xl font-semibold">
            Storage Permission
          </h2>

          <p className="leading-7 text-gray-700">
            Playio requests access to your device's media files only so it can
            locate and play your existing music and videos. This permission is
            used solely for media playback functionality.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-2xl font-semibold">
            Offline Functionality
          </h2>

          <p className="leading-7 text-gray-700">
            Playio works completely offline. Your media files remain on your
            device at all times, and no information is sent to our servers.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-2xl font-semibold">
            Data Sharing
          </h2>

          <p className="leading-7 text-gray-700">
            We do not collect, sell, share, rent, or transfer your personal
            information because Playio does not maintain any online database
            or server for user data.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-2xl font-semibold">
            Children's Privacy
          </h2>

          <p className="leading-7 text-gray-700">
            Playio does not knowingly collect personal information from
            children under the age of 13.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-2xl font-semibold">
            Changes to This Privacy Policy
          </h2>

          <p className="leading-7 text-gray-700">
            We may update this Privacy Policy from time to time. Any changes
            will be posted on this page with an updated Effective Date.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-2xl font-semibold">
            Contact Us
          </h2>

          <p className="leading-7 text-gray-700">
            If you have any questions regarding this Privacy Policy, please
            contact us at:
          </p>

          <p className="mt-4 font-medium text-blue-600">
            contactabhirahtech@gmail.com
          </p>
        </section>
      </div>
    </main>
  );
}