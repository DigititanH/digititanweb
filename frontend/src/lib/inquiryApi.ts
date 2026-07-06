export type InquiryRequest = {
  fullName: string;
  email: string;
  phone?: string;
  programme: string;
  message: string;
};

const getInquiryEndpoint = () => {
  if (import.meta.env.VITE_INQUIRY_ENDPOINT) {
    return import.meta.env.VITE_INQUIRY_ENDPOINT as string;
  }

  if (import.meta.env.VITE_CONTACT_ENDPOINT) {
    return import.meta.env.VITE_CONTACT_ENDPOINT as string;
  }

  if (typeof window !== "undefined" && window.location.hostname === "localhost") {
    return "http://localhost:3001/api/contacts";
  }

  return "/api/contacts";
};

export async function submitInquiry(payload: InquiryRequest): Promise<void> {
  const response = await fetch(getInquiryEndpoint(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      // Backend expects contact fields.
      name: payload.fullName,
      email: payload.email,
      subject: payload.programme || "General Inquiry",
      message: payload.message,
    }),
  });

  if (!response.ok) {
    let detail = "Failed to submit inquiry";
    try {
      const body = (await response.json()) as { detail?: string; error?: string };
      if (body?.detail) detail = body.detail;
      else if (body?.error) detail = body.error;
    } catch {
      // Keep generic error when response body is not JSON.
    }
    throw new Error(detail);
  }
}
