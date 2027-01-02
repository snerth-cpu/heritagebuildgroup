import { estimateHrefForService, type ServiceFaq, type ServiceSlug } from "@/lib/services";

export type CopyRun = string | { href: string; text: string };

export type StorySection = {
  id: string;
  heading: string;
  paragraphs: CopyRun[][];
};

export type ServiceStory = {
  title: string;
  /** Visible H1 when it should differ from the browser title. */
  heading?: string;
  description: string;
  intro: string | CopyRun[];
  sections: StorySection[];
  faqs: ServiceFaq[];
  secondParagraph?: string;
  /** When specified, replaces the standard service navigation. */
  links?: { href: string; text: string }[];
};

const area: CopyRun[] = [
  "We work across Western Pennsylvania and Northeast Ohio, including Pittsburgh, ",
  { href: "/service-areas/cranberry-township-pa", text: "Cranberry Township" },
  ", and Butler, Mercer, and Erie counties. The ",
  { href: "/service-areas", text: "service-area pages" },
  " list those places. If the job is in Ohio, put the ZIP code on the estimate and we'll tell you whether we can take it.",
];

const person: CopyRun[] = [
  "You'll have one person to call from the estimate through the job. We put the scope and the price in writing before we start. Photos of the whole building, and of the spots that worry you, help more than a long note.",
];

export type StorySlug = ServiceSlug | "additions" | "commercial" | "roof-repair" | "roof-replacement";

