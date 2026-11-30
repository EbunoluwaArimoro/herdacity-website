import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, firstName, lastName, phone, linkedin, jobTitle, company, source, partnerName, partnerEmail, checkins, device } = body;

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    const API_KEY = process.env.CONVERTKIT_API_KEY;
    const FORM_ID = process.env.NEXT_PUBLIC_CONVERTKIT_FORM_ID;
    
    // Tag ID from your URL (likely "Community Members" or the new tag you created)
    // Opt-ins from the By Design board (herdacity.com/bydesign) get the "Becoming HER 2026" tag instead.
    const TAGS: Record<string, string> = { bydesign: "26337896" };
    const TAG_ID = (typeof source === "string" && TAGS[source]) || "14338360";

    const API_URL = `https://api.convertkit.com/v3/forms/${FORM_ID}/subscribe`;

    const baseFields: Record<string, unknown> = {
      last_name: lastName,
      phone_number: phone,
      linkedin_url: linkedin,          // Maps to "LinkedIn URL"
      current_role_business: jobTitle, // Maps "Job Title" to "Current Role / Business"
      company_name: company            // Maps "Company" to "Company Name"
    };
    // By Design board sign-ups also carry her accountability partner, her check-in choice and the device she used.
    // These custom fields must exist in Kit: partner_name, partner_email, bydesign_checkins, bydesign_device.
    const boardFields: Record<string, unknown> = source === "bydesign" ? {
      partner_name: partnerName || "",
      partner_email: partnerEmail || "",
      bydesign_checkins: checkins ? "yes" : "no",
      bydesign_device: device || ""
    } : {};

    const send = (fields: Record<string, unknown>) => fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        api_key: API_KEY,
        email: email,
        first_name: firstName,

        // This applies the tag to the new subscriber
        tags: [TAG_ID],

        // Mapping website inputs to your specific ConvertKit Custom Fields
        fields
      }),
    });

    let res = await send({ ...baseFields, ...boardFields });
    let data = await res.json().catch(() => ({}));
    // If Kit rejects the board fields (for example, they haven't been created yet), still add her with the tag.
    if ((!res.ok || data.error) && Object.keys(boardFields).length) {
      console.error("ConvertKit rejected the By Design fields, retrying without them:", data);
      res = await send(baseFields);
      data = await res.json().catch(() => ({}));
    }

    if (!res.ok || data.error) {
      console.error("ConvertKit API Error:", data); // Log error for debugging
      return NextResponse.json({ error: data.message || 'API Error' }, { status: 400 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Server Error:", error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}