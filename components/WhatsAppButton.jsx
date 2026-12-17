import { FaWhatsapp } from 'react-icons/fa';

const message = encodeURIComponent('Assalam-o-Alaikum, I would like to know more about Al Rehman Education Academy.');
const whatsappUrl = `https://wa.me/923126156370?text=${message}`;

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Al Rehman Education Academy on WhatsApp"
      title="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:bg-[#1DA851] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#0B2A6F] md:bottom-7 md:right-7"
    >
      <FaWhatsapp size={30} aria-hidden="true" />
    </a>
  );
}
