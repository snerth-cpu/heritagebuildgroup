import type { ServiceSlug } from "@/lib/services";

export type ServicePoint = { title: string; copy: string };

export type ServiceSectionContent = {
  benefitsTitle: string;
  benefitsIntro: string;
  benefits: ServicePoint[];
  optionsTitle: string;
  optionsIntro: string;
  options: ServicePoint[];
  workKicker: string;
  workTitle: string;
  workIntro: string;
  whyIntro: string;
  processTitle: string;
  processSteps: readonly [string, string, string][];
  financingContext: string;
};

const INSTALL_CLOSE =
  "HBG is the installation contractor. We source the materials for the job and install them—we do not sell panels or roofing for you to install yourself.";

export const serviceSections: Record<ServiceSlug, ServiceSectionContent> = {
  "metal-roofing": {
    benefitsTitle: "A ROOF PLANNED FOR THE BUILDING.",
    benefitsIntro:
      "A metal roof should look finished at the eaves, valleys, and walls—not just covered. HBG installs the system as one project for homes, garages, barns, and commercial buildings.",
    benefits: [
      {
        title: "Installed as one system",
        copy: "Panels, trim, and flashing are scoped together so edges and penetrations belong to the same job.",
      },
      {
        title: "Exposed fastener on homes",
        copy: "Exposed-fastener metal is one of the main roofs we install on houses. Standing seam is the concealed-fastener option when that line fits the home.",
      },
      {
        title: "Homes and working buildings",
        copy: "The same crew standard applies to a house, a garage, a barn, or a commercial roof.",
      },
      {
        title: "Replacement or new construction",
        copy: "We replace existing roofs and install metal roofing on new buildings. The written estimate states which one you are getting.",
      },
    ],
    optionsTitle: "ROOF SYSTEMS WE INSTALL.",
    optionsIntro:
      "Profiles and colors are selected for the project. We do not publish a catalog of materials for sale without installation.",
    options: [
      {
        title: "Exposed-fastener metal",
        copy: "A primary residential metal roof. We install it on houses across Western Pennsylvania and Northeast Ohio, and on garages, barns, and commercial buildings. Fasteners stay visible. Trim and flashing are part of the job.",
      },
      {
        title: "Standing seam",
        copy: "Concealed fasteners and a clean line, for homes and commercial roofs when that finish is the right fit.",
      },
      {
        title: "Roof replacement",
        copy: "Tear-off, decking conditions, and weather protection are discussed before work starts and written into the estimate.",
      },
      {
        title: "Coordinated exteriors",
        copy: "When the walls are part of the same project, metal roofing and metal siding are planned together.",
      },
    ],
    workKicker: "COMPLETED WORK",
    workTitle: "METAL ROOFS WE HAVE INSTALLED.",
    workIntro:
      "These are HBG project photos: a standing seam install on a board-and-batten barn, and metal roofing on a completed commercial exterior. They are not stock images.",
    whyIntro: `A metal roof is only as good as the installation. ${INSTALL_CLOSE} Experienced Amish craftsmanship supports that work, with professional project management from the estimate through completion.`,
    processTitle: "HOW A METAL ROOF IS INSTALLED.",
    processSteps: [
      ["01", "Review the roof", "Share the building, ZIP code, and photos. We look at the roof shape and what the project needs."],
      ["02", "Written estimate", "You receive the system, scope, and price in writing before any work is scheduled."],
      ["03", "Prepare and install", "The crew installs the roof, including flashing and trim that are part of the written scope."],
      ["04", "Walk the finish", "Edges, penetrations, and transitions are checked before we call the roof complete."],
    ],
    financingContext: "a metal roof",
  },
  "metal-siding": {
    benefitsTitle: "A FINISHED WALL, NOT A STACK OF PANELS.",
    benefitsIntro:
      "HBG Construction specializes in professional metal siding installation, providing a complete solution from material sourcing through installation. The wall is judged by the openings, corners, and trim—not only the field panels.",
    benefits: [
      {
        title: "One contractor for the wall",
        copy: "We source the siding for your project and install it, including corners, openings, and trim.",
      },
      {
        title: "A cleaner exterior",
        copy: "Metal siding gives homes, barns, and commercial walls a durable finish with straight, consistent lines.",
      },
      {
        title: "Detailed at every opening",
        copy: "Windows, doors, and corners are planned so the wall reads as one system.",
      },
      {
        title: "Replacement or new work",
        copy: "We re-side existing buildings and install metal siding on new construction. A new pole building is scoped separately.",
      },
    ],
    optionsTitle: "SIDING STYLES AND INSTALLATION OPTIONS.",
    optionsIntro:
      "The profile is chosen for the building. HBG installs the siding—we do not sell metal panels as a materials-only order.",
    options: [
      {
        title: "Board-and-batten",
        copy: "Vertical metal with a residential or barn profile. Our documented barn project used black board-and-batten.",
      },
      {
        title: "Commercial and agricultural panels",
        copy: "Larger wall surfaces planned for a consistent finish on shops, barns, and commercial buildings.",
      },
      {
        title: "Siding replacement",
        copy: "Tired wood, older metal, or damaged walls replaced and finished at the openings you already have.",
      },
      {
        title: "With roofing, when it helps",
        copy: "Walls and roof can be one exterior project. See metal roofing when the roof is part of the scope.",
      },
    ],
    workKicker: "COMPLETED WORK",
    workTitle: "METAL SIDING WE HAVE INSTALLED.",
    workIntro:
      "The barn photos are from one HBG project: weathered red siding replaced with black board-and-batten. The wide exterior is a completed commercial metal wall and roof, also by HBG.",
    whyIntro: `Metal siding fails at the details when it is treated like a material sale. ${INSTALL_CLOSE} Amish craftsmanship is part of how the crews work, backed by clear communication and a written scope.`,
    processTitle: "HOW METAL SIDING IS INSTALLED.",
    processSteps: [
      ["01", "Look at the walls", "Tell us the building type, ZIP code, and whether this is replacement or new construction."],
      ["02", "Written estimate", "Profile, openings, trim, and price are written down before work starts."],
      ["03", "Install the wall", "Panels go on with corners, windows, doors, and trim finished as one system."],
      ["04", "Review the exterior", "We walk the finished walls with you before the project is closed."],
    ],
    financingContext: "metal siding",
  },
  "barn-siding": {
    benefitsTitle: "A NEW EXTERIOR ON THE BARN YOU HAVE.",
    benefitsIntro:
      "Barn siding replacement updates an existing barn. It is not a new pole building, and it is not a materials package for someone else to hang.",
    benefits: [
      {
        title: "Built for an existing barn",
        copy: "We work with the structure, openings, and layout you already use.",
      },
      {
        title: "A durable metal exterior",
        copy: "Metal siding replaces weathered walls and gives the barn a consistent finish.",
      },
      {
        title: "Openings stay usable",
        copy: "Doors, windows, and corners are finished so the barn still works the way you need it to.",
      },
      {
        title: "Separate from new construction",
        copy: "A new post-frame building is estimated on the pole buildings page, not as a siding replacement.",
      },
    ],
    optionsTitle: "BARN SIDING OPTIONS.",
    optionsIntro:
      "Our documented barn used black board-and-batten metal siding. Other profiles are discussed for your barn and written into the estimate. We install the siding.",
    options: [
      {
        title: "Board-and-batten metal",
        copy: "The finish on our published barn project: vertical metal with a clean, dark exterior.",
      },
      {
        title: "Wall replacement",
        copy: "Tired siding comes off or is covered according to the scope, then new metal is installed.",
      },
      {
        title: "Trim and openings",
        copy: "Corners, doors, and windows are part of the wall, not an afterthought.",
      },
      {
        title: "Roof, only if you need it",
        copy: "Barn roofing is a separate scope. We can estimate metal roofing with the walls when both need work.",
      },
    ],
    workKicker: "COMPLETED WORK",
    workTitle: "AN EXISTING BARN, RE-SIDED.",
    workIntro:
      "Same barn, photographed before and after. This is siding replacement on a building the owner already had.",
    whyIntro: `Re-siding a barn takes judgment around old openings and framing. ${INSTALL_CLOSE} The craftsmanship is there; the project is still managed with a written estimate and one point of contact.`,
    processTitle: "HOW BARN SIDING REPLACEMENT WORKS.",
    processSteps: [
      ["01", "See the barn", "Share photos, the ZIP code, and how you use the building."],
      ["02", "Write the scope", "We state what is replaced, what finish is installed, and what it costs."],
      ["03", "Install the siding", "The crew works the walls, openings, and trim in the written scope."],
      ["04", "Leave it finished", "You get a completed exterior, not a pile of panels."],
    ],
    financingContext: "barn siding",
  },
  "pole-buildings": {
    benefitsTitle: "A BUILDING PLANNED AROUND HOW YOU USE IT.",
    benefitsIntro:
      "HBG builds new pole buildings for barns, shops, storage, and light-commercial use. A complete kit can be part of that construction. We are the builder, not a kit counter.",
    benefits: [
      {
        title: "Construction, not a drop-off",
        copy: "The estimate covers the post-frame building we construct. Optional items are included only when they are written in.",
      },
      {
        title: "Sized to the work",
        copy: "Doors, height, and layout are planned around equipment, storage, or shop use.",
      },
      {
        title: "A finished exterior",
        copy: "Roof and wall finishes are part of the building scope, including metal when that is the right exterior.",
      },
      {
        title: "Clear about what is included",
        copy: "Nothing is implied as standard. If it is in the building, it is in the estimate.",
      },
    ],
    optionsTitle: "HOW A POLE BUILDING CAN BE SCOPED.",
    optionsIntro:
      "Layouts change with the site and the use. These are planning choices we estimate and build—not a menu of parts sold separately.",
    options: [
      {
        title: "Barns, shops, and storage",
        copy: "Post-frame buildings for agricultural, shop, and storage use on the property.",
      },
      {
        title: "Kit and construction together",
        copy: "When the project uses a complete building kit, HBG supplies that kit as part of building it.",
      },
      {
        title: "Doors, height, and finish",
        copy: "Openings and exterior finish are chosen for the work you do, then written into the scope.",
      },
      {
        title: "Not a barn re-side",
        copy: "Siding replacement on an existing barn is a different project. See barn siding for that work.",
      },
    ],
    workKicker: "COMPLETED WORK",
    workTitle: "A BOARD-AND-BATTEN POLE BUILDING.",
    workIntro:
      "This is an HBG photo of a black board-and-batten pole building with stone wainscoting and a garage door. It is the documented image we publish for this service.",
    whyIntro: `A pole building should be square, useful, and finished. ${INSTALL_CLOSE} Amish craftsmanship is part of the crew standard. Project management keeps the scope honest.`,
    processTitle: "HOW WE BUILD A POLE BUILDING.",
    processSteps: [
      ["01", "Define the use", "Tell us the size, doors, and ZIP code, and what the building needs to hold."],
      ["02", "Written estimate", "The kit, construction, openings, and finish are listed before you commit."],
      ["03", "Build the structure", "We construct the building in the scope you approved."],
      ["04", "Finish the exterior", "Roof, walls, and openings are completed to the written standard."],
    ],
    financingContext: "a pole building",
  },
  garages: {
    benefitsTitle: "A GARAGE THAT FITS THE WAY YOU PARK AND WORK.",
    benefitsIntro:
      "HBG builds detached garages for vehicles, storage, and shop space across Western Pennsylvania and Northeast Ohio. The building is constructed for you—we do not sell a garage package for self-install.",
    benefits: [
      {
        title: "Detached, on your lot",
        copy: "Size and placement are planned around the driveway, the vehicles, and how you approach the building.",
      },
      {
        title: "Parking, storage, or shop",
        copy: "Taller shop-style garages and wider doors are scoped when the garage is more than a parking bay.",
      },
      {
        title: "A durable exterior",
        copy: "Metal roofing or metal siding can be part of the garage when you want that finish.",
      },
      {
        title: "Distinct from a pole barn",
        copy: "Larger post-frame barns and kits are estimated as pole buildings. This page is the garage.",
      },
    ],
    optionsTitle: "GARAGE OPTIONS WE BUILD.",
    optionsIntro:
      "Door count, height, and exterior finish change the building. Each one is written into the estimate. We have not published a standalone garage project gallery; the photos below are completed HBG metal exteriors that show the finish standard.",
    options: [
      {
        title: "Vehicle bays",
        copy: "Detached garages sized for the cars, trucks, or equipment you need to park.",
      },
      {
        title: "Shop and storage height",
        copy: "Extra height and work space when the garage is also a shop.",
      },
      {
        title: "Doors",
        copy: "Door size is part of the building plan. Garage door units themselves are covered on the garage doors page.",
      },
      {
        title: "Metal roof or siding",
        copy: "Optional metal finishes, included only when they are in your estimate.",
      },
    ],
    workKicker: "RELATED HBG WORK",
    workTitle: "THE EXTERIOR STANDARD.",
    workIntro:
      "These photos are from completed HBG metal exterior projects, not a labeled garage build. They show the wall and roof finish we install when a garage includes metal.",
    whyIntro: `A garage is a building, not a product off a shelf. ${INSTALL_CLOSE} Craftsmanship shows up in the doors, the roof, and the way the building sits on the lot.`,
    processTitle: "HOW A DETACHED GARAGE IS BUILT.",
    processSteps: [
      ["01", "Plan the use", "Vehicles, storage, shop needs, and the ZIP code come first."],
      ["02", "Written estimate", "Size, doors, height, and exterior finish are priced in writing."],
      ["03", "Build", "We construct the detached garage in that scope."],
      ["04", "Finish", "Exterior and openings are completed before we hand the building over."],
    ],
    financingContext: "a detached garage",
  },
  "shingle-roofing": {
    benefitsTitle: "A SHINGLE ROOF SCOPED BEFORE TEAR-OFF.",
    benefitsIntro:
      "HBG installs and replaces asphalt shingle roofs on homes. The estimate covers the roof system we install, including the details where the roof meets walls and penetrations.",
    benefits: [
      {
        title: "Residential roofing",
        copy: "Asphalt shingle installation and replacement for houses, planned around the existing structure.",
      },
      {
        title: "Scope before the tear-off",
        copy: "Decking, underlayment, and flashing are discussed and written down before shingles come off.",
      },
      {
        title: "Edges and penetrations",
        copy: "Valleys, walls, and pipes are part of a proper roof, not extras discovered halfway through.",
      },
      {
        title: "Metal, when it fits better",
        copy: "If a metal roof is the better system for the building, that is a separate service with its own estimate.",
      },
    ],
    optionsTitle: "SHINGLE ROOFING OPTIONS.",
    optionsIntro:
      "We install the roof. Shingles are not sold as a material-only order. The photo on this page is representative of the finish, not an HBG project.",
    options: [
      {
        title: "Architectural and standard shingles",
        copy: "The shingle is chosen for the house and the weather. The specific product is named in your estimate.",
      },
      {
        title: "Full replacement",
        copy: "Tear-off, deck condition, and weather protection are part of the planning.",
      },
      {
        title: "New installation",
        copy: "Shingle roofing on new residential work, scoped with the rest of the exterior when needed.",
      },
      {
        title: "Flashing and ventilation details",
        copy: "Included as written in the estimate, following what that roof actually needs.",
      },
    ],
    workKicker: "FINISH REFERENCE",
    workTitle: "WHAT A SHINGLE ROOF LOOKS LIKE.",
    workIntro:
      "The image below is a representative photo of asphalt shingles, not a completed HBG project. We publish project photography only when it is our work.",
    whyIntro: `Shingle roofing is still craftsmanship: straight courses, sound flashing, and a roof that sheds water. ${INSTALL_CLOSE}`,
    processTitle: "HOW A SHINGLE ROOF IS INSTALLED.",
    processSteps: [
      ["01", "Review the house", "Photos, ZIP code, and the age of the current roof help us scope the visit."],
      ["02", "Written estimate", "Tear-off, underlayment, shingles, and flashing are listed before work starts."],
      ["03", "Install the roof", "The crew replaces or installs the shingle system in that scope."],
      ["04", "Check the details", "Edges, walls, and penetrations are reviewed before we finish."],
    ],
    financingContext: "a shingle roof",
  },
  "vinyl-siding": {
    benefitsTitle: "A RESIDENTIAL EXTERIOR, FINISHED CLEANLY.",
    benefitsIntro:
      "HBG installs and replaces vinyl siding on homes. Panels, corners, and openings are one installation—not a siding order for you to hang.",
    benefits: [
      {
        title: "Low-maintenance walls",
        copy: "Vinyl updates a house with a consistent exterior finish.",
      },
      {
        title: "Openings included",
        copy: "Windows, doors, corners, and trim are planned with the field panels.",
      },
      {
        title: "Replacement of tired siding",
        copy: "Existing vinyl or damaged walls can be replaced and finished against the trim you have.",
      },
      {
        title: "Other claddings, if they fit better",
        copy: "Fiber-cement and metal siding are separate services when the house calls for them.",
      },
    ],
    optionsTitle: "VINYL INSTALLATION OPTIONS.",
    optionsIntro:
      "Color and profile are selected for the house and named in the estimate. The photo is representative, not an HBG project.",
    options: [
      {
        title: "New vinyl siding",
        copy: "A full exterior installation scoped for the walls and the openings.",
      },
      {
        title: "Siding replacement",
        copy: "Removal or covering is stated in the estimate, along with how the new siding meets windows and doors.",
      },
      {
        title: "Trim and accessories",
        copy: "Corners, channels, and opening trim are part of the wall system we install.",
      },
      {
        title: "With windows or doors",
        copy: "When those openings are being replaced too, we can estimate them with the siding.",
      },
    ],
    workKicker: "FINISH REFERENCE",
    workTitle: "A REPRESENTATIVE VINYL EXTERIOR.",
    workIntro:
      "This photo shows the type of vinyl finish. It is not an HBG project. Completed HBG photography on this site is from our metal exterior work.",
    whyIntro: `Vinyl still has to be cut, leveled, and finished at every opening. ${INSTALL_CLOSE} The standard is the same: written scope, quality materials, and a crew that stays with the job.`,
    processTitle: "HOW VINYL SIDING IS INSTALLED.",
    processSteps: [
      ["01", "Review the house", "Share photos, the ZIP code, and whether this is new siding or a replacement."],
      ["02", "Written estimate", "Profile, color, openings, and price are written before installation."],
      ["03", "Install the walls", "Panels, corners, and trim go on as one system."],
      ["04", "Walk the exterior", "We review the finished walls with you."],
    ],
    financingContext: "vinyl siding",
  },
  "fiber-cement-siding": {
    benefitsTitle: "A CRISP, PAINTED EXTERIOR.",
    benefitsIntro:
      "HBG installs fiber-cement siding on homes. The boards, trim, and openings are installed as one wall system, following the scope in your estimate.",
    benefits: [
      {
        title: "A painted, architectural look",
        copy: "Fiber-cement gives a clean exterior line with a durable board.",
      },
      {
        title: "Trim that belongs with the wall",
        copy: "Corners, windows, and doors are planned with the siding, not patched afterward.",
      },
      {
        title: "Installed to the written scope",
        copy: "Fasteners, clearances, and the weather barrier are handled as specified for that project.",
      },
      {
        title: "Not vinyl, not metal",
        copy: "Those are different products and different pages. We will say which one fits the house.",
      },
    ],
    optionsTitle: "FIBER-CEMENT OPTIONS.",
    optionsIntro:
      "Lap and panel styles are chosen for the house. We install the siding; we do not sell fiber-cement boards alone. The photo is representative, not an HBG project.",
    options: [
      {
        title: "Lap siding",
        copy: "Horizontal boards for a traditional residential elevation.",
      },
      {
        title: "Panel styles",
        copy: "A broader board look when that profile suits the house.",
      },
      {
        title: "Trim packages",
        copy: "Corners and opening trim scoped with the siding.",
      },
      {
        title: "Replacement or new walls",
        copy: "Either is estimated from the house you have and the finish you want.",
      },
    ],
    workKicker: "FINISH REFERENCE",
    workTitle: "A REPRESENTATIVE FIBER-CEMENT EXTERIOR.",
    workIntro:
      "The image shows the type of fiber-cement finish. It is labeled as representative because it is not an HBG project photo.",
    whyIntro: `Fiber-cement rewards careful installation at cuts, clearances, and trim. ${INSTALL_CLOSE}`,
    processTitle: "HOW FIBER-CEMENT SIDING IS INSTALLED.",
    processSteps: [
      ["01", "Review the elevation", "Photos and the ZIP code tell us the wall conditions and the openings."],
      ["02", "Written estimate", "Style, trim, and price are set before installation."],
      ["03", "Install the siding", "Boards and trim go on to the written scope."],
      ["04", "Review the finish", "We walk the walls before the project is complete."],
    ],
    financingContext: "fiber-cement siding",
  },
  "window-replacement": {
    benefitsTitle: "WINDOWS THAT FIT THE OPENING AND THE HOUSE.",
    benefitsIntro:
      "HBG replaces exterior windows on homes. Each opening is measured, ordered, and installed—not sold as a window for you to set yourself.",
    benefits: [
      {
        title: "Sized to the opening",
        copy: "Style and operation are confirmed before anything is ordered.",
      },
      {
        title: "A finished exterior",
        copy: "Trim and exterior seals are part of a replacement that looks complete from the curb.",
      },
      {
        title: "A few windows or the whole house",
        copy: "The count is yours. The estimate lists every opening.",
      },
      {
        title: "Comfort you can see",
        copy: "Replacement addresses drafts, fogged glass, and hardware that no longer works.",
      },
    ],
    optionsTitle: "WINDOW REPLACEMENT OPTIONS.",
    optionsIntro:
      "Operation, finish, and exterior trim are chosen per opening and written into the estimate. The photo is representative, not an HBG project.",
    options: [
      {
        title: "Style and operation",
        copy: "Double-hung and other common residential operations, specified for each opening.",
      },
      {
        title: "Exterior finish",
        copy: "Color and trim planned so the window belongs on the house.",
      },
      {
        title: "With siding or doors",
        copy: "Windows can be estimated with vinyl, fiber-cement, or exterior door replacement.",
      },
      {
        title: "Full-home or partial",
        copy: "Replace the windows that need it, or all of them, in one written scope.",
      },
    ],
    workKicker: "FINISH REFERENCE",
    workTitle: "A REPRESENTATIVE WINDOW EXTERIOR.",
    workIntro:
      "This photo shows replacement windows on a home. It is not an HBG project. We do not present stock photography as our work.",
    whyIntro: `A window replacement is a fit-and-finish job. ${INSTALL_CLOSE} You get a written list of openings and one person to call until they are done.`,
    processTitle: "HOW WINDOW REPLACEMENT WORKS.",
    processSteps: [
      ["01", "Count the openings", "Share how many windows, the ZIP code, and photos of the existing units."],
      ["02", "Measure and estimate", "Styles and the install scope, including exterior finish, go in writing."],
      ["03", "Install", "Existing units come out and the new windows are set, sealed, and trimmed."],
      ["04", "Check operation", "Each window is reviewed before we leave the job."],
    ],
    financingContext: "window replacement",
  },
  "door-replacement": {
    benefitsTitle: "AN ENTRY DOOR THAT SEALS AND LOOKS FINISHED.",
    benefitsIntro:
      "HBG replaces exterior entry doors on homes. The door is measured, installed, and finished against the trim. We do not sell doors without installation.",
    benefits: [
      {
        title: "Fit to the opening",
        copy: "The new door is scoped for the opening you have, including sidelights when you want them.",
      },
      {
        title: "Weather seal",
        copy: "A replacement should close square and seal against the exterior.",
      },
      {
        title: "Curb appearance",
        copy: "Style and finish are chosen for the house, then installed so the entry looks complete.",
      },
      {
        title: "Separate from garage doors",
        copy: "Garage door units are their own service. This page is the entry door.",
      },
    ],
    optionsTitle: "ENTRY DOOR OPTIONS.",
    optionsIntro:
      "Style, glass, and hardware expectations are written into the estimate. The photo is representative, not an HBG project.",
    options: [
      {
        title: "Entry door replacement",
        copy: "Removal of the existing unit and installation of the new door.",
      },
      {
        title: "Sidelights",
        copy: "Included when the opening and the estimate call for them.",
      },
      {
        title: "Exterior finish",
        copy: "Trim and sealing at the exterior, so the door meets the wall cleanly.",
      },
      {
        title: "With windows",
        copy: "Doors and windows can be one visit when both are in the estimate.",
      },
    ],
    workKicker: "FINISH REFERENCE",
    workTitle: "A REPRESENTATIVE ENTRY DOOR.",
    workIntro:
      "The photo shows an exterior entry door. It is representative and is not a documented HBG project.",
    whyIntro: `An entry door is a small opening with a high standard: square, sealed, and finished. ${INSTALL_CLOSE}`,
    processTitle: "HOW AN EXTERIOR DOOR IS REPLACED.",
    processSteps: [
      ["01", "See the opening", "Photos of the existing door and the ZIP code are enough to start."],
      ["02", "Written estimate", "Style, glass, hardware expectations, and price are written down."],
      ["03", "Install the door", "The old unit comes out. The new door is set and sealed."],
      ["04", "Check the close", "Operation, seal, and exterior trim are reviewed before we finish."],
    ],
    financingContext: "an exterior door",
  },
  "garage-doors": {
    benefitsTitle: "A DOOR SIZED TO THE OPENING.",
    benefitsIntro:
      "HBG installs and replaces garage doors on homes and detached garages. This is the door unit, installed. A new garage building is a different project.",
    benefits: [
      {
        title: "Fit and operation",
        copy: "The door, track, and hardware are planned for the opening and for daily use.",
      },
      {
        title: "Single or double",
        copy: "The size follows the bay. It is written into the estimate.",
      },
      {
        title: "Insulation, when specified",
        copy: "Insulated doors are included only when they are part of the written scope.",
      },
      {
        title: "Not a new garage",
        copy: "Need the building itself? Detached garage construction is on the garages page.",
      },
    ],
    optionsTitle: "GARAGE DOOR OPTIONS.",
    optionsIntro:
      "Style and insulation are selected for the opening. We install the door. The photo is representative, not an HBG project.",
    options: [
      {
        title: "New installation",
        copy: "A door installed in an opening that is ready for it.",
      },
      {
        title: "Replacement",
        copy: "The existing door comes out and a new one is installed in that opening.",
      },
      {
        title: "Opener coordination",
        copy: "Included when the estimate says the opener is part of the job.",
      },
      {
        title: "With a new garage",
        copy: "If we are building the garage, the door can be part of that building estimate instead.",
      },
    ],
    workKicker: "FINISH REFERENCE",
    workTitle: "A REPRESENTATIVE GARAGE DOOR.",
    workIntro:
      "This image shows a residential garage door. It is not an HBG project photo. We label it so it is not mistaken for our work.",
    whyIntro: `A garage door has to fit, run, and look finished. ${INSTALL_CLOSE}`,
    processTitle: "HOW A GARAGE DOOR IS INSTALLED.",
    processSteps: [
      ["01", "Measure the opening", "Width, height, and how you use the garage come first."],
      ["02", "Written estimate", "Door style, insulation, and any opener work are priced in writing."],
      ["03", "Install", "The door, track, and hardware in the scope are installed."],
      ["04", "Run the door", "We check operation before the job is complete."],
    ],
    financingContext: "a garage door",
  },
};
