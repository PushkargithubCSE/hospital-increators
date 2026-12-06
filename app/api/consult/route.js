import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  const data = await req.json();
  if (!data.email) return Response.json({ error: "Email is required" }, { status: 400 });

  try {
    await resend.emails.send({
      from: "Hospital Increators <onboarding@resend.dev>",
      to: "thehospitalincreators@gmail.com", // change to the inbox you want these to land in
      replyTo: data.email,
      subject: `New consultation request from ${data.name || "website visitor"}`,
      html: `
        <h2>New consultation request</h2>
        <p><b>Name:</b> ${data.name || "-"}</p>
        <p><b>WhatsApp:</b> ${data.whatsapp || "-"}</p>
        <p><b>Email:</b> ${data.email}</p>
        <p><b>Hospital / organization:</b> ${data.org || "-"}</p>
        <p><b>City:</b> ${data.city || "-"}</p>
        <p><b>Service:</b> ${data.service || "-"}</p>
        <p><b>Requirement:</b><br/>${(data.need || "-").replace(/\n/g, "<br/>")}</p>
      `,
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Email send failed:", err);
    return Response.json({ error: "Could not send email" }, { status: 500 });
  }
}