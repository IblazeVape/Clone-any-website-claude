import { Resend } from "resend";
import { CONTACT_EMAIL, serviceLabels } from "@/lib/site-data";
import type { QuoteFormData } from "@/types/quote";

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured");
  }
  return new Resend(apiKey);
}

function formatDetails(data: QuoteFormData): string {
  const lines: string[] = [];
  lines.push(`<h2 style="color:#C9A84C;margin-top:0;">Service: ${data.service ? serviceLabels[data.service] : "Not specified"}</h2>`);

  switch (data.service) {
    case "house-move":
      lines.push(
        `<p><strong>From:</strong> ${data.houseMove.fromPostcode}</p>`,
        `<p><strong>To:</strong> ${data.houseMove.toPostcode}</p>`,
        `<p><strong>Property size:</strong> ${data.houseMove.propertySize}</p>`,
        `<p><strong>Access issues:</strong> ${data.houseMove.accessIssues.length ? data.houseMove.accessIssues.join(", ") : "None"}</p>`,
        `<p><strong>Preferred date:</strong> ${data.houseMove.preferredDate}</p>`,
        `<p><strong>Flexible on date:</strong> ${data.houseMove.flexibleDate}</p>`,
        `<p><strong>Needs packing:</strong> ${data.houseMove.needsPacking}</p>`,
        `<p><strong>Needs storage:</strong> ${data.houseMove.needsStorage}</p>`,
        `<p><strong>Fragile/high value items:</strong> ${data.houseMove.fragileItems || "None specified"}</p>`,
      );
      break;
    case "office-move":
      lines.push(
        `<p><strong>Current office:</strong> ${data.officeMove.currentPostcode}</p>`,
        `<p><strong>New office:</strong> ${data.officeMove.newPostcode}</p>`,
        `<p><strong>Workstations:</strong> ${data.officeMove.workstations}</p>`,
        `<p><strong>IT equipment:</strong> ${data.officeMove.itEquipment}</p>`,
        `<p><strong>Out of hours:</strong> ${data.officeMove.outOfHours}</p>`,
        `<p><strong>Preferred date:</strong> ${data.officeMove.preferredDate}</p>`,
        `<p><strong>Notes:</strong> ${data.officeMove.additionalNotes || "None"}</p>`,
      );
      break;
    case "single-item":
      lines.push(
        `<p><strong>Pickup:</strong> ${data.singleItem.pickupPostcode}</p>`,
        `<p><strong>Delivery:</strong> ${data.singleItem.deliveryPostcode}</p>`,
        `<p><strong>Items:</strong> ${data.singleItem.itemDescription}</p>`,
        `<p><strong>Dimensions/weight:</strong> ${data.singleItem.dimensions || "Not specified"}</p>`,
        `<p><strong>Date needed:</strong> ${data.singleItem.dateNeeded}</p>`,
        `<p><strong>Ground floor pickup:</strong> ${data.singleItem.pickupGroundFloor}</p>`,
        `<p><strong>Ground floor delivery:</strong> ${data.singleItem.deliveryGroundFloor}</p>`,
      );
      break;
    case "packing":
      lines.push(
        `<p><strong>Postcode:</strong> ${data.packing.postcode}</p>`,
        `<p><strong>Rooms to pack:</strong> ${data.packing.roomsToPack}</p>`,
        `<p><strong>Has boxes:</strong> ${data.packing.hasBoxes}</p>`,
        `<p><strong>Packing date:</strong> ${data.packing.packingDate}</p>`,
        `<p><strong>Move date:</strong> ${data.packing.moveDate || "Not known"}</p>`,
      );
      break;
    case "storage":
      lines.push(
        `<p><strong>Postcode:</strong> ${data.storage.postcode}</p>`,
        `<p><strong>Items to store:</strong> ${data.storage.itemsToStore}</p>`,
        `<p><strong>Volume:</strong> ${data.storage.volume}</p>`,
        `<p><strong>Duration:</strong> ${data.storage.duration}</p>`,
        `<p><strong>Access required:</strong> ${data.storage.accessRequired}</p>`,
        `<p><strong>Start date:</strong> ${data.storage.startDate}</p>`,
      );
      break;
    case "international":
      lines.push(
        `<p><strong>From:</strong> ${data.international.fromCountry}, ${data.international.fromPostcode}</p>`,
        `<p><strong>To:</strong> ${data.international.toCountry}, ${data.international.toCity}</p>`,
        `<p><strong>Property size:</strong> ${data.international.propertySize}</p>`,
        `<p><strong>Estimated volume:</strong> ${data.international.estimatedVolume}</p>`,
        `<p><strong>Target date:</strong> ${data.international.targetDate}</p>`,
        `<p><strong>Customs help:</strong> ${data.international.customsHelp}</p>`,
        `<p><strong>Special items:</strong> ${data.international.specialItems || "None specified"}</p>`,
      );
      break;
  }

  lines.push(
    `<hr style="border:none;border-top:1px solid #2A2A2A;margin:24px 0;" />`,
    `<h3 style="color:#C9A84C;">Contact Details</h3>`,
    `<p><strong>Name:</strong> ${data.contact.fullName}</p>`,
    `<p><strong>Email:</strong> ${data.contact.email}</p>`,
    `<p><strong>Phone:</strong> ${data.contact.phone}</p>`,
    `<p><strong>Heard about us:</strong> ${data.contact.hearAbout}</p>`,
    `<p><strong>Additional info:</strong> ${data.contact.additionalInfo || "None"}</p>`,
  );

  return lines.join("\n");
}

