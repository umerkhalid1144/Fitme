"use client";
import Link from "next/link";

export default function TermsConditions() {
  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto bg-white p-8 md:p-12">
        {/* Back to Home Button */}
        <Link
          href="/"
          className="inline-flex items-center text-red-600 hover:text-red-800 mb-6 transition-colors font-semibold"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back to Home
        </Link>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Terms and Conditions
          </h1>
          
        </div>

        {/* Content */}
        <div className="prose max-w-none space-y-8 text-gray-700">
          {/* AGREEMENT */}
          <section className="border-b pb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">AGREEMENT</h2>
            <p className="mb-4">
              This Membership Agreement contains the terms and conditions for 
              your membership at <strong className="text-red-600">FitnessZone Gym</strong>. 
              This Agreement governs your use of our facilities, equipment, classes, 
              and services.
            </p>
            <p>
              This Agreement ("Agreement") is between you (the "Member") and 
             FitnessZone Gym ("we," "us," or "our"). By signing up for membership, 
              using our facilities, or accessing our services, you agree to be 
              bound by these Terms and Conditions.
            </p>
          </section>

          {/* MEMBER DECLARATIONS */}
          <section className="border-b pb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              MEMBER DECLARATIONS
            </h2>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  1.1. Member Health Declaration
                </h3>
                <p className="mb-4">
                  The Member declares that they are in good physical condition 
                  and have consulted with a physician regarding their ability 
                  to participate in physical exercise. The Member understands 
                  that using gym facilities involves inherent risks and agrees 
                  to assume full responsibility for their health and safety.
                </p>
                <p>
                  The Member acknowledges that FitnessZone, its trainers, and 
                  staff are not medical professionals and cannot provide 
                  medical advice. Any fitness recommendations are suggestions 
                  based on general fitness principles.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  1.2. Definitions
                </h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>"Member"</strong> means any individual who has 
                    registered for and maintains an active membership with 
                    FitnessZone.
                  </li>
                  <li>
                    <strong>"Membership"</strong> means the contractual 
                    relationship between the Member and FitnessZone granting 
                    access to facilities and services.
                  </li>
                  <li>
                    <strong>"Facilities"</strong> includes all gym areas, 
                    equipment, locker rooms, showers, and common areas.
                  </li>
                  <li>
                    <strong>"Services"</strong> includes personal training, 
                    group classes, fitness assessments, and other offerings.
                  </li>
                  <li>
                    <strong>"Membership Fee"</strong> means the recurring 
                    charges for gym access and services.
                  </li>
                  <li>
                    <strong>"Term"</strong> means the duration of the 
                    membership contract.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* ELIGIBILITY */}
          <section className="border-b pb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              MEMBERSHIP ELIGIBILITY
            </h2>

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  2.1. Age Requirements
                </h3>
                <p className="mb-4">
                  Members must be at least <strong>16 years of age</strong> to 
                  join FitnessZone. Members aged 16-17 require parental or 
                  guardian consent and must have the consent form completed 
                  and signed by a parent or legal guardian.
                </p>
                <p>
                  Members under 16 may access specific youth programs and must 
                  be accompanied by a parent or guardian at all times.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  2.2. Health Requirements
                </h3>
                <p className="mb-4">
                  All Members must complete a health screening questionnaire 
                  before using gym facilities. Members with pre-existing 
                  medical conditions must provide medical clearance from a 
                  qualified healthcare provider.
                </p>
                <p>
                  Members are responsible for updating their health information 
                  if there are any changes to their medical condition.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  2.3. Photo Identification
                </h3>
                <p>
                  All Members must present valid government-issued photo 
                  identification during registration. This is required for 
                  security purposes and to verify membership.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  2.4. Membership Suspension
                </h3>
                <p>
                  FitMe Gym reserves the right to suspend or terminate 
                  membership if a Member:
                </p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li>Fails to comply with gym rules and regulations</li>
                  <li>Engages in unsafe or disruptive behavior</li>
                  <li>Provides false information during registration</li>
                  <li>Fails to pay membership fees</li>
                  <li>Uses facilities while under the influence of alcohol or drugs</li>
                </ul>
              </div>
            </div>
          </section>

          {/* MEMBERSHIP TERMS */}
          <section className="border-b pb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              MEMBERSHIP TERMS
            </h2>

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  3.1. Membership Commencement
                </h3>
                <p>
                  Membership begins on the date of signing this Agreement and 
                  payment of the initial fees. The Member gains immediate 
                  access to gym facilities upon completion of registration 
                  and orientation.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  3.2. Communications
                </h3>
                <p>
                  FitnessZone may contact Members regarding membership matters, 
                  promotions, schedule changes, or important announcements via 
                  email, SMS, phone, or in-app notifications. Members are 
                  responsible for keeping contact information current.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  3.3. Membership Cancellation
                </h3>
                <p className="mb-2">
                  Members may cancel their membership by providing written 
                  notice at least 30 days before the next billing cycle. 
                  Cancellation requests must be submitted in person or via 
                  registered email.
                </p>
                <p>
                  Prepaid memberships are non-refundable, except as required 
                  by law.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  3.4. Freeze Policy
                </h3>
                <p>
                  Members may freeze their membership for medical reasons or 
                  extended travel. Freeze requests require documentation and 
                  are subject to approval. Maximum freeze period is 3 months 
                  per calendar year.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  3.5. Termination by FitMe Gym
                </h3>
                <p className="mb-2">
                  FitMe Gym may terminate membership for:
                </p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Violation of gym rules or code of conduct</li>
                  <li>Non-payment of fees</li>
                  <li>Misuse of facilities or equipment</li>
                  <li>Harassment of staff or other members</li>
                  <li>Illegal activity on premises</li>
                </ul>
              </div>
            </div>
          </section>

          {/* USE OF FACILITIES */}
          <section className="border-b pb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              USE OF GYM FACILITIES
            </h2>

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  4.1. General Rules
                </h3>
                <p className="mb-2">
                  Members must:
                </p>
                <ul className="list-disc pl-6 space-y-1 mb-4">
                  <li>Scan membership card at entry</li>
                  <li>Wipe down equipment after use</li>
                  <li>Return weights and equipment to proper storage</li>
                  <li>Use towels on benches and equipment</li>
                  <li>Wear appropriate athletic attire and footwear</li>
                  <li>Follow staff instructions at all times</li>
                </ul>
                <p>
                  Members are responsible for their personal belongings. 
                  FitnessZone is not liable for lost or stolen items.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  4.2. Equipment Usage
                </h3>
                <p className="mb-2">
                  All Members must:
                </p>
                <ul className="list-disc pl-6 space-y-1 mb-4">
                  <li>Complete equipment orientation before use</li>
                  <li>Use equipment only for its intended purpose</li>
                  <li>Not drop or slam weights</li>
                  <li>Limit cardio equipment use to 30 minutes during peak hours</li>
                  <li>Report damaged equipment immediately to staff</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  4.3. Group Classes
                </h3>
                <p className="mb-2">
                  Group class rules:
                </p>
                <ul className="list-disc pl-6 space-y-1 mb-4">
                  <li>Reservations required for all classes</li>
                  <li>Cancel reservations at least 2 hours in advance</li>
                  <li>Arrive at least 5 minutes before class start time</li>
                  <li>No late entries after class begins</li>
                  <li>Bring your own mat for yoga and floor classes</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  4.4. Locker Room Rules
                </h3>
                <p className="mb-2">
                  Locker room etiquette:
                </p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>No cell phone use in locker rooms</li>
                  <li>Respect others' privacy</li>
                  <li>Clean up after yourself</li>
                  <li>Day lockers only - overnight storage not permitted</li>
                  <li>Report any issues to staff immediately</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  4.5. Safety and Emergency Procedures
                </h3>
                <p className="mb-2">
                  In case of emergency:
                </p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Follow staff instructions immediately</li>
                  <li>Know location of emergency exits</li>
                  <li>Report injuries to staff immediately</li>
                  <li>First aid kits available at reception</li>
                  <li>Emergency contact information must be current</li>
                </ul>
              </div>
            </div>
          </section>

          {/* CHECK-IN PROCEDURES */}
          <section className="border-b pb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              GYM ACCESS AND CHECK-IN
            </h2>

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  5.1. Check-In Requirements
                </h3>
                <p className="mb-2">
                  All Members must check in at reception upon each visit. 
                  Valid membership card or digital pass must be presented.
                </p>
                <p>
                  Members may not allow others to use their membership. 
                  Violation results in immediate termination.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  5.2. Guest Policy
                </h3>
                <p className="mb-2">
                  Members may bring guests subject to:
                </p>
                <ul className="list-disc pl-6 space-y-1 mb-4">
                  <li>Maximum 2 guests per visit</li>
                  <li>Guest fee applies per visit</li>
                  <li>Guest must complete waiver and orientation</li>
                  <li>Member responsible for guest's conduct</li>
                  <li>Guests must be accompanied by Member at all times</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  5.3. Facility Inspection
                </h3>
                <p>
                  Before using equipment, Members should inspect for damage 
                  or malfunction. Report any issues immediately to staff. 
                  Using damaged equipment may result in liability for injuries 
                  or additional damage.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  5.4. Personal Hygiene
                </h3>
                <p className="mb-2">
                  Members must maintain proper hygiene:
                </p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Use deodorant</li>
                  <li>Wear clean workout clothes</li>
                  <li>Use provided sanitizer stations</li>
                  <li>Shower before using pool or sauna</li>
                </ul>
              </div>
            </div>
          </section>

          {/* FEES AND PAYMENTS */}
          <section className="border-b pb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              FEES, PAYMENTS, AND CHARGES
            </h2>

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  6.1. Membership Fees
                </h3>
                <p className="mb-2">
                  Membership fees are charged monthly/annually as per the 
                  selected plan. Fees are automatically deducted on the 
                  billing date.
                </p>
                <p>
                  Fees are subject to change with 30 days written notice. 
                  Current fee schedule is available at reception.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  6.2. Payment Methods
                </h3>
                <p className="mb-2">
                  We accept:
                </p>
                <ul className="list-disc pl-6 space-y-1 mb-4">
                  <li>Credit/Debit Cards (Visa, MasterCard, UnionPay)</li>
                  <li>Bank Transfer</li>
                  <li>Cash (in-person only)</li>
                  <li>Mobile Payments (JazzCash, EasyPaisa)</li>
                </ul>
                <p>
                  Recurring payments require valid credit card or bank 
                  authorization.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  6.3. Late Payments
                </h3>
                <p className="mb-2">
                  Late payments incur a penalty fee of Rs. 500. Membership 
                  may be suspended for payments more than 30 days overdue.
                </p>
                <p>
                  Reinstatement after suspension requires payment of all 
                  outstanding fees plus reinstatement fee.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  6.4. Damage Charges
                </h3>
                <p className="mb-2">
                  Members are responsible for damages caused by:
                </p>
                <ul className="list-disc pl-6 space-y-1 mb-4">
                  <li>Improper equipment use</li>
                  <li>Negligence or recklessness</li>
                  <li>Failure to report existing damage</li>
                  <li>Vandalism or intentional damage</li>
                </ul>
                <p>
                  Damage charges include repair costs plus administrative fee.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  6.5. Additional Services
                </h3>
                <p className="mb-2">
                  Additional charges apply for:
                </p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Personal training sessions</li>
                  <li>Specialty classes</li>
                  <li>Locker rental</li>
                  <li>Towels and supplements</li>
                  <li>Guest passes</li>
                </ul>
              </div>
            </div>
          </section>

          {/* LIABILITY AND WAIVER */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              LIABILITY WAIVER AND RELEASE
            </h2>

            <div className="space-y-4">
              <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                <h3 className="text-lg font-semibold mb-2 text-red-700">
                  7.1. Assumption of Risk
                </h3>
                <p className="text-red-800">
                  Members acknowledge that physical exercise involves inherent 
                  risks including, but not limited to, bodily injury, heart 
                  attack, stroke, and in extreme cases, death. By using FitnessZone facilities, you voluntarily assume all risks associated 
                  with physical exercise.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  7.2. Waiver of Liability
                </h3>
                <p className="mb-4">
                  To the fullest extent permitted by law, Members release 
                 FitnessZone, its owners, employees, trainers, and agents from 
                  any and all liability for injuries, damages, or losses 
                  arising from use of gym facilities, equipment, or services, 
                  except where caused by gross negligence or willful misconduct.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  7.3. Indemnification
                </h3>
                <p>
                  Members agree to indemnify and hold harmless FitnessZone from 
                  any claims, damages, or expenses arising from their use of 
                  facilities or violation of this Agreement.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  7.4. Medical Emergency Authorization
                </h3>
                <p>
                  In case of medical emergency, Members authorize FitnessZone
                  staff to seek emergency medical treatment and consent to 
                  any necessary medical transportation. Members are responsible 
                  for all medical expenses incurred.
                </p>
              </div>
            </div>
          </section>

          {/* CONTACT INFORMATION */}
          <section className="mt-12 pt-8 border-t border-gray-200 bg-gray-50 p-6 rounded-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              CONTACT INFORMATION
            </h2>
            <div className="space-y-3">
              <p>
                <strong>FitnessZone Headquarters</strong>
              </p>
              <p>123 Fitness Street, Gulberg</p>
              <p>Lahore, Pakistan</p>
              <p>
                <strong>Phone:</strong> (042) 123-4567
              </p>
              <p>
                <strong>Email:</strong>{" "}
                <a
                  href="mailto:terms@fitme.com"
                  className="text-red-600 hover:underline"
                >
                  terms@FitnessZone.com
                </a>
              </p>
              <p>
                <strong>Hours:</strong> Monday-Sunday, 5:00 AM - 11:00 PM
              </p>
            </div>
            <p className="mt-6 text-gray-600">
              By signing up for membership at FitnessZone, you acknowledge that 
              you have read, understood, and agree to be bound by these Terms 
              and Conditions.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}