import {
  ArrowDownToLine,
  Code2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import profileImg from "../assets/Manikanta.jpg";

const profileUrls = {
  linkedin: "https://www.linkedin.com/in/manikanta-datascience",
  github: "https://github.com/babamanikanta",
  leetcode: "https://leetcode.com/u/manimanikanta2845/",
};

const socialProfiles = [
  { name: "LinkedIn", href: profileUrls.linkedin, Icon: Linkedin },
  { name: "GitHub", href: profileUrls.github, Icon: Github },
  { name: "LeetCode", href: profileUrls.leetcode, Icon: Code2 },
];

const Home = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="flex min-h-screen items-center bg-slate-900 px-4 py-16 text-white sm:px-6 sm:py-20">
      <div className="mx-auto flex w-full max-w-6xl flex-col-reverse items-center justify-between gap-10 md:flex-row md:gap-12">
        <div className="flex w-full max-w-2xl flex-col gap-7">
          <div className="flex items-center gap-5 text-slate-200">
            {socialProfiles.map(({ name, href, Icon }) =>
              href ? (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${name} profile`}
                  title={name}
                  className="transition-colors hover:text-yellow-300"
                >
                  <Icon size={27} />
                </a>
              ) : (
                <span
                  key={name}
                  role="img"
                  aria-label={`${name} link not added`}
                  title={`Add your ${name} URL in profileUrls`}
                  className="text-slate-500"
                >
                  <Icon size={27} />
                </span>
              ),
            )}
          </div>

          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.18em] text-yellow-300">
              Python Developer · AI &amp; Machine Learning
            </p>
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
              Kurmala Chenchu <span className="text-yellow-300">Baba Manikanta</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              I build practical solutions with Python, machine learning, and Generative AI. Explore my projects,
              technical skills, education, and certifications.
            </p>
          </div>

          <div className="flex flex-col gap-3 text-sm text-slate-300 sm:flex-row sm:flex-wrap sm:gap-x-5">
            <span className="flex items-center gap-2">
              <MapPin size={17} className="shrink-0 text-violet-300" />
              Chirala, Andhra Pradesh
            </span>
            <a className="flex items-center gap-2 transition hover:text-yellow-300" href="mailto:manimanikanta2845@gmail.com">
              <Mail size={17} className="shrink-0 text-violet-300" />
              manimanikanta2845@gmail.com
            </a>
            <a className="flex items-center gap-2 transition hover:text-yellow-300" href="tel:+918328540862">
              <Phone size={17} className="shrink-0 text-violet-300" />
              +91 83285 40862
            </a>
          </div>

          <div className="flex flex-wrap gap-4 print:hidden">
            <a
              href="https://drive.google.com/file/d/1_spGUuqFe0tF1oT4qBwd-r2_q6TNK7uu/view?usp=sharing"
              target="_blank"
              type="button"
              title="Get the PDF of my CV"
              className="inline-flex items-center gap-2 rounded-full bg-yellow-300 px-6 py-3 font-semibold text-slate-950 transition hover:bg-yellow-400"
            >
              <ArrowDownToLine size={18} />
              Download CV
            </a>
            <button
              type="button"
              onClick={scrollToContact}
              className="rounded-full border border-yellow-300 px-6 py-3 font-semibold text-yellow-300 transition hover:bg-yellow-300 hover:text-slate-950"
            >
              Contact Me
            </button>
          </div>
        </div>

        <div className="flex shrink-0 justify-center">
          <div className="rounded-full border-4 border-yellow-300 p-2 shadow-xl shadow-yellow-300/10">
            <img
              src={profileImg}
              alt="Kurmala Chenchu Baba Manikanta"
              className="h-56 w-56 rounded-full object-cover object-[center_22%] sm:h-72 sm:w-72 md:h-80 md:w-80"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
