export const BUSINESS_EMAIL = "sakuragardensvilla@gmail.com";

export function createGmailComposeUrl(subject?: string, body?: string): string {
  const url = new URL("https://mail.google.com/mail/");
  url.searchParams.set("view", "cm");
  url.searchParams.set("fs", "1");
  url.searchParams.set("to", BUSINESS_EMAIL);

  if (subject !== undefined) url.searchParams.set("su", subject);
  if (body !== undefined) url.searchParams.set("body", body);

  return url.toString();
}

export async function copyTextToClipboard(text: string): Promise<void> {
  if (!navigator.clipboard?.writeText) {
    throw new Error("Clipboard access is unavailable in this browser.");
  }

  await navigator.clipboard.writeText(text);
}

export function initializeEmailLinkFallback(): void {
  const toast = document.querySelector<HTMLElement>("[data-email-toast]");
  const status = document.querySelector<HTMLElement>("[data-email-toast-status]");
  const gmailLink = document.querySelector<HTMLAnchorElement>("[data-email-toast-gmail]");
  const closeButton = document.querySelector<HTMLButtonElement>("[data-email-toast-close]");
  const isJapanese = document.documentElement.lang === "ja";

  if (!toast || !status || !gmailLink || !closeButton) {
    throw new Error("Email fallback toast elements are missing.");
  }

  gmailLink.href = createGmailComposeUrl();

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;

    const link = event.target.closest<HTMLAnchorElement>("a[href]");
    const href = link?.getAttribute("href")?.toLowerCase();
    if (!link || !href?.startsWith(`mailto:${BUSINESS_EMAIL}`)) return;

    toast.hidden = false;
    status.textContent = isJapanese
      ? "メールアドレスをコピーしています…"
      : "Copying the email address…";

    void copyTextToClipboard(BUSINESS_EMAIL).then(
      () => {
        status.textContent = isJapanese
          ? `${BUSINESS_EMAIL} をコピーしました`
          : `Copied ${BUSINESS_EMAIL} to clipboard`;
      },
      (error: unknown) => {
        console.error("Could not copy the business email address.", error);
        status.textContent = isJapanese
          ? "クリップボードを使用できません。表示中のアドレスを選択するか、Gmailで開いてください。"
          : "Clipboard access failed. Select the address shown or open Gmail.";
      },
    );
  });

  closeButton.addEventListener("click", () => {
    toast.hidden = true;
  });
}
