const Contact = () => {
  return (
    <section id="contact" className="bg-slate-900 px-4 py-16 text-white sm:px-6 sm:py-20">
      <div className="mx-auto max-w-5xl rounded-3xl border border-slate-700 bg-slate-800 p-6 text-center sm:p-10">
        <h2 className="mb-3 text-4xl font-bold text-violet-400 sm:text-5xl">Get in touch</h2>
        <p className="mb-8 text-slate-300">I’m based in Chirala, Andhra Pradesh.</p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
          <a className="text-yellow-300 transition hover:text-yellow-200" href="mailto:manimanikanta2845@gmail.com">
            manimanikanta2845@gmail.com
          </a>
          <a className="text-yellow-300 transition hover:text-yellow-200" href="tel:+918328540862">
            +91 83285 40862
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
