// Look-alikes that must NOT alert: names with no value, env reads, empty strings.
let apiKey;
const secretKey = process.env.SECRET_KEY;
export const config = { apiKey: "", password: undefined };
export const label = "Enter your password below";
export { apiKey, secretKey };
