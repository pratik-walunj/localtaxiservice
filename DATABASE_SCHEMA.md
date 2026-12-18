# Database schema

PostgreSQL, managed with Prisma 7. The source of truth is [prisma/schema.prisma](prisma/schema.prisma), with migrations in [prisma/migrations](prisma/migrations). The generated client is written to `src/generated/prisma` (git-ignored; created by `npm install`).

All IDs are `cuid()` strings. Monetary values are `Decimal` (never floats). Every model has `createdAt` and most have `updatedAt`.

## Overview

```
Country 1─* State 1─* City *─1 Country
                       │ ├─* Airport
                       │ ├─* RailwayStation
                       │ ├── canonicalCity (self, alias → canonical)
                       │ └─* Faq (scope CITY)
City 1─* Route (fromCity) / Route (toCity)
Route 1─* RoutePrice *─1 VehicleCategory
VehicleCategory 1─* Vehicle 1─* Booking
Customer 1─* Enquiry 1─* EnquiryStatusLog
Enquiry 1─0..1 Booking *─1 Customer
Enquiry *─0..1 Route, *─0..1 VehicleCategory
Service, Testimonial, Faq, ContentPage, SeoEntry, SiteSettings (singleton), AdminUser
```

## Geography

| Model | Purpose | Key fields |
| --- | --- | --- |
| **Country** | India, Nepal | `code` (ISO alpha-2, unique), `slug` |
| **State** | States and Nepal provinces | `countryId`, `slug` |
| **City** | Every pickup/drop location: cities, pilgrimage sites, hill stations, border towns | `slug` (unique, used in `/taxi-service/[slug]`), `aliases[]` (search synonyms, e.g. "Allahabad"), `kind` (LocationKind), `canonicalCityId`, `isFeatured`, `isNepalGateway`, editorial fields (`intro`, `localServices`, `travelTips[]`, `attractions[]`), SEO fields |
| **Airport** | Airports linked to a city | `iataCode` (left blank when unverified), `cityId` |
| **RailwayStation** | Stations linked to a city | `code`, `cityId` |
| **Route** | A from→to pair shown as a route page | unique (`fromCityId`, `toCityId`), `slug`, `distanceKm`, `durationText`, `isCrossBorder`, `borderCrossing`, `highlights[]`, `isPopular` |

**Aliases vs duplicates**
- A *spelling* alternative (Allahabad ↔ Prayagraj) is a string in `City.aliases`. Location search matches it, and enquiries are linked to the canonical city.
- An alias *page* that should exist as a URL but redirect (Gurgaon → Gurugram, New Delhi → Delhi) is a separate `City` row with `canonicalCityId` set. Its URL returns a permanent redirect (308) to the canonical page, and it is excluded from the sitemap.
- Two genuinely different places with the same name get distinct slugs, e.g. `bharatpur` (Rajasthan) and `bharatpur-nepal`, or `dwarka-delhi` and `dwarka-gujarat`.

## Fleet and pricing

| Model | Purpose | Key fields |
| --- | --- | --- |
| **VehicleCategory** | The 18 public vehicle types (Sedan, Innova Crysta, 12-seater Tempo Traveller…) | `group` (CAR/PREMIUM/VAN/BUS), `bodyStyle`, `seatsMin`/`seatsMax`, `acType`, `features[]`, `exampleModels[]`, `startingPrice` + `priceVerified` |
| **Vehicle** | Actual vehicles the business operates or partners with | `registrationNo` (unique), `categoryId`, `seats`, `nepalPermitEligible`, `showOnWebsite` |
| **RoutePrice** | Configurable fares | `routeId` (null means a general rate for the category), `vehicleCategoryId`, optional `journeyType`, `pricingType` (PER_KM / FIXED), `fixedFare`, `perKmRate`, `minKmPerDay`, `driverAllowancePerDay`, toll/parking/state-tax *included* flags and charges, `crossBorderCharges`, `currency`, `isVerified`, `isActive` |

**Price display rule:** the public site shows a `RoutePrice` only when `isVerified AND isActive`, and a category's `startingPrice` only when `priceVerified`. Otherwise it shows "Fare on request".

## Content

