// Country list with calling code and the expected phone-number length (digits without the code).
export interface Country {
  code: string;
  name: string;
  dial: string;
  min: number;
  max: number;
}

export const COUNTRIES: Country[] = [
  { code: "AU", name: "Australia", dial: "+61", min: 9, max: 9 },
  { code: "BD", name: "Bangladesh", dial: "+880", min: 10, max: 10 },
  { code: "BR", name: "Brazil", dial: "+55", min: 10, max: 11 },
  { code: "CA", name: "Canada", dial: "+1", min: 10, max: 10 },
  { code: "CN", name: "China", dial: "+86", min: 11, max: 11 },
  { code: "EG", name: "Egypt", dial: "+20", min: 10, max: 10 },
  { code: "FR", name: "France", dial: "+33", min: 9, max: 9 },
  { code: "DE", name: "Germany", dial: "+49", min: 10, max: 11 },
  { code: "HK", name: "Hong Kong", dial: "+852", min: 8, max: 8 },
  { code: "IN", name: "India", dial: "+91", min: 10, max: 10 },
  { code: "ID", name: "Indonesia", dial: "+62", min: 9, max: 12 },
  { code: "IE", name: "Ireland", dial: "+353", min: 9, max: 9 },
  { code: "IT", name: "Italy", dial: "+39", min: 9, max: 11 },
  { code: "JP", name: "Japan", dial: "+81", min: 9, max: 10 },
  { code: "MY", name: "Malaysia", dial: "+60", min: 9, max: 10 },
  { code: "MX", name: "Mexico", dial: "+52", min: 10, max: 10 },
  { code: "NP", name: "Nepal", dial: "+977", min: 10, max: 10 },
  { code: "NL", name: "Netherlands", dial: "+31", min: 9, max: 9 },
  { code: "NZ", name: "New Zealand", dial: "+64", min: 8, max: 10 },
  { code: "NG", name: "Nigeria", dial: "+234", min: 10, max: 10 },
  { code: "PK", name: "Pakistan", dial: "+92", min: 10, max: 10 },
  { code: "PH", name: "Philippines", dial: "+63", min: 10, max: 10 },
  { code: "RU", name: "Russia", dial: "+7", min: 10, max: 10 },
  { code: "SA", name: "Saudi Arabia", dial: "+966", min: 9, max: 9 },
  { code: "SG", name: "Singapore", dial: "+65", min: 8, max: 8 },
  { code: "ZA", name: "South Africa", dial: "+27", min: 9, max: 9 },
  { code: "KR", name: "South Korea", dial: "+82", min: 9, max: 10 },
  { code: "ES", name: "Spain", dial: "+34", min: 9, max: 9 },
  { code: "LK", name: "Sri Lanka", dial: "+94", min: 9, max: 9 },
  { code: "SE", name: "Sweden", dial: "+46", min: 7, max: 10 },
  { code: "TW", name: "Taiwan", dial: "+886", min: 9, max: 9 },
  { code: "TH", name: "Thailand", dial: "+66", min: 9, max: 9 },
  { code: "TR", name: "Turkey", dial: "+90", min: 10, max: 10 },
  { code: "AE", name: "United Arab Emirates", dial: "+971", min: 9, max: 9 },
  { code: "GB", name: "United Kingdom", dial: "+44", min: 10, max: 10 },
  { code: "US", name: "United States", dial: "+1", min: 10, max: 10 },
  { code: "VN", name: "Vietnam", dial: "+84", min: 9, max: 10 },
];

export const findCountry = (name: string) => COUNTRIES.find((c) => c.name === name);