export const serviceStories: Record<StorySlug, ServiceStory> = {
  "metal-roofing": {
    title: "Metal Roofing in Pittsburgh, PA.",
    heading: "Metal Roofing in Pittsburgh, PA.",
    description:
      "HBG installs and replaces exposed-fastener and standing seam metal roofs in Greater Pittsburgh. Whether you're replacing an existing roof or wanting a metal roof on a new build, we can get you a free estimate.",
    intro: [
      "We install and replace exposed-fastener and standing seam metal roofs in ",
      { href: "/service-areas/pittsburgh-pa", text: "Greater Pittsburgh" },
      ".",
    ],
    sections: [
      {
        id: "metal-systems",
        heading: "Exposed-fastener and standing seam",
        paragraphs: [
          [
            "On an exposed-fastener roof, you can see the screws. On a standing seam roof, the seams hide them.",
          ],
        ],
      },
      {
        id: "metal-cost",
        heading: "What affects the cost of a metal roof?",
        paragraphs: [
          [
            "Hips, valleys, and dormers add labor. Roof pitch can also affect which panels are a good fit. Chimneys, vents, and the places where the roof meets a wall are part of what we look at too.",
          ],
          [
            "Exposed-fastener is usually the lower-cost option. The fasteners are color-matched to the roof, so they blend in. Standing seam costs more, because the panels cost more and take longer to install. It can go on a house, a garage, a barn, or a commercial building.",
          ],
          [
            "Whether the old roof stays or comes off depends on the condition of the roof and the system. When we install exposed-fastener metal over an existing roof, we put 1×4 furring strips down to level it. If the roof is uneven, we shim more before the new metal goes on.",
          ],
          [
            "A simple gable on a house is a different job from a barn, or from a commercial roof with equipment on it. If the walls need metal as well, ",
            { href: "/metal-siding", text: "metal siding" },
            " can be part of the same job. If you're comparing this with asphalt, the ",
            { href: "/shingle-roofing", text: "shingle roofing" },
            " page covers that option.",
          ],
          [
            "We also cover Western Pennsylvania and Northeast Ohio. If the job is in Ohio, include the ZIP so we can confirm we cover it.",
          ],
        ],
      },
    ],
    faqs: [
      {
        question: "Can you put a metal roof on a house?",
        answer: "Yes. We install exposed-fastener and standing seam metal roofs on homes.",
      },
      {
        question: "Do you replace an existing roof?",
        answer: "Yes. Whether the old roof stays or comes off depends on the condition of the roof and the system.",
      },
      {
        question: "Can the siding be part of the same job?",
        answer: "Yes, when the walls need it. We can include metal siding on the same estimate.",
      },
    ],
  },
  "shingle-roofing": {
    title: "Shingle Roofing and Roof Replacement",
    description:
      "Professional shingle roofing and roof replacement in Pittsburgh and Western PA. Explore architectural asphalt shingles and request a free estimate from HBG.",
    heading: "Pittsburgh Shingle Roofing Contractors",
    intro: [
      "We install and replace shingle roofs on homes in ",
      { href: "/service-areas/pittsburgh-pa", text: "Pittsburgh" },
      ", ",
      { href: "/service-areas/cranberry-township-pa", text: "Cranberry Township" },
      ", and across Western Pennsylvania. If you already know you want shingles, this page covers the roof, the shingle, and what a replacement involves.",
    ],
    sections: [
      {
        id: "shingle-roof-replacement",
        heading: "Shingle Roof Replacement in Pittsburgh",
        paragraphs: [
          [
            "Most of the shingle work we do is a full roof replacement. We plan the job around tear-off, the condition of the deck, and how the new roof will be finished at the edges, walls, and openings. A replacement is different from a repair. If only a few shingles are missing and the rest of the roof is sound, see ",
            { href: "/roof-repair", text: "shingle roof repair" },
            ".",
          ],
          [
            "We do this work in Pittsburgh and across Allegheny County and Butler County, including Cranberry Township, Wexford, Sewickley, and Butler.",
          ],
        ],
      },
      {
        id: "architectural-asphalt-shingles",
        heading: "Architectural Asphalt Shingle Installation",
        paragraphs: [
          [
            "We usually recommend architectural asphalt shingles. They give the roof more dimension, hold up better than basic three-tab shingles, and are a good value for most homeowners. The written estimate names the shingle and covers underlayment and flashing.",
          ],
          [
            "Shingle roof installation is planned around the existing roof structure, ventilation, and how the roof meets walls and trim. What comes off, what goes back on, and how edges and penetrations are finished are written up front.",
          ],
        ],
      },
      {
        id: "signs-you-need-a-new-roof",
        heading: "Signs You Need a New Roof",
        paragraphs: [
          [
            "If shingles are curling or cracking across the roof, or a leak keeps coming back, it is worth having the roof looked at. Widespread granule loss is another sign the shingles are wearing out.",
          ],
          [
            "If the damage is limited to one area and the rest of the roof is in good shape, a repair may be enough. Recurring leaks, curling, or cracking across the roof usually point to replacement.",
          ],
        ],
      },
      {
        id: "shingle-roof-replacement-cost",
        heading: "How Much Does a Shingle Roof Replacement Cost?",
        paragraphs: [
          [
            "We do not publish a flat price, because the roof decides the number. Size, pitch, hips, valleys, and dormers change the labor. Chimneys, vents, and the places where the roof meets a wall are part of what we look at too.",
          ],
          [
            "Tear-off, how many layers are already on the roof, and the condition of the deck also affect the estimate. We will not promise the deck is fine until we can see it. If the wood is soft, that repair belongs in the scope before new shingles go on. Photos of the whole roof, and of the spots that worry you, help more than a long note.",
          ],
        ],
      },
      {
        id: "roof-replacement-process",
        heading: "Our Roof Replacement Process",
        paragraphs: [
          [
            "You send the property address, what you are seeing, and photos if you have them. We look at the roof and put the scope and the price in writing before we start. You will have one person to call from the estimate through the job.",
          ],
          [
            "On a replacement, the old roofing comes off where the scope says it should, the deck is checked, and the new shingle roof goes on. Weather protection during the job is part of that plan.",
          ],
        ],
      },
      {
        id: "shingle-vs-metal",
        heading: "Shingle Roofing vs. Metal Roofing",
        paragraphs: [
          [
            "Shingles are a familiar choice on many homes, and damaged shingles can sometimes be replaced without replacing the entire roof. ",
            { href: "/metal-roofing", text: "Metal roofing" },
            " is a different system. We install and replace exposed-fastener and standing seam metal roofs.",
          ],
          [
            "If you have not decided between shingles and metal, start with ",
            { href: "/roof-replacement", text: "roof replacement" },
            ". That page compares the materials. This page stays focused on shingle roofing.",
          ],
        ],
      },
      {
        id: "why-choose-hbg",
        heading: "Why Choose HBG Roofing & Contracting?",
        paragraphs: [
          [
            "We are registered in Pennsylvania and fully insured. The scope and the price are written before we start, and you will have one person to call from the estimate through the job.",
          ],
          [
            "If you want to pay for the project over time, ",
            { href: "/financing", text: "financing options" },
            " are available through Acorn Finance. Checking offers does not change the written estimate.",
          ],
        ],
      },
    ],
    links: [
      { href: "/roof-replacement", text: "Roof replacement" },
      { href: "/roof-repair", text: "Shingle roof repair" },
      { href: "/metal-roofing", text: "Metal roofing" },
      { href: "/financing", text: "Financing" },
    ],
    faqs: [
      {
        question: "Do you replace shingle roofs, or only install new ones?",
        answer:
          "We replace shingle roofs on existing homes. If the building is new and needs a roof, tell us on the estimate and we will say whether the job fits.",
      },
      {
        question: "Do you use architectural asphalt shingles?",
        answer:
          "We usually recommend architectural asphalt shingles. The shingle type is named in the written estimate.",
      },
      {
        question: "Do you repair shingle roofs?",
        answer:
          "Yes. We repair asphalt shingle roofs. Missing shingles, damaged flashing, and worn pipe boots are covered on the roof repair page.",
      },
      {
        question: "Can I compare shingles with a metal roof?",
        answer:
          "Yes. Metal roofing is a separate service. If you have not chosen a material, the roof replacement page compares shingles, exposed-fastener metal, and standing seam.",
      },
      {
        question: "Where do you replace shingle roofs?",
        answer:
          "We work in Pittsburgh, Cranberry Township, and across Western Pennsylvania, including Allegheny County and Butler County. If the job is in Northeast Ohio, include the ZIP code so we can confirm coverage.",
      },
    ],
  },
  "roof-replacement": {
    title: "Roof Replacement",
    description:
      "Roof replacement in Pittsburgh and Western PA. Compare shingle and metal roofs, see what affects the cost, and request a free estimate from HBG.",
    heading: "Roof Replacement in Pittsburgh, PA",
    intro:
      "If the roof needs to be replaced and you have not chosen shingles or metal, start here. We replace roofs in Pittsburgh, Cranberry Township, and across Western Pennsylvania.",
    sections: [
      {
        id: "asphalt-shingle-roof-replacement",
        heading: "Asphalt shingle roof replacement",
        paragraphs: [
          [
            "A shingle roof replacement is the right page if you already want asphalt shingles. We usually recommend architectural shingles, and the written estimate covers tear-off, the deck, underlayment, and flashing. Details on the shingle itself are on the ",
            { href: "/shingle-roofing", text: "shingle roofing" },
            " page.",
          ],
        ],
      },
      {
        id: "exposed-fastener-metal-roof-replacement",
        heading: "Exposed-fastener metal roof replacement",
        paragraphs: [
          [
            "On an exposed-fastener roof, you can see the screws. The fasteners are color-matched to the roof. Exposed-fastener is usually the lower-cost metal option. When we install it over an existing roof, we put 1×4 furring strips down to level it. If the roof is uneven, we shim more before the new metal goes on.",
          ],
        ],
      },
      {
        id: "standing-seam-metal-roof-replacement",
        heading: "Standing seam metal roof replacement",
        paragraphs: [
          [
            "On a standing seam roof, the seams hide the fasteners. Standing seam costs more than exposed-fastener, because the panels cost more and take longer to install. It can go on a house, a garage, a barn, or a commercial building. Both metal systems are covered in more detail on the ",
            { href: "/metal-roofing", text: "metal roofing" },
            " page.",
          ],
        ],
      },
      {
        id: "roofing-material-comparison",
        heading: "Comparing roofing materials",
        paragraphs: [
          [
            "Shingles, exposed-fastener metal, and standing seam are different roofs, not three names for the same job. Shingles are a common residential replacement. Exposed-fastener metal is the simpler metal system. Standing seam hides the fasteners and takes more time to install. For a closer look at exposed-fastener metal and architectural shingles, read ",
            { href: "/blog/metal-roof-vs-shingles-pittsburgh", text: "metal roofing vs. shingles" },
            ".",
          ],
          [
            "Whether the old roof stays or comes off depends on the condition of the roof and the system. A house, a barn, and a commercial roof are different jobs. Tell us which building it is and we will say which materials fit.",
          ],
        ],
      },
      {
        id: "roof-replacement-cost-factors",
        heading: "What affects the cost of a roof replacement",
        paragraphs: [
          [
            "The material is only one part of the price. Roof size, pitch, hips, valleys, and dormers change the labor. Chimneys, vents, and wall intersections have to be flashed. Tear-off, existing layers, and deck condition also change the scope.",
          ],
          [
            "We put the scope and the price in writing before work starts. We do not list a standard price here, because two roofs on the same street can be different jobs.",
          ],
        ],
      },
      {
        id: "signs-roof-needs-replacement",
        heading: "Signs a roof needs replacement",
        paragraphs: [
          [
            "On a shingle roof, curling, cracking, widespread granule loss, or a leak that keeps coming back are reasons to look at replacement. Limited damage on an otherwise sound roof may still be a repair.",
          ],
          [
            "On a metal roof, the question is usually whether the existing roof can stay or has to come off. We will not promise the deck is fine until we can see it.",
          ],
        ],
      },
      {
        id: "roof-replacement-installation",
        heading: "How a roof replacement is installed",
        paragraphs: [
          [
            "You send the address, what you are seeing, and photos if you have them. We look at the roof, talk through shingles or metal, and write the scope and price before we start. You will have one person to call from the estimate through the job.",
          ],
          [
            "The installation follows that written scope: what comes off, what goes back on, and how the edges and openings are finished.",
          ],
        ],
      },
      {
        id: "roof-replacement-financing",
        heading: "Financing a roof replacement",
        paragraphs: [
          [
            "If you want to pay for the project over time, you can check financing offers through Acorn Finance. See ",
            { href: "/financing", text: "financing options" },
            " for how that works. Financing is separate from the roof estimate, and approval depends on the lender.",
          ],
        ],
      },
    ],
    links: [
      { href: "/shingle-roofing", text: "Shingle roofing" },
      { href: "/metal-roofing", text: "Metal roofing" },
      { href: "/roof-repair", text: "Shingle roof repair" },
      { href: "/financing", text: "Financing" },
    ],
    faqs: [
      {
        question: "Should I replace my roof with shingles or metal?",
        answer:
          "That depends on the building and what you want the roof to do. This page compares the options. The shingle roofing and metal roofing pages go deeper once you have chosen a material.",
      },
      {
        question: "Do you replace both shingle roofs and metal roofs?",
        answer:
          "Yes. We replace asphalt shingle roofs, and we install and replace exposed-fastener and standing seam metal roofs.",
      },
      {
        question: "Do you repair roofs as well as replace them?",
        answer:
          "We repair asphalt shingle roofs. We install and replace metal roofs, and we do not offer metal roof repairs.",
      },
      {
        question: "Can I finance a roof replacement?",
        answer:
          "Financing options are available through Acorn Finance. You can check offers on the financing page. Loan approval is up to the lender.",
      },
      {
        question: "Where do you replace roofs?",
        answer:
          "We replace roofs in Pittsburgh, Cranberry Township, Butler, and across Western Pennsylvania, including Allegheny County and Butler County.",
      },
    ],
  },
  "roof-repair": {
    title: "Roof Repair in Pittsburgh, PA",
    heading: "Roof Repair in Pittsburgh, PA",
    description:
      "Asphalt shingle roof repair in Pittsburgh, Cranberry Township, and surrounding areas. We repair roof leaks, missing shingles, and damaged flashing.",
    intro: [
      "We repair asphalt shingle roofs in ",
      { href: "/service-areas/pittsburgh-pa", text: "Pittsburgh" },
      ", ",
      { href: "/service-areas/cranberry-township-pa", text: "Cranberry Township" },
      ", and surrounding areas.",
    ],
    sections: [
      {
        id: "roof-leak-repairs",
        heading: "Roof leak repairs",
        paragraphs: [
          ["Missing shingles, damaged flashing, and worn pipe boots are common causes of roof leaks. We can identify where the water is coming in and recommend a repair."],
        ],
      },
      {
        id: "shingle-replacement",
        heading: "Shingle replacement",
        paragraphs: [
          ["High winds and storms can tear shingles off an otherwise good roof. In many cases, we can replace the damaged shingles without replacing the entire roof."],
        ],
      },
      {
        id: "repair-or-replace",
        heading: "Should I repair or replace my roof?",
        paragraphs: [
          ["If the damage is limited to one area and the rest of the roof is in good shape, we usually recommend a repair."],
          [
            "If you're dealing with recurring leaks, widespread granule loss, curling, or cracking, it may be time to consider ",
            { href: "/shingle-roofing", text: "replacing your roof" },
            ".",
          ],
        ],
      },
    ],
    links: [],
    faqs: [],
  },
  "metal-siding": {
    title: "Metal Siding Installation in Pittsburgh, PA",
    description:
      "Metal siding for homes, barns, and commercial walls around Pittsburgh, including board-and-batten and larger panels.",
    intro:
      "We install metal siding on homes, barns, and commercial buildings around Pittsburgh. The wall is the job, including the trim and the openings, not a field of panels with the corners left for later.",
    sections: [
      {
        id: "siding-styles",
        heading: "Which metal siding fits the building",
        paragraphs: [
          [
            "Board-and-batten is the look we use on houses and barns. Larger panels are what we use on commercial and agricultural walls, where the runs are long and the building isn't trying to look like a house. The profile goes in the estimate so you're not guessing from a brochure.",
          ],
          [
            "The before-and-after on this page is the same barn. You can see the red barn before and the finished wall after, with black metal siding and wood doors. The commercial building in Our Work got vertical metal siding, a metal roof, and matching trim. If the barn is the project and the building is already standing, the ",
            { href: "/barn-siding", text: "barn siding" },
            " page is the closer fit. If you need the building itself, that's a ",
            { href: "/pole-buildings", text: "pole building" },
            ".",
          ],
        ],
      },
      {
        id: "siding-cost",
        heading: "What affects the cost of metal siding?",
        paragraphs: [
          [
            "We price the wall area, the profile, and how many windows, doors, and corners the wall has to finish around. A long blank wall is simpler than a house full of openings. Replacement is different from new construction because something is already on the wall, and we have to say whether it comes off.",
          ],
          [
            "Windows, doors, and corners are part of the wall, not a leftover. On a house you notice the trim at each opening from the sidewalk. On a barn it's the big doors and the corners where an old addition meets the main wall. Those get named in the estimate instead of showing up as extras after the panels are on the truck. Color and panel style change the material. So does doing the ",
            { href: "/metal-roofing", text: "roof" },
            " in the same visit. On a barn, people often want both. On a house, sometimes the roof is fine and only the walls are tired. Tell us which one it is.",
          ],
          [
            "We install the siding. This is not a materials-only order. If you already bought panels somewhere else, this isn't the right crew for that.",
          ],
        ],
      },
      {
        id: "siding-ask",
        heading: "What to tell us",
        paragraphs: [
          [
            "House, barn, or commercial building. Replacement or new. About how much wall, and whether the roof is part of it. Photos of each side help, especially around windows and doors.",
          ],
          person,
          area,
        ],
      },
    ],
    faqs: [
      {
        question: "Is barn siding the same as a new pole building?",
        answer:
          "No. Barn siding is the exterior on a barn you already have. A new pole building is a new structure.",
      },
      {
        question: "Do you sell the panels without installing them?",
        answer: "No. We install the wall, from the material through the finished trim.",
      },
      {
        question: "Can the roof and the walls be one estimate?",
        answer: "Yes. Say so when you send the photos and we'll write them together.",
      },
    ],
  },
  "vinyl-siding": {
    title: "Vinyl Siding Installation in Pittsburgh, PA",
    description:
      "Vinyl siding installation and replacement for homes around Pittsburgh and across Western Pennsylvania and Northeast Ohio.",
    intro:
      "We install and replace vinyl siding on houses around Pittsburgh. If you want metal or fiber-cement, those are different walls, and we'll say so instead of forcing vinyl onto a job that doesn't want it.",
    sections: [
      {
        id: "vinyl-scope",
        heading: "What the vinyl job includes",
        paragraphs: [
          [
            "The field of the wall is only part of it. Corners, windows, doors, and the trim where the wall meets the roof have to be in the same scope or the house looks unfinished. Tell us if this is the whole house or one bad side. Both are real jobs. They are not the same price.",
          ],
          [
            "The photo here is representative, not an HBG project. Use it to see the kind of house wall we mean. If the building is a barn or a shop, look at ",
            { href: "/metal-siding", text: "metal siding" },
            " instead. Vinyl is a house product for us.",
          ],
        ],
      },
      {
        id: "vinyl-cost",
        heading: "What affects the cost of vinyl siding?",
        paragraphs: [
          [
            "The amount of wall matters, and so does what's under the old siding. If the sheathing is soft or the wrap is shot, that repair belongs in the estimate before new vinyl goes on. We won't know every inch until the old wall is open, and the written scope should say how that gets handled.",
          ],
          [
            "Openings add work. A wall with a lot of windows and a front door takes longer than a blank gable. If vinyl stops against brick or stone, that corner is part of the job, and a photo of it is worth more than a guess. Replacing a few damaged courses is different from stripping the house. If you're also replacing ",
            { href: "/window-replacement", text: "windows" },
            " or an ",
            { href: "/door-replacement", text: "entry door" },
            ", tell us now so the trim is planned once.",
          ],
          [
            "People compare vinyl with ",
            { href: "/fiber-cement-siding", text: "fiber-cement" },
            " when they want a painted-board look, and with metal when they want a harder wall. We install all three. Pick the one you want and we'll price that.",
          ],
        ],
      },
      {
        id: "vinyl-ask",
        heading: "What helps the estimate",
        paragraphs: [
          [
            "Photos of each elevation, a note about leaks or soft spots, and whether the windows are staying. The ZIP code tells us if the house is in our area.",
          ],
          person,
          area,
        ],
      },
    ],
    faqs: [
      {
        question: "Can you replace vinyl on part of the house?",
        answer:
          "Yes. Tell us which walls. Matching the existing color is part of the conversation, and we'll say if a clean match isn't realistic.",
      },
      {
        question: "Is vinyl a good fit for a barn?",
        answer: "No. Barns and shops are a metal siding job.",
      },
      {
        question: "Should the windows be replaced first?",
        answer:
          "If you're replacing them, do it in the same plan as the siding so the trim isn't built twice.",
      },
    ],
  },
  "fiber-cement-siding": {
    title: "Fiber Cement Siding Installation in Pittsburgh, PA",
    description:
      "Lap and panel fiber-cement siding for homes around Pittsburgh and across Western Pennsylvania and Northeast Ohio.",
    intro:
      "We install lap and panel fiber-cement siding on houses around Pittsburgh. People pick it when they want the look of painted boards and they're willing to treat it as its own wall, not as vinyl with a different name.",
    sections: [
      {
        id: "fiber-styles",
        heading: "Lap or panel",
        paragraphs: [
          [
            "Lap siding is the horizontal board look. Panel is the broader sheet. The estimate names which one, because the cutting, the trim, and the way the wall meets the openings are not the same. The photo on this page is representative, not an HBG house.",
          ],
          [
            "This is a house wall. Barns and commercial buildings belong on the ",
            { href: "/metal-siding", text: "metal siding" },
            " page. If you're choosing between fiber-cement and ",
            { href: "/vinyl-siding", text: "vinyl" },
            ", tell us what you want the house to look like and we'll price that product, not a blend of the two.",
          ],
        ],
      },
      {
        id: "fiber-cost",
        heading: "What affects the cost of fiber-cement siding?",
        paragraphs: [
          [
            "The style is the first split. Lap and panel don't install the same way, and a house with a lot of windows, doors, and outside corners has more cuts than a simple box. Trim boards and the finish at each opening are part of the wall, so they belong in the number.",
          ],
          [
            "We also look at what's already on the house. Covering over a sound wall is different from stripping siding that's failed and fixing what we find. The estimate should say which one we're pricing. If the ",
            { href: "/window-replacement", text: "windows" },
            " are being replaced too, say so. New windows change the openings the siding has to finish around.",
          ],
          [
            "If you care about the color, name it. We won't guess it from a photo of someone else's house. Some houses only want fiber-cement on the front, with another siding on the sides. That's fine, and the corners where the two meet have to be in the scope. We don't publish a brand list here. If you have a product in mind, name it and we'll tell you if it's what we install.",
          ],
        ],
      },
      {
        id: "fiber-ask",
        heading: "How to ask for a price",
        paragraphs: [
          [
            "Tell us lap or panel if you already know, how much of the house, and whether this is a full replacement. Photos of the front and one side are enough to start.",
          ],
          person,
          area,
        ],
      },
    ],
    faqs: [
      {
        question: "Do you install both lap and panel siding?",
        answer: "Yes. The estimate names which one we're pricing.",
      },
      {
        question: "Is this the same crew as vinyl?",
        answer:
          "It's the same company. The wall product is different, and we price it as fiber-cement, not as vinyl.",
      },
      {
        question: "Can you do the whole house?",
        answer: "Yes. You can also ask about the walls that are actually failing if the rest can stay.",
      },
    ],
  },
  "barn-siding": {
    title: "Barn Siding Replacement in Pittsburgh, PA",
    description:
      "Metal siding replacement for existing barns around Pittsburgh. Not a new pole building. The roof can be included when it needs work.",
    intro:
      "Barn siding is work on a barn you already have. We put a new metal exterior on it. If you need the building built, that's a pole building, and mixing the two up wastes a phone call.",
    sections: [
      {
        id: "barn-not-new",
        heading: "An old barn, not a new one",
        paragraphs: [
          [
            "The photos are the same barn. You can see the red barn before and the finished wall after, with black metal siding and wood doors. That's the job: the structure stays, the skin changes. A ",
            { href: "/pole-buildings", text: "pole building" },
            " is a new post-frame building. We build those too. We just don't call a residing job a new barn.",
          ],
          [
            "Board-and-batten is the profile on that project. If you want a different metal wall, say so. The ",
            { href: "/metal-siding", text: "metal siding" },
            " page covers the styles we install on homes and larger walls as well.",
          ],
        ],
      },
      {
        id: "barn-cost",
        heading: "What affects the cost of barn siding?",
        paragraphs: [
          [
            "The size of the barn is the start. Then we look at how the old siding comes off, how much of the frame we can see, and how many doors and windows the new wall has to finish around. Sliding doors, small windows high on the wall, and corners where a shed was tied on later are usually the slow part. A long wall with a couple of openings is simpler than a barn that's been added onto three times.",
          ],
          [
            "The roof can be part of the same job when it needs work too. A lot of these barns need both. If the roof is fine, we won't add it to make the number bigger. Tell us which one is leaking, or send photos and we'll tell you what we see.",
          ],
          [
            "We don't name a town for that black barn. The photos are the record of the finish. Your barn gets its own scope.",
          ],
        ],
      },
      {
        id: "barn-ask",
        heading: "What to send",
        paragraphs: [
          [
            "Photos of each side, a note about the roof, and the ZIP code. If part of the frame is soft or a door opening has sagged, say that. We'd rather know before we're standing in the yard.",
          ],
          person,
          area,
        ],
      },
    ],
    faqs: [
      {
        question: "Can you reside a barn without building a new one?",
        answer: "Yes. That's what this page is. The barn stays. The siding is replaced.",
      },
      {
        question: "Can you do the barn roof at the same time?",
        answer: "Yes, when the roof needs it. Metal roofing can be written into the same estimate.",
      },
      {
        question: "Do you only do black board-and-batten?",
        answer:
          "That's the finish on the barn we've published. Ask about the profile and color you want on yours.",
      },
    ],
  },
  "window-replacement": {
    title: "Window Replacement in Pittsburgh, PA",
    description:
      "Exterior window replacement for homes around Pittsburgh. Windows and doors can be replaced on the same job.",
    heading: "Window replacement in Greater Pittsburgh",
    intro: "We replace windows in homes around Pittsburgh. You can do a few at a time or replace them throughout the house.",
    secondParagraph:
      "We install double-hung windows, sliders, casement windows, and fixed picture windows. If you’re having the siding replaced too, we can do the windows and exterior trim on the same job.",
    sections: [],
    links: [],
    faqs: [],
  },
  "door-replacement": {
    title: "Exterior Door Replacement in Pittsburgh, PA",
    description:
      "We replace front, side, and back doors in Greater Pittsburgh, including entry doors with glass panels or sidelights.",
    heading: "Exterior door replacement in Greater Pittsburgh",
    intro: "We replace front, side, and back doors, including entry doors with glass panels or sidelights.",
    sections: [],
    links: [],
    faqs: [],
  },
  "pole-buildings": {
    title: "Pole Building Construction in Pittsburgh, PA",
    description:
      "We build pole barns for workshops, equipment, and hay storage across Western Pennsylvania, with metal roofing and siding available as part of the build.",
    heading: "Pole building construction in Western Pennsylvania",
    intro: [
      "We build pole barns for workshops, equipment, and hay storage. We can install the ",
      { href: "/metal-roofing", text: "metal roof" },
      " and ",
      { href: "/metal-siding", text: "siding" },
      " as part of the build.",
    ],
    sections: [
      {
        id: "pole-planning",
        heading: "Planning your building",
        paragraphs: [
          ["Tell us what you’ll use it for and where it’s going. If you’re parking a tractor or camper inside, let us know how tall it is so we can size the door. A rough sketch is plenty to get started."],
        ],
      },
    ],
    links: [
      { href: "/barn-siding", text: "Barn siding" },
      { href: "/garages", text: "Detached garages" },
    ],
    faqs: [],
  },
  garages: {
    title: "Detached Garage Construction in Pittsburgh, PA",
    description:
      "We build detached garages for parking, storage, and workshops across Western Pennsylvania, sized for your vehicles, workbench, or lift.",
    heading: "Detached garage builder in Western Pennsylvania",
    intro:
      "We build detached garages for parking, storage, and workshop space. If you need room to open the truck doors, fit a workbench, or put in a lift, tell us up front. That helps us figure out how wide and tall to build.",
    sections: [],
    links: [{ href: "/pole-buildings", text: "Pole buildings" }],
    faqs: [],
  },
  additions: {
    title: "Home Additions in Pittsburgh, PA",
    description:
      "Home additions around Pittsburgh, including mudrooms and utility rooms, tied to the house you already have.",
    heading: "Home additions in Greater Pittsburgh",
    intro:
      "We build mudrooms, utility rooms, and additions for homeowners who need more living space. If you know where you want the new room, show us that side of the house. We’ll look at where the addition can connect and how the roof and siding will meet what’s there.",
    sections: [],
    links: [],
    faqs: [],
  },
  commercial: {
    title: "Commercial Metal Roofing and Siding in Pittsburgh, PA",
    description:
      "Commercial metal roofs and metal walls around Pittsburgh for offices, retail, churches, shops, warehouses, and light-industrial buildings.",
    heading: "Commercial metal roofing and siding in Pittsburgh",
    intro: "We install metal roofs and siding on shops, warehouses, and other commercial buildings. We can do the roof, the siding, or both.",
    sections: [
      {
        id: "commercial-roofing",
        heading: "Commercial metal roofing",
        paragraphs: [
          [
            "We install exposed-fastener and standing seam ",
            { href: "/metal-roofing", text: "metal roofs" },
            ". If your building will stay open during the work, tell us which entrances and loading areas you need to keep clear.",
          ],
        ],
      },
      {
        id: "commercial-siding",
        heading: "Commercial siding",
        paragraphs: [
          [
            "We replace commercial siding and install ",
            { href: "/metal-siding", text: "metal siding" },
            " over existing block walls.",
          ],
        ],
      },
    ],
    links: [
      { href: "/projects/complete-metal-exterior-transformation", text: "See a commercial roof and siding job" },
    ],
    faqs: [],
  },
};

