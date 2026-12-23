import React from 'react';

export default function NewsAnnouncements({ onSelectAnnouncement }) {
  const announcements = [
    {
      id: 1,
      title: 'Latest News & Announcements',
      date: '21/11/2026',
      content: 'Central DBT portal announces direct bank transfer verification drive for post-matric higher education scholars.'
    },
    {
      id: 2,
      title: 'MahaDBT Updates & Verification Window',
      date: '22/11/2026',
      content: 'Government of Maharashtra extends document upload window for Rajarshi Chhatrapati Shahu Maharaj Shikshan Shulkh Shishyavrutti Yojna.'
    },
    {
      id: 3,
      title: 'Ayushman Bharat Card Expansion',
      date: '22/11/2026',
      content: 'Special enrollment camps launched in primary health centers for senior citizens aged 70 and above.'
    },
    {
      id: 4,
      title: 'PM Kisan 19th Installment Release',
      date: '20/11/2026',
      content: 'Mandatory e-KYC and land seeding status verification protocol issued for active beneficiary farmers.'
    }
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Section Header */}
      <div className="flex items-center justify-between border-b border-govborder pb-4 sm:pb-5">
        <h2 className="font-heading text-xl sm:text-2xl lg:text-[26px] font-bold text-charcoal tracking-[-0.02em] border-l-4 border-sapphire pl-3.5">
          Latest News &amp; Announcements
        </h2>
      </div>

      {/* Announcements List Container with Roomy Padding */}
      <div className="bg-white rounded-xl p-4 sm:p-6 lg:p-8 border border-govborder shadow-sm divide-y divide-govborder">
        {announcements.map((item) => (
          <div 
            key={item.id} 
            onClick={() => onSelectAnnouncement && onSelectAnnouncement(item)}
            className="py-4 sm:py-5 first:pt-1 last:pb-1 hover:bg-alabaster transition rounded-lg px-2 sm:px-3 cursor-pointer group"
          >
            <div className="flex items-start space-x-3">
              <span className="w-2 h-2 rounded-full bg-sapphire mt-2 flex-shrink-0 group-hover:bg-teal transition"></span>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap justify-between items-baseline gap-x-2 gap-y-1">
                  <h4 className="font-heading text-sm font-bold text-charcoal group-hover:text-sapphire transition">
                    {item.title}
                  </h4>
                  <span className="text-xs font-mono font-medium text-teal whitespace-nowrap">
                    {item.date}
                  </span>
                </div>
                <p className="text-sm text-charcoal-light mt-1.5 line-clamp-2 leading-relaxed">
                  {item.content}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
