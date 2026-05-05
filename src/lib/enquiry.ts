const DEFAULT_WHATSAPP_PHONE = "919588718772";

export const COURIER_NOTE =
  "Courier charges will be applicable and must be paid by the customer.";

export function getWhatsappPhone() {
  return import.meta.env.VITE_WHATSAPP_PHONE || DEFAULT_WHATSAPP_PHONE;
}

export function buildEnquiryMessage({
  selectedItems,
  name,
  phone,
  message,
}: {
  selectedItems: string[];
  name: string;
  phone: string;
  message?: string;
}) {
  const itemList = selectedItems.map((item) => `* ${item}`).join("\n");
  const optionalMessage = message?.trim()
    ? `\n\nMessage: ${message.trim()}`
    : "";

  return `Hello, I am interested in the following services/items:

${itemList}

Name: ${name.trim()}
Phone: ${phone.trim()}${optionalMessage}

Note: ${COURIER_NOTE}`;
}

export function buildWhatsappUrl(message: string) {
  return `https://wa.me/${getWhatsappPhone()}?text=${encodeURIComponent(message)}`;
}