| Model | Purpose |
| --- | --- |
| **Service** | The 14 services (local taxi, outstation, airport transfer, India–Nepal taxi…) with `/services/[slug]` pages |
| **Testimonial** | Real customer reviews only. Hidden unless `isPublished`. None are seeded. |
| **Faq** | `scope` GLOBAL / CITY / ROUTE / SERVICE / NEPAL, plus optional `cityId`, `routeId` and `serviceId` |
| **ContentPage** | Legal and other static pages by `slug` (privacy-policy, terms-and-conditions, cancellation-policy) |
| **SeoEntry** | Per-path overrides: `path` (unique), title, description, OG image, `noIndex` |
| **SiteSettings** | Singleton (`id = "default"`): business name, phone, WhatsApp, emails, address, geo, hours, hero and Nepal texts, announcement, social links, `showLocalBusinessSchema` |

## Operations

| Model | Purpose | Key fields |
| --- | --- | --- |
| **Customer** | One row per mobile number; created or updated on each enquiry | `mobile` (unique, normalised E.164-style, e.g. `+919876543210`), `whatsapp`, `email`, `notes` |
| **Enquiry** | Every booking request from the website | `reference` (unique, e.g. `LTS-261217-K7QX9`), a snapshot of the customer's name and phone, trip fields (`journeyType`, `pickupLocation`, `dropLocation`, `pickupDate` (date), `pickupTime` ("HH:MM", IST), `returnDate`, `passengers`), `vehicleCategoryId` / `vehiclePreference`, matched `routeId`, `status`, `quotedAmount`, `followUpAt`, `adminNotes`, attribution (`sourcePath`, `utm*`), `notifiedAt` |
| **EnquiryStatusLog** | Audit trail of status changes and notes | `fromStatus`, `toStatus`, `note`, `changedBy` |
| **Booking** | Created manually by staff from an enquiry after availability is confirmed | `reference` (`BKG-…`), `enquiryId` (unique), `customerId`, `vehicleId`, `pickupAt` (timestamp), driver details, `agreedFare`, `advancePaid` (a record only; no payment processing), `status` |
| **AdminUser** | Admin panel accounts | `email` (unique), `passwordHash` (bcrypt), `role` (OWNER / STAFF), `isActive`, `lastLoginAt` |

## Enums

| Enum | Values |
| --- | --- |
| JourneyType | LOCAL, ONE_WAY, ROUND_TRIP, AIRPORT_TRANSFER, RAILWAY_TRANSFER, OUTSTATION, NEPAL_TRAVEL |
| EnquiryStatus | NEW → CONTACTED → QUOTATION_SENT → FOLLOW_UP → CONFIRMED → COMPLETED, or CANCELLED |
| BookingStatus | SCHEDULED, IN_PROGRESS, COMPLETED, CANCELLED |
| LocationKind | CITY, PILGRIMAGE, HILL_STATION, HERITAGE, BORDER_TOWN, TRANSIT_HUB |
| VehicleGroup | CAR, PREMIUM, VAN, BUS |
| BodyStyle | HATCHBACK, SEDAN, SUV, MUV, VAN, MINIBUS, BUS |
| AcType | AC, NON_AC, BOTH |
| PricingType | PER_KM, FIXED |
| FaqScope | GLOBAL, CITY, ROUTE, SERVICE, NEPAL |
| AdminRole | OWNER, STAFF |

## Time zones

- `pickupDate`, `returnDate`: `@db.Date`, i.e. calendar dates with no time zone.
- `pickupTime`: a string in IST.
- `Booking.pickupAt` and `Enquiry.followUpAt`: real timestamps. The admin enters them in IST, they are stored in UTC, and they are displayed in IST.

## Deletion behaviour

- Deleting a Country that still has states or cities is blocked (`Restrict`). Deleting a State sets `stateId` to null on its cities.
- **Deleting a City cascades**: its airports, railway stations, city FAQs and every route from or to it (with those routes' prices and FAQs) are deleted too. Past enquiries keep their text but lose the route link. **Prefer unticking *Active*** to remove a city from the site.
- Deleting a Route deletes its RoutePrices and route FAQs.
- Deleting a VehicleCategory is blocked while Vehicles belong to it. Otherwise it deletes the category's prices, and enquiries keep their free-text preference.
- Customers with enquiries or bookings cannot be deleted. Deleting an Enquiry deletes its status log and sets the Booking's `enquiryId` to null.

## Seeding

`npm run db:seed` runs [prisma/seed.ts](prisma/seed.ts) with data from `prisma/seed-data/`. Every write is an upsert with an empty `update`, so re-running the seed adds missing rows but **never overwrites edits made in admin**. The first OWNER admin is created from `ADMIN_EMAIL` / `ADMIN_PASSWORD` if that email does not exist yet.
