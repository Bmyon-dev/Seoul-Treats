import jsPDF from "jspdf";
import { BUSINESS } from "../data/business";

/**
 * Generates a PDF order summary and returns it as a Blob + filename.
 * @param {object} order - { trackingId, items, customer, deliveryPoint, subtotal, deliveryFee, total }
 */
export function generateOrderPdf(order) {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const margin = 48;
  let y = margin;

  // Header
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(232, 68, 44); // brand red
  doc.text(BUSINESS.name, margin, y);
  y += 22;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  doc.text(BUSINESS.tagline, margin, y);
  y += 30;

  // Order meta
  doc.setDrawColor(230, 230, 230);
  doc.line(margin, y, 547, y);
  y += 24;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(20, 20, 20);
  doc.text(`Order Summary — ${order.trackingId}`, margin, y);
  y += 20;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(60, 60, 60);
  doc.text(`Date: ${new Date().toLocaleString("en-NG")}`, margin, y);
  y += 16;
  doc.text(`Customer: ${order.customer.name}`, margin, y);
  y += 16;
  doc.text(`Phone: ${order.customer.phone}`, margin, y);
  y += 16;
  if (order.customer.email) {
    doc.text(`Email: ${order.customer.email}`, margin, y);
    y += 16;
  }
  doc.text(`Delivery point: ${order.deliveryPoint}`, margin, y);
  y += 24;

  // Items table header
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("Item", margin, y);
  doc.text("Qty", 360, y);
  doc.text("Price", 420, y);
  doc.text("Subtotal", 490, y);
  y += 8;
  doc.line(margin, y, 547, y);
  y += 16;

  // Items
  doc.setFont("helvetica", "normal");
  order.items.forEach((item) => {
    doc.text(item.name, margin, y, { maxWidth: 290 });
    doc.text(String(item.qty), 360, y);
    doc.text(`${BUSINESS.currency}${item.price.toLocaleString()}`, 420, y);
    doc.text(
      `${BUSINESS.currency}${(item.price * item.qty).toLocaleString()}`,
      490,
      y
    );
    y += 18;
  });

  y += 8;
  doc.line(margin, y, 547, y);
  y += 20;

  // Totals
  doc.setFont("helvetica", "normal");
  doc.text("Subtotal", 420, y);
  doc.text(`${BUSINESS.currency}${order.subtotal.toLocaleString()}`, 490, y);
  y += 18;
  doc.text("Delivery fee", 420, y);
  doc.text(`${BUSINESS.currency}${order.deliveryFee.toLocaleString()}`, 490, y);
  y += 18;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Total", 420, y);
  doc.text(`${BUSINESS.currency}${order.total.toLocaleString()}`, 490, y);
  y += 36;

  // Footer note
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(120, 120, 120);
  doc.text(
    "This order was placed via the Seoul Treats NG website and is awaiting confirmation on WhatsApp.",
    margin,
    y,
    { maxWidth: 499 }
  );
  y += 14;
  doc.text(`Track this order anytime using ID: ${order.trackingId}`, margin, y);

  return doc.output("blob");
}

export function downloadOrderPdf(order) {
  const blob = generateOrderPdf(order);
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `SeoulTreatsNG-${order.trackingId}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
