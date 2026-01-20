import Image from "next/image";

// Navigation Component
function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <a href="#" className="flex items-center gap-3">
            <Image
              src="/photos/CromptonPancoastLaw Logo.webp"
              alt="Crompton Pancoast Law"
              width={180}
              height={50}
              className="h-12 w-auto"
              priority
            />
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a
              href="#about"
              className="text-slate-700 hover:text-navy-800 font-medium"
            >
              About Us
            </a>
            <a
              href="#team"
              className="text-slate-700 hover:text-navy-800 font-medium"
            >
              Our Team
            </a>
            <a
              href="#practice-areas"
              className="text-slate-700 hover:text-navy-800 font-medium"
            >
              Practice Areas
            </a>
            <a
              href="#contact"
              className="bg-navy-800 text-white px-6 py-2.5 rounded-md hover:bg-navy-900 font-medium"
            >
              Free Consultation
            </a>
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden p-2 text-slate-700">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}

// Hero Section
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/photos/royalty-free/BannerImage.jpg"
          alt="Courtroom justice"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-r from-navy-900/90 via-navy-800/80 to-navy-900/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-3xl">
          <p className="text-gold-400 font-medium tracking-wide uppercase mb-4">
            Premier Trial Attorneys
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 font-serif leading-tight">
            Fighting for Justice,{" "}
            <span className="text-gold-400">One Case at a Time</span>
          </h1>
          <p className="text-xl text-slate-200 mb-8 leading-relaxed">
            Crompton Pancoast is a premier trial firm serving clients in
            metropolitan St. Louis, central Illinois, and Southern Illinois, as
            well as nationwide. When you need fierce advocates who truly care,
            we&apos;re here for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center bg-gold-500 text-navy-900 px-8 py-4 rounded-md font-semibold text-lg hover:bg-gold-400 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Get Your Free Consultation
              <svg
                className="ml-2 w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
            <a
              href="tel:314-916-5599"
              className="inline-flex items-center justify-center bg-white/10 backdrop-blur text-white border border-white/30 px-8 py-4 rounded-md font-semibold text-lg hover:bg-white/20"
            >
              <svg
                className="mr-2 w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              (314) 916-5599
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <svg
          className="w-6 h-6 text-white/70"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}

