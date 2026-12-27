import { MessageCircle } from 'lucide-react';
import { useState, type ComponentProps } from 'react';
import { inquiryMessage, isWhatsAppConfigured, whatsappUrl } from '../../lib/whatsapp';
import { Button, ButtonLink } from './Button';

type Props = Pick<ComponentProps<typeof Button>, 'variant' | 'size' | 'className'> & { label?: string };

/** Opens a WhatsApp chat, or says so plainly while no number is configured. */
export function WhatsAppButton({ label = 'WhatsApp Inquiry', ...props }: Props) {
  const [notice, setNotice] = useState(false);
  const content = (
    <>
      <MessageCircle aria-hidden className="size-5" />
      <span aria-live="polite">{notice ? 'WhatsApp number coming soon' : label}</span>
    </>
  );
  if (isWhatsAppConfigured) {
    return (
      <ButtonLink {...props} href={whatsappUrl(inquiryMessage)} target="_blank" rel="noopener noreferrer">
        {content}
      </ButtonLink>
    );
  }
  return (
    <Button {...props} onClick={() => setNotice(true)}>
      {content}
    </Button>
  );
}