export function serviceStory(slug: string) {
  if (slug in serviceStories) return serviceStories[slug as StorySlug];
  return undefined;
}

export const serviceDirectory: {
  title: string;
  href?: string;
  items: { href: string; label: string }[];
}[] = [
  {
    title: "Roofing",
    items: [
      { href: "/metal-roofing", label: "Metal roofing" },
      { href: "/shingle-roofing", label: "Shingle roofing" },
      { href: "/roof-replacement", label: "Roof replacement" },
      { href: "/roof-repair", label: "Shingle roof repair" },
    ],
  },
  {
    title: "Siding",
    items: [
      { href: "/metal-siding", label: "Metal siding" },
      { href: "/vinyl-siding", label: "Vinyl siding" },
      { href: "/fiber-cement-siding", label: "Fiber cement siding" },
      { href: "/barn-siding", label: "Barn siding" },
    ],
  },
  {
    title: "Gutters, windows, and doors",
    items: [
      { href: estimateHrefForService("gutters"), label: "Gutters" },
      { href: "/window-replacement", label: "Window replacement" },
      { href: "/door-replacement", label: "Exterior door replacement" },
    ],
  },
  {
    title: "Buildings and additions",
    href: "/buildings",
    items: [
      { href: "/pole-buildings", label: "Pole buildings" },
      { href: "/garages", label: "Detached garages" },
      { href: "/additions", label: "Home additions" },
    ],
  },
  {
    title: "Commercial",
    items: [{ href: "/commercial", label: "Commercial roofing and siding" }],
  },
];
