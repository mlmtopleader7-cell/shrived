import React from "react";

const BUSINESS_DATA = {
  tirupati: {
    badge: "MSME Registered Enterprise",
    name: "Tirupati Enterprises",
    legalName: "TIRUPATI GARMENTS",
    tagline: "Quality Readymade Garments, Hosiery & Clothing Accessories",
    description:
      "Authorized retail trading store offering a wide range of readymade garments, hosiery goods, and everyday clothing accessories in Amravati, Maharashtra.",
    owner: "Manish Harish Parwani",
    udyamNo: "UDYAM-MH-03-0146186",
    incorporationDate: "01 July 2026",
    category: "Retail Trade — Readymade Garments & Hosiery (NIC 47711)",
    address: "Vilas Nagar, Amravati, Maharashtra - 444606",
    phone: "+91 7517535972",
    phoneRaw: "917517535972",
    email: "manishoarwani4521@gmail.com",
    accentBg: "bg-indigo-600 hover:bg-indigo-700",
    accentText: "text-indigo-600",
    accentSoft: "bg-indigo-50 text-indigo-700 border-indigo-200",
    highlights: [
      {
        title: "Readymade Garments",
        desc: "Curated collection of daily wear, casual, and festive clothing for all age groups.",
      },
      {
        title: "Hosiery Goods",
        desc: "Comfortable, durable hosiery essentials sourced from trusted manufacturers.",
      },
      {
        title: "Clothing Accessories",
        desc: "Complete range of accessories including ties, gloves, braces, and seasonal essentials.",
      },
    ],
  },
  almostbakedco: {
    badge: "Artisanal Bakery & Cafe",
    name: "Almost Baked Co.",
    legalName: "ALMOST BAKED CO.",
    tagline: "Freshly Baked Goodness, Crafted Daily",
    description:
      "Handcrafted cookies, brownies, cakes, and artisanal bakes made fresh in small batches with quality ingredients.",
    owner: "Almost Baked Co. Team",
    udyamNo: "Registered Business",
    incorporationDate: "2026",
    category: "Food & Bakery Services",
    address: "Maharashtra, India (Update Address Here)",
    phone: "+91 0000000000",
    phoneRaw: "910000000000",
    email: "contact@almostbakedco.shrived.online",
    accentBg: "bg-amber-600 hover:bg-amber-700",
    accentText: "text-amber-600",
    accentSoft: "bg-amber-50 text-amber-800 border-amber-200",
    highlights: [
      {
        title: "Fresh Small-Batch Bakes",
        desc: "Baked fresh daily with rich ingredients and zero shortcuts.",
      },
      {
        title: "Custom Orders & Hampers",
        desc: "Tailored dessert boxes for birthdays, celebrations, and corporate gifting.",
      },
      {
        title: "Quick Local Delivery",
        desc: "Order directly via WhatsApp or call for fast doorstep delivery.",
      },
    ],
  },
};

export default function BusinessLanding({ businessKey = "tirupati" }) {
  const data = BUSINESS_DATA[businessKey] || BUSINESS_DATA.tirupati;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              {data.name}
            </h1>
            <p className="text-xs text-slate-500">{data.legalName}</p>
          </div>
          <a
            href={`tel:${data.phoneRaw}`}
            className={`px-4 py-2 rounded-lg text-sm font-medium text-white transition ${data.accentBg}`}
          >
            Call Now
          </a>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1">
        <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16 text-center">
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border mb-4 ${data.accentSoft}`}
          >
            {data.badge}
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
            {data.tagline}
          </h2>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 mb-8">
            {data.description}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={`https://wa.me/${data.phoneRaw}`}
              target="_blank"
              rel="noreferrer"
              className={`px-6 py-3 rounded-xl text-sm font-semibold text-white shadow-sm transition ${data.accentBg}`}
            >
              WhatsApp Us
            </a>
            <a
              href={`mailto:${data.email}`}
              className="px-6 py-3 rounded-xl text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 transition"
            >
              Send Email
            </a>
          </div>
        </section>

        {/* Highlights */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.highlights.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"
              >
                <h3 className={`text-lg font-bold mb-2 ${data.accentText}`}>
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Official Business Details */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 mb-6">
              Official Business Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
              <div>
                <p className="text-slate-500">Enterprise Name</p>
                <p className="font-semibold text-slate-900">{data.legalName}</p>
              </div>
              <div>
                <p className="text-slate-500">Proprietor / Contact</p>
                <p className="font-semibold text-slate-900">{data.owner}</p>
              </div>
              <div>
                <p className="text-slate-500">Udyam Registration No.</p>
                <p className="font-semibold text-slate-900">{data.udyamNo}</p>
              </div>
              <div>
                <p className="text-slate-500">Business Activity</p>
                <p className="font-semibold text-slate-900">{data.category}</p>
              </div>
              <div>
                <p className="text-slate-500">Phone</p>
                <a
                  href={`tel:${data.phoneRaw}`}
                  className={`font-semibold hover:underline ${data.accentText}`}
                >
                  {data.phone}
                </a>
              </div>
              <div>
                <p className="text-slate-500">Email</p>
                <a
                  href={`mailto:${data.email}`}
                  className={`font-semibold hover:underline ${data.accentText}`}
                >
                  {data.email}
                </a>
              </div>
              <div className="sm:col-span-2">
                <p className="text-slate-500">Official Address</p>
                <p className="font-semibold text-slate-900">{data.address}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {data.legalName}. All rights reserved.
      </footer>
    </div>
  );
}