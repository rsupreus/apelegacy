/*
 * The entries on the credentials page. Put the real information between the
 * quotes after "value". An entry with an empty value shows "To be added".
 * Entries and groups can be added, renamed or removed.
 *
 * Example:  value: "Policy 12345, Example Insurance Co., expires 01/31/2030"
 */
window.CREDENTIALS = [
  {
    group: "Operating authority",
    items: [
      { name: "USDOT number", note: "Federal registration for commercial carriers", value: "" },
      { name: "MC number", note: "Federal authority to haul freight for hire between states", value: "" }
    ]
  },
  {
    group: "Insurance",
    items: [
      { name: "Auto liability", note: "Insurer, coverage amount and expiration date", value: "" },
      { name: "Cargo", note: "Insurer, coverage amount and expiration date", value: "" }
    ]
  },
  {
    group: "Business",
    items: [
      { name: "Business license", note: "State, license number and expiration date", value: "" }
    ]
  }
];
