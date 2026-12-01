"use client";
import Link from "next/link";

export default function PrivacyPolicy() {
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

        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Privacy Policy
        </h1>

        <div className="space-y-8 text-gray-700 leading-relaxed">
          {/* Introduction */}
          <section>
            <p className="mb-4">
              Welcome to <strong className="text-red-600">FitnessZone Gym</strong>! 
              We are committed to protecting your privacy and the security of your 
              personal and health information. This Privacy Policy explains how we 
              collect, use, and safeguard your information when you use our gym 
              facilities, website, and services.
            </p>
            <p>
              By becoming a member of FitnessZone, visiting our facilities, or using 
              our website and mobile app, you consent to the data practices described 
              in this policy. Please read this Privacy Policy carefully to understand 
              our practices regarding your personal data.
            </p>
          </section>

          {/* Information Collection */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              1. Information We Collect
            </h2>
            <p className="mb-4">
              We collect various types of information to provide and improve our 
              services, including:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li><strong>Personal Information:</strong> Name, email address, phone number, 
              date of birth, gender, emergency contact details, and payment information.</li>
              <li><strong>Health Information:</strong> Medical history, fitness goals, 
              workout preferences, and health assessments (with your explicit consent).</li>
              <li><strong>Membership Information:</strong> Membership type, joining date, 
              attendance records, and class booking history.</li>
              <li><strong>Usage Data:</strong> Website/app usage statistics, equipment usage 
              patterns, and class participation records.</li>
              <li><strong>Security Data:</strong> CCTV footage (for security purposes) and 
              access control logs.</li>
            </ul>
          </section>

          {/* How We Use Your Information */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              2. How We Use Your Information
            </h2>
            <p className="mb-4">
              We use your information for the following purposes:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>To process your membership application and manage your account</li>
              <li>To provide personalized fitness programs and training recommendations</li>
              <li>To ensure your safety during workouts and emergency situations</li>
              <li>To process payments and manage billing</li>
              <li>To communicate important updates, class schedules, and promotions</li>
              <li>To improve our facilities, equipment, and services</li>
              <li>To comply with legal obligations and insurance requirements</li>
              <li>To monitor equipment usage and facility safety</li>
            </ul>
          </section>

          {/* Health Information */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              3. Health and Medical Information
            </h2>
            <p className="mb-4">
              Any health or medical information you provide is used exclusively for:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Creating safe and effective workout programs</li>
              <li>Preventing exercise-related injuries</li>
              <li>Emergency medical treatment if required</li>
              <li>Monitoring your progress toward fitness goals</li>
            </ul>
            <p>
              We treat all health information as confidential and only share it with 
              our certified trainers and medical staff (with your consent) for your 
              safety and wellbeing.
            </p>
          </section>

          {/* Information Sharing */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              4. Information Sharing and Disclosure
            </h2>
            <p className="mb-4">
              We do not sell, trade, or rent your personal information to third parties 
              for marketing purposes. We may share your information with:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li><strong>Certified Trainers:</strong> To provide personalized training</li>
              <li><strong>Emergency Services:</strong> In case of medical emergencies</li>
              <li><strong>Payment Processors:</strong> For membership fee processing</li>
              <li><strong>Legal Authorities:</strong> When required by law or to protect rights</li>
              <li><strong>Insurance Companies:</strong> For liability coverage purposes</li>
            </ul>
          </section>

          {/* Security Measures */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              5. Security Measures
            </h2>
            <p className="mb-4">
              We implement robust security measures to protect your information:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Encrypted storage of sensitive data</li>
              <li>Secure payment processing systems</li>
              <li>Restricted access to personal information</li>
              <li>Regular security audits and updates</li>
              <li>Staff training on data protection protocols</li>
              <li>Secure disposal of paper records</li>
            </ul>
          </section>

          {/* Your Rights */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              6. Your Rights and Choices
            </h2>
            <p className="mb-4">
              You have the right to:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Access your personal information</li>
              <li>Correct inaccurate or incomplete data</li>
              <li>Request deletion of your information (subject to legal requirements)</li>
              <li>Opt-out of marketing communications</li>
              <li>Withdraw consent for health data processing</li>
              <li>Request a copy of your workout history</li>
            </ul>
            <p>
              To exercise any of these rights, please contact us at{" "}
              <a
                href="mailto:privacy@fitme.com"
                className="text-red-600 hover:underline font-medium"
              >
                privacy@FitnessZone.com
              </a>
            </p>
          </section>

          {/* Cookies and Tracking */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              7. Cookies and Website Tracking
            </h2>
            <p className="mb-4">
              Our website uses cookies to:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Remember your login preferences</li>
              <li>Track class bookings and payments</li>
              <li>Analyze website traffic and usage patterns</li>
              <li>Personalize your experience</li>
            </ul>
            <p>
              You can control cookie settings through your browser. However, disabling 
              cookies may affect certain features like online class booking and 
              membership portal access.
            </p>
          </section>

          {/* CCTV Policy */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              8. CCTV Surveillance
            </h2>
            <p className="mb-4">
              For security and safety purposes, we use CCTV cameras in:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Entrances and exits</li>
              <li>Common areas (excluding locker rooms and bathrooms)</li>
              <li>Parking areas</li>
              <li>Equipment floors</li>
            </ul>
            <p>
              CCTV footage is stored securely for 30 days and is only accessed 
              for security investigations or incident review.
            </p>
          </section>

          {/* Children's Privacy */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              9. Children's Privacy
            </h2>
            <p className="mb-4">
              Our services are not directed to individuals under 16. For minor 
              members (16-18), we require parental consent and only collect 
              information necessary for safe participation.
            </p>
          </section>

          {/* Policy Updates */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              10. Policy Updates
            </h2>
            <p className="mb-4">
              We may update this Privacy Policy periodically. Significant changes 
              will be communicated through:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li>Email notifications to members</li>
              <li>Notices in the gym facility</li>
              <li>Updates on our website and mobile app</li>
            </ul>
            <p>
              Continued use of our services after changes constitutes acceptance 
              of the updated policy.
            </p>
          </section>

          {/* Contact Information */}
          <section className="mt-12 pt-8 border-t border-gray-200 bg-gray-50 p-6 rounded-lg">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Contact Us
            </h2>
            <p className="mb-4">
              If you have questions about this Privacy Policy or your personal 
              information, please contact our Data Protection Officer:
            </p>
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <p className="mb-2">
                <strong className="text-red-600">FitnessZone Gym</strong>
              </p>
              <p className="mb-2">123 Fitness Street, Gulberg</p>
              <p className="mb-2">Lahore, Pakistan</p>
              <p className="mb-2">
                <strong>Email:</strong>{" "}
                <a
                  href="mailto:privacy@fitme.com"
                  className="text-red-600 hover:underline"
                >
                  privacy@FitnessZone.com
                </a>
              </p>
              <p className="mb-2">
                <strong>Phone:</strong> (042) 123-4567
              </p>
              <p>
                <strong>Hours:</strong> Monday-Friday, 9:00 AM - 6:00 PM
              </p>
            </div>
            <p className="mt-4 text-sm text-gray-600">
              Last Updated: December 9, 2024
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}