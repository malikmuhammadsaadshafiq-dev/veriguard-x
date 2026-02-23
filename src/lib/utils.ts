export function createErrorResponse(error: string, code: string): { error: string; code: string } {
  return { error, code };
}

export function validateEnv(key: string): string {
  const value = process.env[key];
  if (!value || value.length === 0) {
    throw new Error(`Missing environment variable: ${key}`);
  }
  return value;
}

export function formatDate(d: Date | string | number): string {
  const date = new Date(d);
  if (isNaN(date.getTime())) {
    throw new Error("Invalid date input");
  }
  return date.toISOString();
}

export function generateId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}