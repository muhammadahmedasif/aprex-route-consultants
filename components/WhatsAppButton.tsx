import React from 'react';

const WhatsAppButton: React.FC = () => {
  const phoneNumber = "+923398410100";
  const message = "Hello Apex Route Consultants, I would like to inquire about visa services.";
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 right-6 z-[60] group flex items-center gap-3 transition-transform duration-300"
      aria-label="Chat on WhatsApp"
    >
      {/* Tooltip Label */}
      <span className="bg-navy-900 text-gold-400 text-xs font-bold py-1.5 px-3.5 rounded-full shadow-2xl border border-gold-500/30 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-3 group-hover:translate-x-0 whitespace-nowrap hidden md:block backdrop-blur-md">
        WhatsApp Us
      </span>

      {/* Button: Transparent navy background like AI button, emerald-green border, original WhatsApp logo */}
      <div className="w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 relative border-2 border-emerald-500 bg-gradient-to-tr from-navy-950 to-navy-900 hover:from-navy-900 hover:to-navy-800 hover:border-emerald-400 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.35)]">
        {/* Pulsing ring */}
        <span className="absolute inset-0 rounded-full border border-emerald-400 animate-ping opacity-25" />

        {/* Authentic WhatsApp Icon with Phone handset & speech bubble */}
        <svg
          viewBox="0 0 32 32"
          className="w-7 h-7 fill-[#25D366] transition-transform duration-300 group-hover:scale-105"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M16 2C8.268 2 2 8.268 2 16c0 2.68.75 5.187 2.052 7.322L2.09 30.12a.8.8 0 0 0 .99.99l6.798-1.962A13.916 13.916 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.6c-2.38 0-4.606-.677-6.502-1.854a.8.8 0 0 0-.585-.084l-4.78 1.38 1.38-4.78a.8.8 0 0 0-.084-.585A11.528 11.528 0 0 1 3.6 16c0-6.848 5.552-12.4 12.4-12.4s12.4 5.552 12.4 12.4-5.552 12.4-12.4 12.4zm6.75-8.918c-.37-.185-2.188-1.08-2.528-1.203-.34-.124-.587-.185-.834.185-.247.37-.957 1.203-1.173 1.45-.216.247-.432.278-.802.093-.37-.185-1.563-.576-2.977-1.838-1.099-.98-1.841-2.19-2.057-2.56-.216-.37-.023-.57.162-.754.167-.166.37-.432.555-.648.185-.216.247-.37.37-.617.123-.247.062-.463-.031-.648-.093-.185-.833-2.006-1.141-2.747-.3-.722-.605-.624-.833-.636l-.71-.012c-.247 0-.648.093-.987.463-.34.37-1.296 1.265-1.296 3.086s1.327 3.58 1.512 3.827c.185.247 2.61 3.985 6.324 5.589.883.382 1.572.61 2.11.78.887.282 1.694.242 2.332.147.711-.106 2.188-.895 2.497-1.758.309-.864.309-1.605.216-1.759-.093-.154-.34-.247-.71-.432z" />
        </svg>
      </div>
    </a>
  );
};

export default WhatsAppButton;