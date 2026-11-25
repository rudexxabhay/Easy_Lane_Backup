import { useEffect } from 'react';
import { publicContact } from '../lib/publicContact.js';

export default function PrivacyPolicy() {
  useEffect(() => {
    let frameId;

    const scrollToHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;

      window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ block: 'start' });
      });
    };

    scrollToHash();
    window.addEventListener('hashchange', scrollToHash);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('hashchange', scrollToHash);
    };
  }, []);

  const sections = [
    {
      title: 'Information we collect',
      body: 'When you use Easy Lane forms or request information from us, we may collect the details you submit such as your name, email address, phone number, company name, subject and message. We also collect basic technical information needed to keep the website secure and functioning properly.',
    },
    {
      title: 'How we use information',
      body: 'We use submitted information to respond to your enquiry, manage business communication, support platform operations, improve the website experience and maintain records related to legitimate business activity.',
    },
    {
      title: 'Sharing and disclosure',
      body: 'We do not sell personal information. We may share information only when it is necessary to operate the business, comply with law, protect our systems, or work with service providers that help us deliver website and platform functionality.',
    },
    {
      title: 'Data retention',
      body: 'Information is retained only for as long as it is needed for operational, legal, security or business purposes. If retention is no longer required, we take steps to delete or anonymize the data according to our internal practices.',
    },
    {
      title: 'Security',
      body: 'We use reasonable technical and organizational measures to protect information from unauthorized access, loss, misuse or disclosure. No online system can be guaranteed to be completely secure, but we work to keep the site and its data handling controlled and protected.',
    },
    {
      title: 'Your choices',
      body: 'If you submit a form and want to ask about the information we hold, you can contact us using the details on our Contact Us page. Where applicable, we will respond in line with our business and legal obligations.',
    },
    {
      title: 'Contact',
      body: `For privacy-related questions, please reach out through the Contact Us page or email our team at ${publicContact.email}.`,
    },
  ];

  return (
    <main className="bg-[radial-gradient(circle_at_80%_12%,rgba(18,96,255,.08),transparent_18%),radial-gradient(circle_at_15%_8%,rgba(18,96,255,.04),transparent_20%),linear-gradient(180deg,#fff_0%,#fbfdff_100%)] pt-[clamp(5.75rem,7vw,7rem)] text-[#071837]">
      <section className="px-4 pb-8 pt-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[var(--content-wide-max)] items-center gap-2 text-[12px] text-[#64748B] sm:text-[13px]">
          <a href="/" className="transition-colors hover:text-[#1260ff]">Home</a>
          <span className="text-[#a8b7d3]">/</span>
          <span>Privacy Policy</span>
        </div>
      </section>

      <section className="px-4 pb-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-[var(--content-wide-max)] gap-10 lg:grid-cols-[.95fr_1.05fr] lg:items-start">
          <div className="max-w-[620px]">
            <p className="mb-4 inline-flex h-9 items-center rounded-full bg-[#eef6ff] px-4 text-[11px] font-bold tracking-[0.08em] text-[#1260ff]">
              PRIVACY POLICY
            </p>
            <h1 className="max-w-[620px] text-[clamp(2.125rem,1.65rem+1.6vw,4rem)] font-extrabold leading-[1.04] tracking-[-.065em] text-[#081837]">
              Clean, simple and transparent data handling.
            </h1>
            <p className="mt-5 max-w-[620px] text-[15px] leading-[1.85] text-[#5b677f] sm:text-[16px]">
              Easy Lane is committed to handling personal and business information responsibly. This policy explains what we collect, how we use it and how we keep it protected when you use the website or contact our team.
            </p>
          </div>

          <section className="rounded-[24px] border border-[#dbe6fb] bg-white p-5 shadow-[0_14px_36px_rgba(15,23,42,.05)] sm:p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#1260ff]">Policy summary</p>
            <p className="mt-4 text-[13px] leading-[1.8] text-[#5b677f]">
              We keep this policy intentionally straightforward. If you share information through our forms or email, we use it only for legitimate business communication and operational purposes, and we avoid unnecessary collection where possible.
            </p>
          </section>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-[var(--content-wide-max)] gap-5 lg:grid-cols-2">
          {sections.map((section) => (
            <section key={section.title} className="rounded-[24px] border border-[#dbe6fb] bg-white p-5 shadow-[0_14px_36px_rgba(15,23,42,.05)] sm:p-6">
              <h2 className="text-[18px] font-bold leading-[1.2] text-[#081837]">{section.title}</h2>
              <p className="mt-3 text-[13px] leading-[1.85] text-[#5b677f] sm:text-[14px]">{section.body}</p>
            </section>
          ))}
        </div>
      </section>

      <section id="driver-app" className="scroll-mt-28 px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[var(--content-wide-max)] rounded-[24px] border border-[#dbe6fb] bg-white p-5 shadow-[0_14px_36px_rgba(15,23,42,.05)] sm:p-8 lg:p-10">
          <div className="max-w-4xl">
            <h2 className="text-[24px] font-bold leading-tight text-[#081837] sm:text-[28px]">EasyLane Driver App</h2>
            <p className="mt-4 text-[14px] leading-[1.85] text-[#5b677f] sm:text-[15px]">
              This section explains what the EasyLane Driver App collects, why, and how a driver can ask for their data to be deleted. The app is used by drivers working with Easy Cargo Solutions Private Limited and its transport partners. Driver accounts are created by EasyLane or the driver&apos;s transport company; drivers cannot sign up inside the app.
            </p>

            <div className="mt-8">
              <h3 className="text-[18px] font-bold leading-[1.3] text-[#081837]">What We Collect and Why</h3>
              <ul className="mt-4 list-disc space-y-4 pl-5 text-[14px] leading-[1.8] text-[#5b677f] sm:text-[15px]">
                <li><strong className="text-[#081837]">Location (including in the background):</strong> From the time a driver accepts a trip until the trip is completed or cancelled, the app sends the phone&apos;s location to our servers, even when the app is closed or the screen is off. We use it to show the vehicle on the trip map, update the trip status when the driver reaches pickup or drop, and share the live location with the customer and operations team for that trip. Location tracking stops when the trip ends.</li>
                <li><strong className="text-[#081837]">Name and mobile number:</strong> To log in with a one-time PIN (OTP) and to identify the driver on trips.</li>
                <li><strong className="text-[#081837]">Photos:</strong> Proof-of-delivery (POD) photos and incident photos that the driver takes with the camera or picks from the gallery during a trip.</li>
                <li><strong className="text-[#081837]">Documents:</strong> Driving licence, Aadhaar and vehicle RC/fitness documents that the driver uploads to their profile, so we can verify the driver and vehicle.</li>
                <li><strong className="text-[#081837]">Trip remarks:</strong> Notes the driver types about a trip or an incident.</li>
                <li><strong className="text-[#081837]">Device information:</strong> A notification token, so we can send trip alerts to the driver&apos;s phone.</li>
              </ul>
            </div>

            <div className="mt-8">
              <h3 className="text-[18px] font-bold leading-[1.3] text-[#081837]">Who We Share It With</h3>
              <ul className="mt-4 list-disc space-y-3 pl-5 text-[14px] leading-[1.8] text-[#5b677f] sm:text-[15px]">
                <li>The driver&apos;s live location, trip status and POD are visible to EasyLane&apos;s operations team and to the customer of that trip.</li>
                <li>We use Google to run maps and push notifications in the app. Google processes this data only to provide these services to us.</li>
                <li>We do not use driver data for advertising.</li>
              </ul>
            </div>

            <div className="mt-8">
              <h3 className="text-[18px] font-bold leading-[1.3] text-[#081837]">How Long We Keep It</h3>
              <ul className="mt-4 list-disc space-y-3 pl-5 text-[14px] leading-[1.8] text-[#5b677f] sm:text-[15px]">
                <li>Trip records, location history and POD are kept for as long as needed for delivery records, billing, and legal or tax requirements.</li>
                <li>Profile details and documents are kept while the driver&apos;s account is active.</li>
              </ul>
            </div>

            <section id="driver-data-deletion" className="scroll-mt-28 mt-8">
              <h3 className="text-[18px] font-bold leading-[1.3] text-[#081837]">How to Delete Your Data</h3>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-[14px] leading-[1.8] text-[#5b677f] sm:text-[15px]">
                <li>Send an email to <a className="font-semibold text-[#1260ff] underline underline-offset-2 hover:text-[#084bcc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1260ff]" href="mailto:info@easylane.co.in?subject=Delete%20my%20Easylane%20Driver%20data">info@easylane.co.in</a> with the subject &quot;Delete my Easylane Driver data&quot;.</li>
                <li>Include your registered mobile number and your full name.</li>
                <li>We will confirm your identity and delete your account, profile details, uploaded documents and location history within 30 days, and reply to tell you when it&apos;s done.</li>
              </ol>
              <p className="mt-4 text-[14px] leading-[1.8] text-[#5b677f] sm:text-[15px]">
                Some trip records (for example, a completed delivery and its POD) may be kept for longer when we are required by law or for billing. We will tell you if any data is kept and why.
              </p>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
