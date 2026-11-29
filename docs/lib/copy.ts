import { toast } from '@anidotdev/stratalui';

export async function copyText(text: string, message = 'copied') {
  let copied = true;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.append(field);
    field.select();
    copied = document.execCommand('copy');
    field.remove();
  }
  toast(copied ? message : 'copy failed', 'stratalui docs');
}
