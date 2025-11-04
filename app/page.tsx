'use client';

import Image from "next/image";

export default function Home() {
  const requestDemo = () => {
    // Add your demo request logic here (e.g., open a modal, redirect to a form, etc.)
    alert('Demo request submitted! We will contact you soon.');
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Add your form submission logic here
    alert('Form submitted successfully!');
  };

  return (
    <>
      <header className="header">
        <div className="container">
          <Image
            src="/Landing page images/Chatbot.team Logo (1).webp"
            alt="Chatbot.team"
            className="logo-image"
            width={200}
            height={50}
          />
        </div>
      </header>

      <main>
        <div className="hero">
          <div className="hero-container">
            <div className="hero-content">
              <h1 className="hero-title">
                <span className="no-break">Automate WhatsApp</span> <br />
                <span className="highlight">Sales &amp; Support</span> in Minutes -<br />
                No Coding Needed
              </h1>
              <p className="hero-subtitle">
                Tailored AI chatbot with full support. No hidden charges.
              </p>
              <button className="cta-button" onClick={requestDemo}>
                Request a Demo
                <span className="button-arrow">→</span>
              </button>
              <p className="partnership-text">Partnership Backed up</p>
              <div className="partner-logos">
                <Image
                  src="/Landing page images/Icons/google-logo-victor-eps-source-file 2.webp"
                  alt="Google"
                  className="trusted-logo-2"
                  width={80}
                  height={30}
                />
                <Image
                  src="/Landing page images/Icons/Meta-Logo.webp"
                  alt="Meta"
                  className="trusted-logo-2"
                  width={80}
                  height={30}
                />
                <Image
                  src="/Landing page images/Icons/JIO.webp"
                  alt="JIO"
                  className="trusted-logo-2"
                  width={80}
                  height={30}
                />
                <Image
                  src="/Landing page images/Icons/Amazon_Web_Services-Logo.wine 1.webp"
                  alt="Amazon"
                  className="trusted-logo-2"
                  width={80}
                  height={30}
                />
              </div>
            </div>

            <div className="hero-demo">
              <Image
                src="/Landing page images/content images/Automate WhatsApp Sales & Support in Minutes - No Coding Needed (5).webp"
                alt="Chatbot.team"
                className="hero-demo-image"
                width={600}
                height={400}
              />
            </div>
          </div>
        </div>

        {/* Trusted Brands Section */}
        <section className="trusted-brands">
          <div className="container">
            <h2 className="trusted-title">Trusted by Leading Brand</h2>
            <div className="trusted-logos-container">
              <div className="trusted-logos">
                <Image src="/Landing page images/Trusted by logo/TriplePlay.webp" alt="TriplePlay" className="trusted-logo" width={100} height={50} />
                <Image src="/Landing page images/Trusted by logo/Khatabook.webp" alt="Khatabook" className="trusted-logo" width={100} height={50} />
                <Image src="/Landing page images/Trusted by logo/Iffco.webp" alt="IFFCO KISAN" className="trusted-logo" width={100} height={50} />
                <Image src="/Landing page images/Trusted by logo/SPECTRA.webp" alt="SPECTRA" className="trusted-logo" width={100} height={50} />
                <Image src="/Landing page images/Trusted by logo/Leverage edu.webp" alt="Leverage Edu" className="trusted-logo" width={100} height={50} />
                <Image src="/Landing page images/Trusted by logo/one.webp" alt="ONE" className="trusted-logo" width={100} height={50} />
                <Image src="/Landing page images/Trusted by logo/CEAT.webp" alt="CEAT" className="trusted-logo" width={100} height={50} />
                <Image src="/Landing page images/Trusted by logo/RUPA.webp" alt="RUPA" className="trusted-logo" width={100} height={50} />
                {/* Duplicate logos for seamless animation */}
                <Image src="/Landing page images/Trusted by logo/TriplePlay.webp" alt="TriplePlay" className="trusted-logo" width={100} height={50} />
                <Image src="/Landing page images/Trusted by logo/Khatabook.webp" alt="Khatabook" className="trusted-logo" width={100} height={50} />
                <Image src="/Landing page images/Trusted by logo/Iffco.webp" alt="IFFCO KISAN" className="trusted-logo" width={100} height={50} />
                <Image src="/Landing page images/Trusted by logo/SPECTRA.webp" alt="SPECTRA" className="trusted-logo" width={100} height={50} />
                <Image src="/Landing page images/Trusted by logo/Leverage edu.webp" alt="Leverage Edu" className="trusted-logo" width={100} height={50} />
                <Image src="/Landing page images/Trusted by logo/one.webp" alt="ONE" className="trusted-logo" width={100} height={50} />
                <Image src="/Landing page images/Trusted by logo/CEAT.webp" alt="CEAT" className="trusted-logo" width={100} height={50} />
                <Image src="/Landing page images/Trusted by logo/RUPA.webp" alt="RUPA" className="trusted-logo" width={100} height={50} />
              </div>
            </div>
          </div>
        </section>

        <section className="Automation-section">
          <div className="container automation-container">
            <h2 className="automation-main-title">All-In-One WhatsApp Automation -No Extra Charges, Ever</h2>
            <div className="automation-content">
              <div className="automation-left">
                <div className="chatbot-builder-content">
                  <h3 className="builder-title">Drag-and-drop<br />Chatbot Builder</h3>
                  <p className="builder-description">
                    A drag-and-drop chatbot builder lets you create chatbots easily by
                    connecting blocks like messages, questions, or actions — no coding
                    needed. Just drag, drop, and connect steps to build a smart conversation
                    flow in minutes.
                  </p>
                  <div style={{ textAlign: "left" }}>
                    <button className="builder-cta-button" onClick={requestDemo}>
                      Book a Demo
                      <span className="button-arrow">→</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="automation-right">
                <div className="chatbot-interface">
                  <Image
                    src="/Landing page images/content images/Drag-and-drop Chatbot  Builder (1).webp"
                    alt="Chatbot Builder Interface"
                    className="interface-image"
                    width={800}
                    height={600}
                  />
                </div>
              </div>
            </div>

            {/* WhatsApp API Feature */}
            <div className="whatsapp-api-feature">
              <div className="api-feature-image">
                <Image
                  src="/Landing page images/content images/WhatsApp API + Verified Blue Tick WhatsApp API (1).webp"
                  alt="WhatsApp API + Verified Blue Tick WhatsApp API"
                  className="api-image"
                  width={500}
                  height={400}
                />
              </div>
              <div className="api-feature-content">
                <h3 className="api-feature-title">
                  WhatsApp API + Verified Blue Tick WhatsApp API
                </h3>
                <p className="api-feature-description">
                  Lets businesses send automated messages, support chats, and notifications on WhatsApp at scale.<br />
                  The green tick means your account is officially verified by WhatsApp, building trust with customers.
                </p>

                <div style={{ textAlign: "left" }}>
                  <button className="builder-cta-button" onClick={requestDemo}>
                    Book a Demo
                    <span className="button-arrow">→</span>
                  </button>
                </div>
              </div>
            </div>

            {/* In Chat Payment */}
            <div className="whatsapp-api-feature">
              <div className="automation-left">
                <div className="chatbot-builder-content">
                  <h3 className="builder-title">In-chat Payments + CRM Integration</h3>
                  <p className="builder-description">
                    In chat payments let customers pay directly inside a chat (like WhatsApp or Messenger) without leaving
                    the conversation. CRM integration means all customer chats, payments, and details are saved and tracked
                    automatically in your system — helping you manage leads, orders, and support in one place.
                  </p>
                  <div style={{ textAlign: "left" }}>
                    <button className="builder-cta-button" onClick={requestDemo}>
                      Book a Demo
                      <span className="button-arrow">→</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="automation-right">
                <div className="chatbot-interface">
                  <Image
                    src="/Landing page images/content images/In-chat Payments + CRM Integration (1).webp"
                    alt="In-chat Payments CRM Integration"
                    className="interface-image"
                    width={800}
                    height={600}
                  />
                </div>
              </div>
            </div>

            {/* Live Analytics */}
            <div className="whatsapp-api-feature">
              <div className="api-feature-image">
                <Image
                  src="/Landing page images/content images/Live Analytics & Lead Tracking.webp"
                  alt="Live Analytics & Lead Tracking"
                  className="api-image"
                  width={500}
                  height={400}
                />
              </div>
              <div className="api-feature-content">
                <h3 className="api-feature-title">
                  Live Analytics &amp; Lead Tracking
                </h3>
                <p className="api-feature-description">
                  Live analytics shows you real-time data — like who&apos;s chatting, clicking, or converting — as it
                  happens.<br />
                  Lead tracking helps you follow every customer from their first message to final purchase, so you never
                  miss a sale.
                </p>
                <div style={{ textAlign: "left" }}>
                  <button className="builder-cta-button" onClick={requestDemo}>
                    Book a Demo
                    <span className="button-arrow">→</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section
          className="how-it-works-section"
          style={{ backgroundImage: "url('/Landing page images/BG Images/How its Work New Images/how ot work BG.webp')" }}
        >
          <div className="container">
            <h2 className="how-it-works-title">How It Works</h2>
            <div className="how-it-works-steps">
              {/* Step 1 - Book Demo */}
              <div className="step-item step-1">
                <div className="step-label" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '16px', color: '#888', fontWeight: 500 }}>
                  Step 1
                  <svg width="44" height="28" viewBox="0 0 44 28" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block' }}>
                    <path d="M2 6 Q22 0 36 18" stroke="#888" strokeWidth="1.5" fill="none" />
                    <path d="M36 18 L33.5 17.5 M36 18 L35.5 15.5" stroke="#888" strokeWidth="1.5" fill="none" />
                  </svg>
                </div>
                <Image
                  src="/Landing page images/BG Images/How its Work New Images/Book Demo.webp"
                  alt="Book Demo"
                  className="step-image"
                  width={200}
                  height={120}
                />
                <div className="step-content">
                  <h3 className="step-title">Book Demo</h3>
                  <p className="step-description">This means you schedule a free session to see how the chatbot works.</p>
                </div>
              </div>

              {/* Step 2 - We Build Bot */}
              <div className="step-item step-2" style={{ position: 'relative' }}>
                <Image
                  src="/Landing page images/BG Images/How its Work New Images/WE Build Bot.webp"
                  alt="We Build Bot"
                  className="step-image"
                  width={200}
                  height={120}
                />
                <div className="step-content">
                  <h3 className="step-title">We Build Bot</h3>
                  <p className="step-description">
                    After the demo, our team will build the custom chatbot for you — based on your needs (like product info, FAQs, lead collection, etc).
                  </p>
                </div>
                <div className="step-label step-2-label" style={{ position: 'absolute', bottom: '-30px', right: '20px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '16px', color: '#888', fontWeight: 500, paddingLeft: '30px' }}>
                  <svg width="44" height="28" viewBox="0 0 44 28" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block' }}>
                    <path d="M42 22 Q22 28 8 10" stroke="#888" strokeWidth="1.5" fill="none" />
                    <path d="M8 10 L10.5 10.5 M8 10 L8.5 13.5" stroke="#888" strokeWidth="1.5" fill="none" />
                  </svg>
                  Step 2
                </div>
              </div>

              {/* Step 3 - Go Live */}
              <div className="step-item step-3">
                <div className="step-label" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '16px', color: '#888', fontWeight: 500 }}>
                  <svg width="60" height="32" viewBox="0 0 60 32" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block' }}>
                    <path d="M56 8 Q36 0 16 24" stroke="#888" strokeWidth="1.2" fill="none" />
                    <path d="M16 24 L19 23 M16 24 L16.5 21" stroke="#888" strokeWidth="1.2" fill="none" />
                  </svg>
                  Step 3
                </div>
                <Image
                  src="/Landing page images/BG Images/How its Work New Images/Go Live.webp"
                  alt="Go Live"
                  className="step-image"
                  width={200}
                  height={120}
                />
                <div className="step-content">
                  <h3 className="step-title">Go Live</h3>
                  <p className="step-description">Once it&apos;s ready, we launch it on your platform (like WhatsApp, website, or Instagram) so your customers can start using it right away.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="free-demo-section"
          style={{ backgroundImage: "url('/Landing page images/BG Images/Start Your  Free Demo Today.webp')" }}
        >
          <div className="free-demo-container">
            <h3 className="free-demo-title">
              Start Your<br />
              Free <span className="demo-highlight">Demo</span> Today
            </h3>
            <p className="free-demo-subtitle">
              Unlock your brand&apos;s potential with our all-in-one customer engagement platform built for modern businesses.
            </p>
            <div>
              <button className="builder-cta-button" onClick={requestDemo}>
                Book a Demo
                <span className="button-arrow">→</span>
              </button>
            </div>
          </div>
        </section>

        <section className="seamless-communication-section">
          <div className="seamless-container">
            <div className="seamless-text-content">
              <h2>
                Unlock Seamless Communication<br />
                <span className="seamless-highlight">Across All Channels</span>
              </h2>
              <p>
                Industry-specific use cases designed to increase leads, transaction, repeat purchases and operational
                efficiency
              </p>
            </div>
            <div className="seamless-form-content">
              <p>
                Join thousands of businesses elevating Customer Engagement with Our All-in-One Messaging Solution.
              </p>
              <form className="seamless-form" onSubmit={handleFormSubmit}>
                <div className="seamless-form-row">
                  <input type="text" placeholder="Full Name" required />
                  <input type="text" placeholder="Company Name" required />
                  <input type="url" placeholder="Website URL" />
                </div>
                <div className="seamless-form-row">
                  <input type="email" placeholder="Email" required />
                  <input type="tel" placeholder="Phone/Mobile" required />
                  <div>
                    <button className="builder-cta-button" onClick={requestDemo}>
                      <span className="button-arrow">→</span>
                      Submit
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
