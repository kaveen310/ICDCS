import React from "react";

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto py-16 px-4 sm:px-6 space-y-6 bg-white/90">
      <h1 className="text-3xl font-bold text-icdcs-navy">Privacy Policy</h1>
      <p className="text-slate-600 leading-relaxed">
        ICDCS (Industries and Construction Development Cooperative Society) is committed to
        protecting the privacy and personal data of applicants, members, and visitors.
        Information submitted through the Online Membership Application and Contact forms is
        stored securely and used solely for official cooperative administration, membership
        review, and member communication.
      </p>
      <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
        <section>
          <h2 className="text-lg font-bold text-icdcs-navy mb-1">1. Data Collection</h2>
          <p>
            We collect personal, contact, address, and professional details voluntarily submitted
            through our official membership application or inquiry forms.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-icdcs-navy mb-1">2. Storage &amp; Security</h2>
          <p>
            Submitted records are protected through access controls, server-side validation, and
            role-based administrative permissions. We do not sell or share personal data with
            unauthorized third parties.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-icdcs-navy mb-1">3. Your Rights</h2>
          <p>
            Members and applicants may contact ICDCS administration to request updates or
            clarifications regarding their submitted records.
          </p>
        </section>
      </div>
    </div>
  );
}
