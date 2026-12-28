
export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 text-gray-900 dark:text-gray-100">
      <h1 className="mb-2 text-3xl font-bold">Privacy Policy</h1>
      <p className="mb-8 text-sm text-gray-500">
        Last updated: 24 December 2026
      </p>

      <div className="space-y-7 text-sm leading-7">
        <section>
          <p>
            RepBuild is a workout and progress tracker. This policy explains
            what information the app stores, how it is used, and the choices
            you have.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold">What RepBuild stores on your device</h2>
          <ul className="list-disc space-y-1 pl-6">
            <li>Your training profile: goal, experience level, training location and available equipment.</li>
            <li>Your workout plans and logged sets — exercises, weights, reps and times.</li>
            <li>Progress history, body-weight measurements and daily check-ins.</li>
            <li>Nutrition entries and foods you add to your log.</li>
            <li>App preferences such as theme, cue settings and reminder times.</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold">How your data is used</h2>
          <p>
            Your data is used only to run the app on your device: showing your
            plans and exercise guides, timing rest periods, playing spoken
            cues, and calculating your progress charts and streaks. RepBuild
            does not require an account, and your workout and health entries
            are stored locally on your device.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold">Sharing and third parties</h2>
          <p>
            We do not sell your personal data. The only information that
            leaves your device is the text you type into Food Lookup: when a
            food is not in the built-in list, your search text is sent to the
            USDA FoodData Central service to fetch its nutrition values. No
            workout, body or health entries are sent with it.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold">Notifications and device features</h2>
          <p>
            Reminders are local notifications scheduled on your device and
            only work when you turn them on. Spoken cues use the built-in
            speech of your device. RepBuild does not use your camera or
            microphone.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold">Your control</h2>
          <ul className="list-disc space-y-1 pl-6">
            <li>Settings → Start over clears all data stored on this device and restarts the app from onboarding.</li>
            <li>Because your data is stored locally, uninstalling the app or clearing its storage permanently removes your history.</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold">Changes to this policy</h2>
          <p>
            If this policy changes, the updated version will be shown here in
            the app.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold">Health disclaimer</h2>
          <p>
            RepBuild provides general fitness education, not medical advice.
            Exercise guides describe general technique — adjust the range of
            motion and weight to your ability, and consult a qualified
            professional before starting a new training programme.
          </p>
        </section>

        <section className="border-t border-gray-200 pt-5 dark:border-gray-700">
          <h2 className="mb-2 text-lg font-semibold">Contact</h2>
          <p>
            If you have questions about this policy, contact us at{" "}
            <a
              href="mailto:contactabhirahtech@gmail.com"
              className="font-medium text-blue-600 underline dark:text-blue-400"
            >
              contactabhirahtech@gmail.com
            </a>.
          </p>
        </section>
      </div>
    </main>
  );
}
