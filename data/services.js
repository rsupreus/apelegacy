/*
 * The services shown on the home page. Edit, add or remove entries here;
 * the page updates itself.
 *
 * picture: "full"     trailer filled with freight
 *          "partial"  trailer with some freight
 *          "long"     long route
 *          "local"    short route with several stops
 *          "repeat"   out-and-back route
 */
window.SERVICES = [
  {
    name: "Full truckload",
    text: "Your freight has the whole trailer and goes from pickup to delivery.",
    picture: "full"
  },
  {
    name: "Partial load",
    text: "For shipments too big for a parcel carrier but too small to fill a trailer.",
    picture: "partial"
  },
  {
    name: "Long haul",
    text: "Freight that crosses state lines and spends days on the highway.",
    picture: "long"
  },
  {
    name: "Regional and local",
    text: "Shorter runs between nearby cities, warehouses and job sites.",
    picture: "local"
  },
  {
    name: "Dedicated runs",
    text: "The same route on a regular schedule, for businesses that ship every week.",
    picture: "repeat"
  }
];
