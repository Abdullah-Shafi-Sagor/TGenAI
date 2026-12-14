const deadlines = [
  { date: "January 1, 2027", label: "Paper Submission Opens" },
  { date: "February 27, 2027", label: "Full Paper Deadline", highlight: true },
  { date: "March 20, 2027", label: "Notification of Acceptance" },
  { date: "March 30, 2027", label: "Camera-Ready & Registration" },
];

export default function Deadlines() {
  return (
    <section className="py-12">
      <div className="container mx-auto px-6 lg:px-12">
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-12 text-center">Important Deadlines</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {deadlines.map((d) => (
            <div key={d.label} className={`glass glass-hover p-6 rounded-2xl text-center flex flex-col items-center justify-center ${d.highlight ? "border-primary-500/30" : ""}`}>
              <span className="text-primary-400 font-bold text-xl mb-2">{d.date}</span>
              <span className="text-gray-300">{d.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
