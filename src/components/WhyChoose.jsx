import React from 'react'
export default function WhyChoose() {
  const cards = [
    {title: 'Focused Business Approach', desc: 'We research, plan, and execute.'},
    {title: 'Professional Team', desc: 'Expert mobile & web developers.'},
    {title: 'Flexible Payment Terms', desc: 'Affordable price & flexible payments.'}
  ]
  return (
    <section className="bg-gray-100 py-12" id="whychoose">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center">Why Choose Us?</h2>
        <p className="text-center text-gray-600 mt-2">With our unique approach and cost-effective solutions, your business will prosper because quality is the top priority for us.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {cards.map((c,i) => (
            <div key={i} className="p-6 text-center section-card">
              <div className="h-16 w-16 mx-auto rounded-full bg-gray-200 flex items-center justify-center">★</div>
              <h3 className="font-semibold mt-4">{c.title}</h3>
              <p className="text-sm text-gray-600 mt-2">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
