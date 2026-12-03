// Засварын цаг захиалгыг localStorage-д хадгалах service
const BOOKING_KEY = "priusfix-bookings";

export function getBookings() {
  try {
    return JSON.parse(localStorage.getItem(BOOKING_KEY)) || [];
  } catch {
    return [];
  }
}

export function saveBooking(booking) {
  const list = getBookings();
  const id = `BK-${booking.date.replaceAll("-", "")}-${String(list.length + 1).padStart(3, "0")}`;
  list.push({ id, createdAt: new Date().toISOString(), ...booking });
  localStorage.setItem(BOOKING_KEY, JSON.stringify(list));
  return id;
}

export function cancelBooking(id) {
  localStorage.setItem(BOOKING_KEY, JSON.stringify(getBookings().filter((b) => b.id !== id)));
}

// Тухайн өдөр аль хэдийн захиалагдсан цагууд
export const takenSlots = (date) => getBookings().filter((b) => b.date === date).map((b) => b.time);

// Ажлын цагаас цагийн хуваарь үүсгэх: 09:00, 10:00 ...
export function buildSlots({ open, close, step }) {
  const toMin = (s) => Number(s.slice(0, 2)) * 60 + Number(s.slice(3));
  const slots = [];
  for (let m = toMin(open); m + step <= toMin(close); m += step) {
    slots.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  }
  return slots;
}
