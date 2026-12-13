//components/HowItWorks.js
import Image from "next/image";

const steps = [
  {
    title: "Assign a TEKS standard",
    body: "Pick a standard and assign practice to one student or your whole class. Every student gets their own 6-digit join code.",
  },
  {
    title: "Students join with a code",
    body: "Students enter the code and their first name. No student accounts, emails, or passwords. Questions adjust to each answer as they go.",
  },
  {
    title: "See results right away",
    body: "Scores, skill gaps, and BOY-to-EOY growth appear on your dashboard as soon as each session ends.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="bg-base-100 py-20 px-8">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 items-center gap-12 lg:gap-16">
        {/* Left: heading + steps */}
        <div>
          <p className="text-primary font-semibold mb-3">How It Works</p>

          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-10">
            From assignment to insight in one class period
          </h2>

          <ol className="space-y-8">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-5">
                <span
                  aria-hidden="true"
                  className="flex-none w-10 h-10 rounded-full bg-[#facc15] text-[#2d1b69] font-extrabold flex items-center justify-center"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-bold mb-1">{step.title}</h3>
                  <p className="text-base-content/70 leading-relaxed">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Right: student join screen */}
        <div className="flex justify-center">
          <Image
            src="/images/hero-join.png"
            alt="Student join screen with a 6-digit join code, first name field, and Start Practice button"
            width={600}
            height={700}
            className="w-full max-w-sm rounded-2xl shadow-2xl ring-4 ring-purple-200"
          />
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;