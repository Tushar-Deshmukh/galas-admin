import moment from "moment";

export const formatDate = (dateString: string | null | undefined) => {
  if (!dateString) return "-";
  return moment(dateString).format("DD MMM YYYY, hh:mm A");
};

export function truncateEmail(
  email: string,
  maxUserLength = 8
): string {
  if (!email.includes("@")) return email;

  const [user, domain] = email.split("@");

  if (user.length <= maxUserLength) {
    return email;
  }

  return `${user.slice(0, maxUserLength)}…@${domain}`;
}