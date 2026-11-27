/**
 * Copies text to the clipboard. Resolves to false when the browser refuses
 * (permissions, insecure context) so the UI never claims a copy that failed.
 */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
