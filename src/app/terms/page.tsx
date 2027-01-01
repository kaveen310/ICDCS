import React from "react";

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto py-16 px-4 sm:px-6 space-y-6 bg-white/90">
      <h1 className="text-3xl font-bold text-icdcs-navy">Terms &amp; Conditions</h1>
      <p className="text-slate-600 leading-relaxed">
        Use of this official ICDCS digital platform and submission of online membership
        applications are subject to the official bylaws, rules, and administrative review
        procedures of the Industries and Construction Development Cooperative Society.
      </p>
      <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
        <section>
          <h2 className="text-lg font-bold text-icdcs-navy mb-1">1. Membership Review</h2>
          <p>
            Submitting an online membership application expresses interest in joining ICDCS and
            does not automatically guarantee membership approval. All applications are reviewed
            in accordance with society bylaws.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-icdcs-navy mb-1">2. Accuracy of Information</h2>
          <p>
            Applicants are responsible for ensuring all submitted personal, professional, and
            supporting information is truthful and accurate.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-icdcs-navy mb-1">3. Cooperative Finance Notice</h2>
          <p>
            Any savings, deposit, or credit estimators shown on the website are illustrative
            planning tools only and do not constitute binding financial offers.
          </p>
        </section>
      </div>
    </div>
  );
}
