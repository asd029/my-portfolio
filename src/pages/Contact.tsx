import React from "react";
import { Mail, Phone } from "lucide-react";

const Contact: React.FC = () => {
  return (
    <section id="contact" className="flex flex-col items-center text-center">
      <h2 className="text-3xl font-bold text-center mb-12">Contact</h2>

      <div className="max-w-md mx-auto bg-white shadow-lg rounded-xl p-8 text-center space-y-6">
        <p className="text-gray-600">
          ご連絡は以下の連絡先までお願いいたします。
        </p>

        <div className="flex flex-col items-center gap-4 text-lg text-gray-800">
          <div className="flex items-center gap-3">
            <Phone size={24} className="text-indigo-500" />
            <span>080-3265-7379</span>
          </div>

          <div className="flex items-center gap-3">
            <Mail size={24} className="text-indigo-500" />
            <a
              href="mailto:koya.flumpool@example.com"
              className="text-indigo-600 hover:underline"
            >
              koya.flumpool@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
