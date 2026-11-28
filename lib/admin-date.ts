const date = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Tashkent" });
export const dateLabel = (value?: string | null) => value ? date.format(new Date(value)) : "—";
