import { NextResponse } from "next/server";
import { sendQuoteEmails } from "@/lib/email";
import type { ServiceId } from "@/lib/site-data";
import type { QuoteFormData } from "@/types/quote";

const validServices: ServiceId[] = [
  "house-move",
  "office-move",
  "single-item",
  "packing",
  "storage",
  "international",
];

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateQuoteData(data: QuoteFormData): string | null {
  if (!data.service || !validServices.includes(data.service)) {
    return "Please select a valid service.";
  }

  if (!data.contact.fullName.trim()) return "Full name is required.";
  if (!data.contact.email.trim() || !validateEmail(data.contact.email)) {
    return "A valid email address is required.";
  }
  if (!data.contact.phone.trim()) return "Phone number is required.";
  if (!data.contact.hearAbout) return "Please tell us how you heard about us.";
  if (!data.agreedToContact) {
    return "You must agree to be contacted about your quote request.";
  }

  switch (data.service) {
    case "house-move":
      if (!data.houseMove.fromPostcode.trim()) return "Moving from postcode is required.";
      if (!data.houseMove.toPostcode.trim()) return "Moving to postcode is required.";
      if (!data.houseMove.propertySize) return "Property size is required.";
      if (!data.houseMove.preferredDate) return "Preferred move date is required.";
      if (!data.houseMove.flexibleDate) return "Please indicate if you are flexible on date.";
      if (!data.houseMove.needsPacking) return "Please indicate packing requirements.";
      if (!data.houseMove.needsStorage) return "Please indicate storage requirements.";
      break;
    case "office-move":
      if (!data.officeMove.currentPostcode.trim()) return "Current office postcode is required.";
      if (!data.officeMove.newPostcode.trim()) return "New office postcode is required.";
      if (!data.officeMove.workstations.trim()) return "Number of workstations is required.";
      if (!data.officeMove.itEquipment) return "Please indicate IT equipment requirements.";
      if (!data.officeMove.outOfHours) return "Please indicate out-of-hours requirements.";
      if (!data.officeMove.preferredDate) return "Preferred date is required.";
      break;
    case "single-item":
      if (!data.singleItem.pickupPostcode.trim()) return "Pickup postcode is required.";
      if (!data.singleItem.deliveryPostcode.trim()) return "Delivery postcode is required.";
      if (!data.singleItem.itemDescription.trim()) return "Item description is required.";
      if (!data.singleItem.dateNeeded) return "Date needed is required.";
      if (!data.singleItem.pickupGroundFloor) return "Pickup ground floor access is required.";
      if (!data.singleItem.deliveryGroundFloor) return "Delivery ground floor access is required.";
      break;
    case "packing":
      if (!data.packing.postcode.trim()) return "Postcode is required.";
      if (!data.packing.roomsToPack.trim()) return "Number of rooms is required.";
      if (!data.packing.hasBoxes) return "Please indicate if you have boxes.";
      if (!data.packing.packingDate) return "Preferred packing date is required.";
      break;
    case "storage":
      if (!data.storage.postcode.trim()) return "Postcode is required.";
      if (!data.storage.itemsToStore.trim()) return "Items to store description is required.";
      if (!data.storage.volume) return "Approximate volume is required.";
      if (!data.storage.duration) return "Duration is required.";
      if (!data.storage.accessRequired) return "Access requirement is required.";
      if (!data.storage.startDate) return "Start date is required.";
      break;
    case "international":
      if (!data.international.fromCountry.trim()) return "Origin country is required.";
      if (!data.international.fromPostcode.trim()) return "Origin postcode is required.";
      if (!data.international.toCountry.trim()) return "Destination country is required.";
      if (!data.international.toCity.trim()) return "Destination city is required.";
      if (!data.international.propertySize) return "Property size is required.";
      if (!data.international.estimatedVolume.trim()) return "Estimated volume is required.";
      if (!data.international.targetDate) return "Target move date is required.";
      if (!data.international.customsHelp) return "Customs help preference is required.";
      break;
  }

  return null;
}

export async function POST(request: Request) {
  try {
    const data = (await request.json()) as QuoteFormData;
    const error = validateQuoteData(data);

    if (error) {
      return NextResponse.json({ success: false, message: error }, { status: 400 });
    }

    await sendQuoteEmails(data);

    return NextResponse.json({
      success: true,
      message: "Your quote request has been submitted successfully.",
    });
  } catch (err) {
    console.error("Quote submission error:", err);
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again or call us directly.",
      },
      { status: 500 },
    );
  }
}
