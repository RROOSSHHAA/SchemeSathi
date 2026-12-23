import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';

const statesAndUnionTerritories = [
  ['Andhra Pradesh', 'YSR Navasakam'], ['Arunachal Pradesh', 'CMLADA'],
  ['Assam', 'Orunodoi'], ['Bihar', 'Mukhyamantri Nischay Swayam Sahayata Bhata'],
  ['Chhattisgarh', 'Rajiv Gandhi Kisan Nyay Yojana'], ['Goa', 'CM Scholarship Scheme'],
  ['Gujarat', 'Kisan Suryoday Yojana'], ['Haryana', 'Ayushman Bharat Haryana'],
  ['Himachal Pradesh', 'CM Himachali Swavalamban'], ['Jharkhand', 'Mukhyamantri Sukhad Yojana'],
  ['Karnataka', 'Gruha Jyothi'], ['Kerala', 'Karunya Arogya Suraksha Padhathi'],
  ['Madhya Pradesh', 'Ladli Behna Yojana'], ['Maharashtra', 'MahaDBT / Lek Ladki'],
  ['Manipur', 'CM-HTC'], ['Meghalaya', 'CM-ELEVATE'],
  ['Mizoram', 'CM Special Category Scholarship'], ['Nagaland', 'Chief Minister Health Insurance'],
  ['Odisha', 'Subhadra Yojana'], ['Punjab', 'Aashirwad Scheme'],
  ['Rajasthan', 'Mukhyamantri Ayushman Jeevan Raksha'], ['Sikkim', 'CM Merit Scholarship'],
  ['Tamil Nadu', 'Kalaignar Magalir Urimai Thogai'], ['Telangana', 'Rythu Bandhu'],
  ['Tripura', 'Mukhyamantri Yuba Yogayog'], ['Uttar Pradesh', 'Mukhyamantri Abhyudaya Yojana'],
  ['Uttarakhand', 'Atal Ayushman Uttarakhand'], ['West Bengal', 'Lakshmir Bhandar'],
  ['Andaman and Nicobar Islands', 'Island Agricultural Development'], ['Chandigarh', 'Dr. Ambedkar Scholarship'],
  ['Dadra and Nagar Haveli and Daman and Diu', 'Community Welfare Scheme'],
  ['Delhi', 'Mukhyamantri Tirth Yatra'], ['Jammu and Kashmir', 'J&K Direct Benefit Transfer'],
  ['Ladakh', 'Ladakh Renewable Energy Scheme'], ['Lakshadweep', 'Island Social Security'],
  ['Puducherry', 'Pudhu Vaazhvu']
];

const FEATURED_STATES = ['Maharashtra', 'Uttar Pradesh', 'Gujarat', 'Tamil Nadu', 'Karnataka', 'Rajasthan'];

export default function StateSchemeDirectory() {
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const normalized = query.trim().toLowerCase();

  const filteredStates = useMemo(() => {
    if (!normalized) {
      if (showAll) return statesAndUnionTerritories;
      return FEATURED_STATES.map((name) =>
        statesAndUnionTerritories.find(([state]) => state === name)
      ).filter(Boolean);
    }
    return statesAndUnionTerritories.filter(([state, scheme]) =>
      `${state} ${scheme}`.toLowerCase().includes(normalized)
    );
  }, [normalized, showAll]);

  return (
    <section id="states" className="bg-white rounded-xl border border-govborder shadow-sm p-5 sm:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5 border-b border-govborder pb-5 sm:pb-6 mb-6 sm:mb-7">
        <div className="min-w-0">
          <h2 className="font-heading text-xl sm:text-2xl lg:text-[26px] font-bold text-charcoal tracking-[-0.02em] border-l-4 border-sapphire pl-3.5">
            State &amp; Union Territory Schemes
          </h2>
          <p className="text-sm text-charcoal-light mt-1.5 leading-relaxed">
            Explore flagship welfare schemes across India or search any State / UT
          </p>
        </div>
        <label className="relative block w-full sm:w-64 lg:w-72 shrink-0">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-govmuted" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search any of 36 States / UTs..."
            className="w-full rounded-lg border border-govborder bg-alabaster pl-9 pr-3 py-2.5 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-sapphire"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {filteredStates.map(([state, scheme]) => (
          <div key={state} className="border border-govborder rounded-xl p-4 sm:p-5 lg:p-6 bg-alabaster hover:border-sapphire/40 transition min-w-0">
            <h3 className="font-heading text-sm font-bold text-charcoal leading-snug">{state}</h3>
            <p className="text-xs sm:text-sm text-charcoal-light mt-1.5 leading-relaxed">{scheme}</p>
          </div>
        ))}
      </div>

      {!normalized && (
        <div className="mt-7 pt-5 border-t border-govborder flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
          <span className="text-charcoal-light">
            Showing <strong className="text-teal font-semibold">{filteredStates.length}</strong> of <strong className="text-teal font-semibold">{statesAndUnionTerritories.length}</strong> States &amp; Union Territories
          </span>
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="font-semibold text-sapphire hover:text-sapphire-dark transition cursor-pointer"
          >
            {showAll ? 'Show Fewer States ↑' : `View All ${statesAndUnionTerritories.length} States & UTs →`}
          </button>
        </div>
      )}

      {filteredStates.length === 0 && (
        <p className="text-sm text-govmuted text-center py-8">No matching state or scheme found.</p>
      )}
    </section>
  );
}
