
import {
  ShieldCheck,
  Smartphone,
  CloudOff,
  Bell,
  Camera,
  FolderOpen,
  Database,
  Share2,
  Megaphone,
  Lock,
  RefreshCw,
  Mail,
  ChevronRight,
} from "lucide-react";

const sections = [
  {
    id: "phone",
    icon: Smartphone,
    title: "What stays on your phone",
    content:
      "Your reminders, document details, notification history, and settings (including your name and appearance) are stored in a local database on this device. Documents you add, such as photos or files, are copied into the app's private storage on your phone.",
  },
  {
    id: "cloud",
    icon: CloudOff,
    title: "No account and no cloud sync",
    content:
      "DayToDo does not ask you to sign in, and it does not upload your data to a server. There is no cloud sync between devices.",
  },
  {
    id: "notifications",
    icon: Bell,
    title: "Notifications",
    content:
      "Reminder alerts are scheduled on your phone by the operating system. Depending on your settings, a reminder may ring, vibrate, or appear silently. Notification permission is optional, and you can change it at any time in your phone's settings.",
  },
  {
    id: "permissions",
    icon: Camera,
    title: "Permissions the app may ask for",
    content: "",
    items: [
      ["Notifications", "To show reminder alerts."],
      ["Camera", "Only when you choose to scan a document."],
      ["Files", "Only when you choose a file to add to your Vault."],
      ["Exact alarms (optional)", "For more precise reminder timing. You can decline it."],
    ],
  },
  {
    id: "backups",
    icon: Share2,
    title: "Backups and sharing",
    content:
      "You can create a backup file of your reminders and document details. The backup is saved only when you choose to export it, and it is shared only where you send it. Attached files are not included in backups.",
  },
  {
    id: "advertising",
    icon: Megaphone,
    title: "Advertising and third parties",
    content:
      "DayToDo does not include advertising, analytics, or tracking. We do not sell or share your personal data.",
  },
  {
    id: "control",
    icon: Database,
    title: "Your control",
    content:
      "You can clear reminders, documents, or all data from this phone at any time in Privacy and storage. Clearing data cannot be undone. Uninstalling the app removes its local data from your phone.",
  },
  {
    id: "security",
    icon: Lock,
    title: "Security",
    content:
      "The app does not add its own encryption beyond what your phone provides. Anyone who can open your unlocked phone can see your data, so avoid storing highly sensitive files on a shared device.",
  },
  {
    id: "changes",
    icon: RefreshCw,
    title: "Changes to this policy",
    content:
      'If this policy changes, the updated version will be shown in the app with a new "Last updated" date.',
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#F7FAF8] text-[#17201E]">
      {/* Header */}
      <header className="border-b border-[#E4F2ED] bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
          <a href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#176B62] text-white">
              <ShieldCheck size={23} />
            </div>
            <span className="text-xl font-bold tracking-tight">
              Day<span className="text-[#176B62]">ToDo</span>
            </span>
          </a>

          <span className="rounded-full bg-[#E4F2ED] px-3 py-1.5 text-xs font-semibold text-[#176B62]">
            Privacy & Security
          </span>
        </div>
      </header>

      {/* Hero */}
      <section className="px-5 pb-12 pt-16 text-center sm:pt-20">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E4F2ED] text-[#176B62]">
          <ShieldCheck size={34} strokeWidth={1.7} />
        </div>

        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.15em] text-[#176B62]">
          Your privacy matters
        </p>

        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Privacy and storage
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-gray-600">
          Your reminders and personal information belong to you.
          DayToDo is designed to keep your data on your phone,
          giving you control over what you store and share.
        </p>

        <p className="mt-5 text-sm text-gray-400">
          Last updated: 27 December 2026
        </p>
      </section>

      {/* Privacy Highlight */}
      <section className="mx-auto max-w-4xl px-5 pb-10">
        <div className="rounded-2xl border border-[#CDE5DC] bg-[#E4F2ED] p-6 sm:p-8">
          <div className="flex gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#176B62] text-white">
              <Smartphone size={23} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#176B62]">
                Your data stays on your device
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#355B53]">
                We do not run a server that collects your reminders,
                documents, or personal details. No account, no cloud
                sync, and no tracking.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Policy Sections */}
      <section className="mx-auto max-w-4xl px-5 pb-16">
        <div className="space-y-4">
          {sections.map((section, index) => {
            const Icon = section.icon;

            return (
              <article
                key={section.id}
                id={section.id}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E4F2ED] text-[#176B62]">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg font-bold tracking-tight">
                      {index + 1}. {section.title}
                    </h2>

                    {section.content && (
                      <p className="mt-3 text-sm leading-7 text-gray-600">
                        {section.content}
                      </p>
                    )}

                    {section.items && (
                      <ul className="mt-4 space-y-3">
                        {section.items.map(([name, description]) => (
                          <li
                            key={name}
                            className="flex items-start gap-3 text-sm leading-6 text-gray-600"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#176B62]" />
                            <span>
                              <strong className="text-[#17201E]">
                                {name}:
                              </strong>{" "}
                              {description}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Contact */}
      <section className="mx-auto max-w-4xl px-5 pb-16">
        <div className="rounded-2xl bg-[#176B62] px-6 py-9 text-center text-white sm:px-12">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
            <Mail size={23} />
          </div>

          <h2 className="text-2xl font-bold">
            Have a privacy question?
          </h2>

          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-white/75">
            If you have questions about how DayToDo handles your
            information, feel free to get in touch.
          </p>

          <a
            href="mailto:contactabhirahtech@gmail.com"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#176B62] transition hover:bg-[#E4F2ED]"
          >
            <Mail size={17} />
            Contact us
            <ChevronRight size={16} />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E4F2ED] bg-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-5 py-7 text-sm text-gray-500 sm:flex-row">
          <a href="/" className="font-bold text-[#176B62]">
            DayToDo
          </a>
          <p>Simple reminders. More peace of mind.</p>
          <p>© {new Date().getFullYear()} DayToDo</p>
        </div>
      </footer>
    </main>
  );
}