// About Section
function AboutSection() {
  return (
    <section id="about" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-gold-500 font-semibold tracking-wide uppercase mb-3">
              About Our Firm
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 mb-6 font-serif">
              Dedicated Advocates for Those Who Have Suffered Harm
            </h2>
            <p className="text-slate-600 text-lg mb-6 leading-relaxed">
              At Crompton Pancoast, we understand that facing a legal battle can
              be one of the most challenging times in your life. Our experienced
              trial attorneys have dedicated their careers to fighting for
              justice on behalf of individuals and families who have been
              wronged.
            </p>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              We take on the largest, most aggressive corporations and
              industries, and have obtained significant verdicts, settlements,
              and results on behalf of those who suffered harm. Our team
              combines legal excellence with genuine compassion for every client
              we serve.
            </p>
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="text-center p-4">
                <p className="text-4xl font-bold text-navy-800 font-serif">
                  20+
                </p>
                <p className="text-slate-600">Years Experience</p>
              </div>
              <div className="text-center p-4">
                <p className="text-4xl font-bold text-navy-800 font-serif">
                  40+
                </p>
                <p className="text-slate-600">Jury Trials</p>
              </div>
              <div className="text-center p-4">
                <p className="text-4xl font-bold text-navy-800 font-serif">
                  100%
                </p>
                <p className="text-slate-600">Client Focus</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <Image
              src="/photos/royalty-free/agreement.jpg"
              alt="Legal consultation"
              width={600}
              height={450}
              className="rounded-lg shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-navy-800 text-white p-6 rounded-lg shadow-xl max-w-xs">
              <p className="font-serif text-lg italic">
                &ldquo;We fight for those who can&apos;t fight alone.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Team Section
function TeamSection() {
  const team = [
    {
      name: "R. Seth Crompton, Sr.",
      role: "Partner",
      image: "/photos/people/R Seth Crompton.webp",
      email: "scrompton@cromptonpancoast.com",
      bio: "R. Seth Crompton, Sr. is a distinguished trial lawyer who specializes in complex civil and personal injury cases across the United States. He has led numerous large-scale litigations taking on the largest, most aggressive corporations and industries, and has obtained significant verdicts, settlements, and results on behalf of those who suffered harm.",
    },
    {
      name: "Zachary R. Pancoast",
      role: "Partner",
      image: "/photos/people/ZacharyPancoast.webp",
      email: "zpancoast@cromptonpancoast.com",
      bio: "Zachary R. Pancoast is a seasoned personal injury trial attorney dedicated to fighting for individuals hurt by the negligence of others. His experience includes cases involving surgical errors, emergency room errors, failures to diagnose, FTCA claims, podiatric malpractice, ophthalmological malpractice, and personal injury claims involving car, truck, and motorcycle accidents.",
    },
    {
      name: "Jennifer M. Crompton",
      role: "Chief Operating Officer",
      image: "/photos/people/JenniferCrompton.webp",
      email: "jcrompton@cromptonpancoast.com",
      bio: "Jennifer M. Crompton has over 20 years of legal experience in the public and private sector. She tried over 40 jury trials during her 11+ year tenure as a prosecutor, seeking justice on behalf of many women and children who were survivors of sexual crimes and domestic violence. Jennifer serves as the Chief Operating Officer for the firm.",
    },
  ];

  return (
    <section id="team" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-gold-500 font-semibold tracking-wide uppercase mb-3">
            Meet Your Legal Team
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 font-serif mb-4">
            Experienced Attorneys Who Care
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Our team brings decades of combined experience and a shared
            commitment to achieving justice for our clients.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member) => {
            // Custom image positioning for better centering
            const getImageClass = () => {
              if (member.name === "Zachary R. Pancoast") {
                return "object-cover object-center group-hover:scale-105 transition-transform duration-500";
              } else if (member.name === "R. Seth Crompton, Sr.") {
                return "object-cover object-center group-hover:scale-105 transition-transform duration-500";
              }
              return "object-cover object-top group-hover:scale-105 transition-transform duration-500";
            };

            return (
              <div
                key={member.name}
                className="group bg-slate-50 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className={getImageClass()}
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-navy-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-navy-900 font-serif mb-1">
                  {member.name}
                </h3>
                <p className="text-gold-500 font-semibold mb-3">{member.role}</p>
                <p className="text-slate-600 text-sm mb-4 line-clamp-4">
                  {member.bio}
                </p>
                <a
                  href={`mailto:${member.email}`}
                  className="inline-flex items-center justify-center bg-navy-800 text-white px-4 py-2.5 rounded-md hover:bg-navy-900 font-medium text-sm transition-colors shadow-sm hover:shadow-md"
                >
                  <svg
                    className="w-4 h-4 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  Contact Me
                </a>
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Practice Areas Section
function PracticeAreasSection() {
  const practiceAreas = [
    {
      title: "Catastrophic Personal Injury & Wrongful Death",
      description:
        "Including car and trucking accidents, industrial injuries and explosions, and rail (FELA) and barge (Jones Act) injuries.",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      ),
    },
    {
      title: "Medical Malpractice",
      description:
        "Representing people injured by physicians, hospitals, and other health care providers, including cases involving surgical errors, emergency room errors, failures to diagnose, FTCA claims, and nursing home abuse/neglect.",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
          />
        </svg>
      ),
    },
    {
      title: "Mass Torts & Product Liability",
      description:
        "Representing people injured by harmful pharmaceutical drugs, medical devices, agricultural chemicals, and food products.",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
      ),
    },
    {
      title: "Asbestos Exposure",
      description:
        "Representing people suffering from mesothelioma or lung cancer from asbestos exposure.",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      ),
    },
    {
      title: "Benzene Exposure",
      description:
        "Representing people suffering from acute myeloid leukemia (AML) and other cancers due to benzene exposure.",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
          />
        </svg>
      ),
    },
    {
      title: "Sexual Assault",
      description:
        "Representing victims of institutional and individual sexual abuse, including sex trafficking.",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
          />
        </svg>
      ),
    },
  ];

  return (
    <section id="practice-areas" className="py-24 bg-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-gold-400 font-semibold tracking-wide uppercase mb-3">
            How We Can Help
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-serif mb-4">
            Our Practice Areas
          </h2>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            We focus on complex cases where our clients need experienced
            advocates to level the playing field against powerful defendants.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {practiceAreas.map((area) => (
            <div
              key={area.title}
              className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 group"
            >
              <div className="text-gold-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                {area.icon}
              </div>
              <h3 className="text-xl font-bold text-white font-serif mb-3">
                {area.title}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// CTA Section
function CTASection() {
  return (
    <section className="relative py-24">
      <div className="absolute inset-0 z-0">
        <Image
          src="/photos/royalty-free/injurylaw.jpg"
          alt="Legal support"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-navy-900/85" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white font-serif mb-6">
          Ready to Get Answers from a Qualified Injury Lawyer?
        </h2>
        <p className="text-xl text-slate-200 mb-8 max-w-2xl mx-auto">
          Contact us today for a free consultation with an experienced injury
          lawyer who will provide the guidance you need and fight for the
          compensation you deserve.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center bg-gold-500 text-navy-900 px-8 py-4 rounded-md font-semibold text-lg hover:bg-gold-400 shadow-lg"
          >
            Schedule Free Consultation
          </a>
          <a
            href="tel:314-916-5599"
            className="inline-flex items-center justify-center bg-white text-navy-900 px-8 py-4 rounded-md font-semibold text-lg hover:bg-slate-100"
          >
            <svg
              className="mr-2 w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            Call (314) 916-5599
          </a>
        </div>
      </div>
    </section>
  );
}

// Contact Section
function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <p className="text-gold-500 font-semibold tracking-wide uppercase mb-3">
              Contact Us
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 font-serif mb-6">
              We&apos;re Here to Help
            </h2>
            <p className="text-slate-600 text-lg mb-8">
              Reach out today for a free, confidential consultation. We&apos;ll
              listen to your story, answer your questions, and help you
              understand your legal options.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 bg-navy-800 rounded-lg flex items-center justify-center text-gold-400">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-navy-900 mb-1">
                    Office Location
                  </h3>
                  <p className="text-slate-600">
                    13 W. Moody Ave.
                    <br />
                    Webster Groves, MO 63119
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 bg-navy-800 rounded-lg flex items-center justify-center text-gold-400">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-navy-900 mb-1">Phone</h3>
                  <p className="text-slate-600">
                    <a
                      href="tel:314-916-5599"
                      className="hover:text-navy-800 transition-colors"
                    >
                      (314) 916-5599
                    </a>
                  </p>
                  <p className="text-slate-500 text-sm">
                    Fax: (314) 228-2129
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 bg-navy-800 rounded-lg flex items-center justify-center text-gold-400">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-navy-900 mb-1">
                    Office Hours
                  </h3>
                  <p className="text-slate-600">
                    Monday - Friday: 9:00 AM - 5:00 PM
                  </p>
                  <p className="text-slate-500 text-sm">
                    24/7 Emergency Line Available
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-navy-900 font-serif mb-6">
              Request a Free Consultation
            </h3>
            <form className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-sm font-medium text-slate-700 mb-1"
                  >
                    First Name *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-gold-500 transition-colors"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-sm font-medium text-slate-700 mb-1"
                  >
                    Last Name *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-gold-500 transition-colors"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-gold-500 transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-gold-500 transition-colors"
                  placeholder="(314) 555-0123"
                />
              </div>

              <div>
                <label
                  htmlFor="caseType"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Type of Case
                </label>
                <select
                  id="caseType"
                  name="caseType"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-gold-500 transition-colors"
                >
                  <option value="">Select a practice area...</option>
                  <option value="personal-injury">Personal Injury</option>
                  <option value="medical-malpractice">
                    Medical Malpractice
                  </option>
                  <option value="wrongful-death">Wrongful Death</option>
                  <option value="mass-tort">Mass Tort / Product Liability</option>
                  <option value="asbestos">Asbestos Exposure</option>
                  <option value="benzene">Benzene Exposure</option>
                  <option value="sexual-assault">Sexual Assault</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Brief Description of Your Case *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-gold-500 transition-colors resize-none"
                  placeholder="Please tell us about your situation..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-navy-800 text-white py-4 rounded-lg font-semibold text-lg hover:bg-navy-900 transition-colors shadow-lg hover:shadow-xl"
              >
                Submit Request
              </button>

              <p className="text-xs text-slate-500 text-center">
                Your information is confidential and protected by attorney-client
                privilege.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <Image
              src="/photos/CromptonPancoastLaw Logo.webp"
              alt="Crompton Pancoast Law"
              width={200}
              height={55}
              className="h-14 w-auto mb-6 brightness-0 invert"
            />
            <p className="text-slate-300 mb-6 max-w-md">
              Crompton Pancoast is a premier trial firm serving clients in
              metropolitan St. Louis, central Illinois, and Southern Illinois, as
              well as nationwide.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-gold-500 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-gold-500 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-gold-500 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#about"
                  className="text-slate-300 hover:text-gold-400 transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#team"
                  className="text-slate-300 hover:text-gold-400 transition-colors"
                >
                  Our Team
                </a>
              </li>
              <li>
                <a
                  href="#practice-areas"
                  className="text-slate-300 hover:text-gold-400 transition-colors"
                >
                  Practice Areas
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-slate-300 hover:text-gold-400 transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Info</h4>
            <ul className="space-y-3 text-slate-300">
              <li>13 W. Moody Ave.</li>
              <li>Webster Groves, MO 63119</li>
              <li>
                <a
                  href="tel:314-916-5599"
                  className="hover:text-gold-400 transition-colors"
                >
                  (314) 916-5599
                </a>
              </li>
              <li>Fax: (314) 228-2129</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-slate-400 text-sm">
          <p>
            &copy; {new Date().getFullYear()} Crompton Pancoast Law. All rights
            reserved.
          </p>
          <p className="mt-2">
            The information on this website is for general information purposes
            only and does not constitute legal advice.
          </p>
        </div>
      </div>
    </footer>
  );
}

// Main Page Component
export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <TeamSection />
        <PracticeAreasSection />
        <CTASection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
