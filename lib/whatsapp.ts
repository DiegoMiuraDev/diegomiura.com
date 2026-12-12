export const WHATSAPP_NUMBER = "5511992271435";

export const WHATSAPP_MESSAGE =
  "Olá, Diego. Gostaria de conversar sobre os seus serviços de integração de CRM, dados e IA.";

export function getWhatsAppUrl(message: string = WHATSAPP_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
