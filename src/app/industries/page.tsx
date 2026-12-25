import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Industries from '@/components/Industries';
import Footer from '@/components/Footer';

const projects = [
  { customer: "Morgan Stanley", type: "Pu Coating / Dustproof Coating", year: "2022-23", place: "Mumbai", area: "30000", uom: "Sqm" },
  { customer: "Morgan Stanley", type: "Pu Car Deck Coating", year: "2024", place: "Mumbai", area: "47000", uom: "Sqm" },
  { customer: "Ins Shikra (Mes)", type: "Epoxy Flooring", year: "2023-24", place: "Mumbai", area: "3000", uom: "Sqm" },
  { customer: "Savvy Project / Gift City", type: "Pu Car Deck Coating", year: "2021", place: "Gift City Gujarat", area: "10580", uom: "Sqm" },
  { customer: "Conncetwell Industries", type: "Epoxy Flooring", year: "2023-24", place: "Mumbai", area: "3500", uom: "Sqm" },
  { customer: "Evonik Labs Thane", type: "Epu Flooring", year: "2023", place: "Mumbai", area: "2550", uom: "Sqm" },
  { customer: "Goa Waste Management Corporation", type: "Epoxy Flooring", year: "2021", place: "Cacora, South Goa", area: "2550", uom: "Sqm" },
  { customer: "Taj Stat Office", type: "Underlayment", year: "2023", place: "Mumbai Airport", area: "1780", uom: "Sqm" },
  { customer: "Phoenix Pharma", type: "Epu Flooring", year: "2024", place: "New Mumbai", area: "780", uom: "Sqm" },
  { customer: "Bmc Mumbai", type: "Pu Concrete", year: "2025", place: "Pise Panjar Pol Water Pump", area: "2130", uom: "Sqm" },
  { customer: "Ktr Coupling", type: "Epoxy Flooring", year: "2025", place: "Bhosari Pune", area: "1300", uom: "Sqm" },
  { customer: "Jsw (Morena House)", type: "Pu Car Deck Flooring", year: "2024", place: "Mumbai", area: "2175", uom: "Sqm" },
  { customer: "Blue Grass", type: "Epoxy Flooring", year: "2024", place: "Pune", area: "4200", uom: "Sqm" },
  { customer: "Ctrl S Data Center", type: "Pu / Epoxy Flooring", year: "2024", place: "New Mumbai", area: "1188", uom: "Sqm" },
  { customer: "Dassault System", type: "Pu Coating", year: "2022", place: "Pune", area: "4200", uom: "Sqm" }
];

export default function IndustriesPage() {
  return (
    <>
      <Navbar />
      <Hero
        title="Industries We Serve"
        subtitle="Specialized flooring solutions across diverse sectors"
        height="h-[320px] sm:h-[360px]"
        backgroundImage="/hero industries.webp"
        showScrollIndicator={false}
      />
      <Industries />

      {/* Completed Projects Table */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-16">
            <h3 className="text-2xl sm:text-4xl md:text-5xl font-bold text-black mb-3 sm:mb-6">Completed Projects</h3>
            <p className="text-sm sm:text-lg text-gray-600 max-w-3xl mx-auto">
              A showcase of our successful flooring installations across various industries and locations.
            </p>
          </div>

          {/* Mobile Cards View (no cut-off columns) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:hidden">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white rounded-xl border border-gray-200 border-l-4 border-l-[#e13403] shadow-sm p-4 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-bold text-gray-900 leading-snug">
                    {project.customer}
                  </h4>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#e13403]/10 text-[#e13403] whitespace-nowrap flex-shrink-0">
                    {project.year}
                  </span>
                </div>
                <p className="text-xs font-medium text-gray-700">{project.type}</p>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-gray-100 text-[11px] text-gray-600">
                  <span className="truncate">{project.place}</span>
                  <span className="font-semibold text-gray-900 whitespace-nowrap flex-shrink-0">
                    {project.area} {project.uom}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto rounded-lg shadow-lg">
            <table className="w-full bg-white">
              <thead className="bg-[#e13403] text-white">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold whitespace-nowrap">Customer</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold whitespace-nowrap">Type Of Flooring</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold whitespace-nowrap">Year</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold whitespace-nowrap">Place</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold whitespace-nowrap">Area</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold whitespace-nowrap">Uom</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {projects.map((project, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{project.customer}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{project.type}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">{project.year}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{project.place}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">{project.area}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">{project.uom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