export async function sendQuoteEmails(data: QuoteFormData) {
  const resend = getResendClient();
  const serviceName = data.service ? serviceLabels[data.service] : "Quote Request";
  const html = `
    <div style="font-family:Inter,Arial,sans-serif;background:#0A0A0A;color:#F5F5F5;padding:32px;max-width:600px;">
      <h1 style="color:#C9A84C;font-family:Georgia,serif;">New Quote Request</h1>
      ${formatDetails(data)}
    </div>
  `;

  await resend.emails.send({
    from: "Henderson Removals <onboarding@resend.dev>",
    to: CONTACT_EMAIL,
    subject: `New Quote Request — ${serviceName}`,
    html,
  });

  await resend.emails.send({
    from: "Henderson Removals <onboarding@resend.dev>",
    to: data.contact.email,
    subject: "We received your quote request — Henderson Removals",
    html: `
      <div style="font-family:Inter,Arial,sans-serif;background:#0A0A0A;color:#F5F5F5;padding:32px;max-width:600px;">
        <h1 style="color:#C9A84C;font-family:Georgia,serif;">Thank you, ${data.contact.fullName}</h1>
        <p>We have received your quote request for <strong>${serviceName}</strong>.</p>
        <p>Our team will review your details and be in touch within <strong>2 hours</strong> during business hours (Mon–Fri 7am–8pm, Sat 8am–6pm, Sun 9am–4pm).</p>
        <p>If your enquiry is urgent, please call us on <strong>0800 123 4567</strong>.</p>
        <p style="color:#A0A0A0;margin-top:32px;">Henderson Removals — Moving made simple</p>
      </div>
    `,
  });
}

export async function sendContactEmail(data: {
  name: string;
  email: string;
  phone: string;
  message: string;
}) {
  const resend = getResendClient();

  await resend.emails.send({
    from: "Henderson Removals <onboarding@resend.dev>",
    to: CONTACT_EMAIL,
    subject: `Contact Form — ${data.name}`,
    html: `
      <div style="font-family:Inter,Arial,sans-serif;background:#0A0A0A;color:#F5F5F5;padding:32px;max-width:600px;">
        <h1 style="color:#C9A84C;font-family:Georgia,serif;">New Contact Message</h1>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Phone:</strong> ${data.phone}</p>
        <p><strong>Message:</strong></p>
        <p>${data.message.replace(/\n/g, "<br />")}</p>
      </div>
    `,
  });
}
