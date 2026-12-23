import React from 'react';
import { MessageSquare } from 'lucide-react';

export default function FloatingSahayakButton({ onOpenChat }) {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 select-none">
      {/* Yojana Saathi Sahayak AI Chat Button */}
      <button
        onClick={onOpenChat}
        className="bg-sapphire hover:bg-sapphire-dark text-white px-4 py-3 rounded-full border border-govborder shadow-sm flex items-center space-x-2.5 transition-colors cursor-pointer"
        aria-label="Open Sahayak Chat"
        title="Sahayak • AI Assistance Desk"
      >
        <div className="relative">
          <MessageSquare className="w-5 h-5 text-white" />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-teal-light" />
        </div>
        <div className="text-left hidden sm:block">
          <div className="font-heading text-xs font-bold leading-tight">Sahayak</div>
          <div className="text-[10px] text-blue-100 font-medium leading-tight">AI Chat Desk</div>
        </div>
      </button>
    </div>
  );
}
