import type { ServiceFaq, ServiceSlug } from "@/lib/services";

export type CopyRun = string | { href: string; text: string };

export type StorySection = {
  id: string;
  heading: string;
  paragraphs: CopyRun[][];
};

export type ServiceStory = {
  title: string;
  description: string;
  intro: string;
  sections: StorySection[];
  faqs: ServiceFaq[];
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

export type StorySlug = ServiceSlug | "additions" | "commercial";

export const serviceStories: Record<StorySlug, ServiceStory> = {
  "metal-roofing": {
    title: "Metal Roofing Installation in Pittsburgh, PA",
    description:
      "Exposed-fastener and standing seam metal roofs for homes, garages, barns, and commercial buildings around Pittsburgh and across Western Pennsylvania and Northeast Ohio.",
    intro:
      "If you're around Pittsburgh and you're tired of another shingle roof, this is the metal roof conversation. We install the roof. We don't sell you a pile of panels and wish you luck.",
    sections: [
      {
        id: "metal-systems",
        heading: "The two roofs we actually install",
        paragraphs: [
          [
            "Exposed-fastener metal is the roof we put on most houses. The screws stay visible. That's how this system is built, not a shortcut. We install it on homes, garages, barns, and commercial buildings. Standing seam hides the fasteners in the seam. People ask for it when they want a cleaner line and the roof shape can take it.",
          ],
          [
            "The wide photo on this page is an exposed-fastener roof we installed on a commercial building. The close-up under the heading Standing seam is a representative photo, not one of our jobs. If you're still weighing metal against asphalt, the ",
            { href: "/shingle-roofing", text: "shingle roofing" },
            " page is the other side of that choice.",
          ],
        ],
      },
      {
        id: "metal-cost",
        heading: "What affects the cost of a metal roof?",
        paragraphs: [
          [
            "The price follows the roof, not a package we pull off a shelf. We look at the size and how chopped up it is. Hips, valleys, dormers, and other cuts add work. Exposed-fastener and standing seam are different roofs, so they are priced as different roofs.",
          ],
          [
            "On a replacement we need to know whether the old roof comes off. We won't know the deck until it's open, and the estimate should say what happens if the wood isn't sound. Chimneys, vents, and the places the roof dies into a wall change the metal and the time. A simple gable on a house is not the same day as a barn, or a commercial roof with equipment sitting on it.",
          ],
          [
            "If the walls need metal too, we can write the ",
            { href: "/metal-siding", text: "siding" },
            " into the same job. Lake-effect weather is part of planning a roof in Erie County. Everywhere else, send the photos and the ZIP and we'll price the roof that's actually there.",
          ],
        ],
      },
      {
        id: "metal-ask",
        heading: "What to send with the estimate",
        paragraphs: [
          person,
          area,
          [
            "Tell us if this is a house, a garage, a barn, or a commercial building, and whether the roof is new or a replacement. If you'd rather look at paying over time, the ",
            { href: "/financing", text: "financing page" },
            " shows how to check offers through Acorn. The lender makes that call, not us.",
          ],
        ],
      },
    ],
    faqs: [
      {
        question: "Can you put a metal roof on a regular house?",
        answer:
          "Yes. Exposed-fastener metal is one of the main roofs we install on homes. Standing seam is there when that cleaner line fits the house better.",
      },
      {
        question: "Do you tear off the old shingles?",
        answer:
          "Sometimes. Tell us what's on the roof now. The written estimate says whether the old roof comes off.",
      },
      {
        question: "Can the siding be part of the same job?",
        answer:
          "Yes, when the walls need it. If the roof is fine and only the walls are the problem, start with the metal siding page.",
      },
    ],
  },
  "shingle-roofing": {
    title: "Asphalt Shingle Roofing in Pittsburgh, PA",
    description:
      "Asphalt shingle roof installation and replacement for homes around Pittsburgh and across Western Pennsylvania and Northeast Ohio.",
    intro:
      "We install and replace asphalt shingle roofs on homes around Pittsburgh, and across Western Pennsylvania and Northeast Ohio. If metal is what you're actually after, say so. We'll tell you which roof fits the house.",
    sections: [
      {
        id: "shingle-house",
        heading: "What this page is for",
        paragraphs: [
          [
            "This is a house roof. Architectural shingles and standard shingles are both in the conversation, and the estimate names which one we're pricing. The photo on this page is a representative roof, not an HBG job. It shows the kind of thing we look at: hips, valleys, a chimney, and a vent, not a blank rectangle.",
          ],
          [
            "If you're comparing a shingle roof with metal, read the ",
            { href: "/metal-roofing", text: "metal roofing" },
            " page before you call. Exposed-fastener metal is a real option on a house. Standing seam is the other metal system. We'll price the one you want, not talk you into a material we don't install.",
          ],
        ],
      },
      {
        id: "shingle-cost",
        heading: "What affects the cost of a shingle roof?",
        paragraphs: [
          [
            "Square footage is the start, not the whole story. A roof with a lot of hips and valleys takes more cutting than a straight gable. Chimneys, vents, and skylights each need flashing that has to be done right or the new shingles don't matter. Steeper roofs and tight lots change how the crew works.",
          ],
          [
            "On a replacement we look at how many layers are up there and whether they come off. We won't promise the deck is fine until we can see it. If the wood is soft, that repair has to be in the scope before we nail a new roof over it. Tell us the age of the roof if you know it, and send photos from the ground and, if you can do it safely, from above.",
          ],
          [
            "Lake-effect weather is part of planning a roof in Erie County. The rest of the area is the same kind of estimate: the house, the shape, and what has to come off.",
          ],
        ],
      },
      {
        id: "shingle-ask",
        heading: "What we need from you",
        paragraphs: [
          person,
          area,
          [
            "If the walls are part of the same project, say whether you're thinking ",
            { href: "/vinyl-siding", text: "vinyl" },
            ", ",
            { href: "/fiber-cement-siding", text: "fiber-cement" },
            ", or metal. We can look at the roof by itself. We just don't want to find out about the siding after the shingles are ordered.",
          ],
        ],
      },
    ],
    faqs: [
      {
        question: "Do you only do shingles on houses?",
        answer:
          "This page is for homes. Garages, barns, and commercial buildings are usually a metal roof conversation.",
      },
      {
        question: "Can I get a metal price and a shingle price?",
        answer:
          "Yes. Tell us you want both and send photos of the roof. We'll write the options so you can compare them.",
      },
      {
        question: "Will you know the deck before you start?",
        answer:
          "We'll look at what we can see, and the estimate will say what happens if the wood isn't sound once the old roof is off.",
      },
    ],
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
            "The before-and-after on this page is a barn we sided in black board-and-batten. The commercial building in Our Work got vertical metal siding, a metal roof, and matching trim. If the barn is the project and the building is already standing, the ",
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
            "The photos are from a barn we sided in black board-and-batten. You can see the red barn before and the finished wall after. That's the job: the structure stays, the skin changes. A ",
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
    intro:
      "We replace exterior windows on houses around Pittsburgh. The useful question isn't whether we 'do windows.' It's how many openings, how they need to open, and whether the doors are part of the same visit.",
    sections: [
      {
        id: "window-plan",
        heading: "How a window replacement is planned",
        paragraphs: [
          [
            "Every opening gets measured before the windows are ordered. A house full of windows is rarely one size, and ordering from an old list is how you end up with a unit that doesn't fit. Tell us how you want each one to operate. Double-hung, slider, casement, a picture window that doesn't open. That choice goes in the estimate.",
          ],
          [
            "The photo is representative, not an HBG house. Exterior trim is part of a finished opening. If the ",
            { href: "/vinyl-siding", text: "siding" },
            " or ",
            { href: "/fiber-cement-siding", text: "fiber-cement" },
            " is being replaced too, the windows and the wall should be planned together so the trim isn't done twice.",
          ],
        ],
      },
      {
        id: "window-cost",
        heading: "What affects the cost of new windows?",
        paragraphs: [
          [
            "Count and size are the big ones. Ten windows of three different sizes are not the same order as two matching units on the front. How the window operates changes the unit. So does a special shape, a wide picture window, or an opening that's out of square and needs more than a straight swap.",
          ],
          [
            "We also look at the exterior finish. A window in old wood trim is a different close-up than a window in vinyl siding. Interior casing may or may not be part of what you want. Say what you expect to see from the room and from the curb, and the estimate will match that instead of a default package.",
          ],
          [
            "Doors can be on the same job. If the entry door is drafty or the sidelights are rotten, put it on the same request. The ",
            { href: "/door-replacement", text: "exterior door" },
            " page is there if the windows are fine and the door isn't.",
          ],
        ],
      },
      {
        id: "window-ask",
        heading: "What to send",
        paragraphs: [
          [
            "A count, photos of the outside of the windows you're replacing, and a note about which rooms. You don't need a perfect inventory to start. You do need us to see the openings.",
          ],
          person,
          area,
          [
            "Homeowner financing, if you want it, is on the ",
            { href: "/financing", text: "financing page" },
            ". Acorn is the lender's process. We don't approve the loan.",
          ],
        ],
      },
    ],
    faqs: [
      {
        question: "Can you replace windows and doors on the same job?",
        answer: "Yes. Tell us about both and we'll plan one visit when that makes sense.",
      },
      {
        question: "Do you measure before the windows are ordered?",
        answer: "Yes. The openings are measured so the units match the holes that are there.",
      },
      {
        question: "Can you replace just the worst windows?",
        answer: "Yes. You don't have to do the whole house to get a price.",
      },
    ],
  },
  "door-replacement": {
    title: "Exterior Door Replacement in Pittsburgh, PA",
    description:
      "Exterior entry door replacement for homes around Pittsburgh. This is the pedestrian door, not a garage door.",
    intro:
      "We replace exterior entry doors on houses around Pittsburgh. That's the door you walk through. It is not a garage door, and we don't install or replace overhead garage doors as their own job.",
    sections: [
      {
        id: "door-which",
        heading: "Which door this is",
        paragraphs: [
          [
            "Front doors, back doors, and other entry doors. One opening or a few. If you want sidelights or a glass insert, say so. If you don't, we won't add them. The opening gets measured so the new door fits, and it gets set so it closes and the weather seal has a chance.",
          ],
          [
            "The photo is representative, not an HBG door. If what you need is an overhead door on a building we are constructing, that belongs with a ",
            { href: "/garages", text: "detached garage" },
            " or a ",
            { href: "/pole-buildings", text: "pole building" },
            ". We don't come out only to swap a garage door on a building someone else built.",
          ],
        ],
      },
      {
        id: "door-cost",
        heading: "What affects the cost of an entry door?",
        paragraphs: [
          [
            "The door itself: size, how much glass, sidelights or no sidelights, and the hardware you expect. Then the opening. A square, standard hole is simpler than a frame that's rotten, out of square, or buried in failed trim. We look at that before we tell you the door will just 'pop in.'",
          ],
          [
            "A new door still has to meet the trim around it. If that trim is soft, replacing only the slab leaves the opening leaking. We'll say whether the frame and the exterior trim are in the price. Tell us about the lock, too, if it has to match another door on the house. Two entries priced together are easier to keep looking like the same house. Storm doors, if you want one, are a separate ask. So is a finish that has to match the rest of the trim. ",
            { href: "/window-replacement", text: "Windows" },
            " on the same day make sense when you're already replacing the front of the house. The siding, if it's coming off too, should be named in the same estimate.",
          ],
        ],
      },
      {
        id: "door-ask",
        heading: "What to send",
        paragraphs: [
          [
            "A photo of the door from the outside, a photo of the frame if it's soft, and a note about sidelights. Tell us if this is the only opening or if there are more.",
          ],
          person,
          area,
        ],
      },
    ],
    faqs: [
      {
        question: "Do you replace garage doors?",
        answer:
          "No. This page is for entry doors. We don't offer garage door installation or replacement as its own service.",
      },
      {
        question: "Can the front door and the windows be one job?",
        answer: "Yes. Put both on the estimate.",
      },
      {
        question: "Do you include sidelights?",
        answer: "When you want them. If you don't ask for them, they aren't assumed.",
      },
    ],
  },
  "pole-buildings": {
    title: "Pole Building Construction in Pittsburgh, PA",
    description:
      "Pole buildings built by HBG for barns, shops, and storage around Pittsburgh. A kit is included only when HBG builds it.",
    intro:
      "Pole buildings are new construction. We build barns, shops, and storage buildings around Pittsburgh. If you want a kit to put up yourself, that's not what we sell.",
    sections: [
      {
        id: "pole-build",
        heading: "We build it",
        paragraphs: [
          [
            "The building is the service. A complete kit can be part of that construction when the estimate says so. We don't drop a kit in the yard and leave. Size and door height depend on what the building has to hold: equipment, hay, a shop, or just dry storage.",
          ],
          [
            "The photo is one of our pole buildings, with black board-and-batten metal, stone wainscoting, and an overhead door. That door is part of the building we built. It is not a standalone garage-door service. If the barn is already standing and you only need new siding, use ",
            { href: "/barn-siding", text: "barn siding" },
            ". If you need a place to park, a ",
            { href: "/garages", text: "detached garage" },
            " may be the closer fit.",
          ],
        ],
      },
      {
        id: "pole-cost",
        heading: "What affects the cost of a pole building?",
        paragraphs: [
          [
            "Length, width, and height. A taller door for a piece of equipment changes the frame. So does the number of overhead doors, walk doors, and windows. The exterior finish matters: metal roof, metal wall, wainscot, or a simpler shell. Those are choices, and only the ones written into your estimate are included.",
          ],
          [
            "The site matters too. A level pad with room to work is different from a tight or soft lot. Tell us how you'll use the building and what has to fit through the door. We'll size it from that, not from a catalog bay. Walk doors and windows are easy to leave out until the walls are up. If you want a side door, a window over a bench, or a lean-to, say it now. Moving a door after the posts are set is a different job than drawing it the first time.",
          ],
          [
            "We can put a ",
            { href: "/metal-roofing", text: "metal roof" },
            " and ",
            { href: "/metal-siding", text: "metal siding" },
            " on the building as part of the same job. That's the usual finish, and it should still be spelled out.",
          ],
        ],
      },
      {
        id: "pole-ask",
        heading: "What to tell us",
        paragraphs: [
          [
            "What you're storing or parking, the door height you think you need, and the ZIP code. A sketch is useful. A perfect drawing isn't required.",
          ],
          person,
          area,
        ],
      },
    ],
    faqs: [
      {
        question: "Do you sell a kit without building it?",
        answer: "No. A kit is included only when we are the ones building the building.",
      },
      {
        question: "Is this the same as residing a barn?",
        answer: "No. Pole buildings are new. Barn siding is the exterior on a barn that's already there.",
      },
      {
        question: "Can you build it as a garage?",
        answer:
          "If the building is mainly for vehicles, look at detached garages. If it's a shop or a barn that also has a big door, this is the page.",
      },
    ],
  },
  garages: {
    title: "Detached Garage Construction in Pittsburgh, PA",
    description:
      "Detached garage construction around Pittsburgh, sized for the vehicles and the door height. Not a garage-door replacement service.",
    intro:
      "We build detached garages around Pittsburgh. The job is the building: how many vehicles have to fit, and whether the door needs extra height for a truck, a lift, or shop use.",
    sections: [
      {
        id: "garage-building",
        heading: "A building, not a door swap",
        paragraphs: [
          [
            "People search 'garage door' and land on the wrong trade. We don't install or replace overhead garage doors on a garage you already have. If we're building the garage, the overhead door is part of that building. If you only need a new door in an old opening, we're not the company for that.",
          ],
          [
            "We also haven't published a photo of a garage by itself. The metal buildings in Our Work show the kind of finish we use, not a stand-in for your floor plan. A larger shop or barn is a ",
            { href: "/pole-buildings", text: "pole building" },
            ". An entry door on the house is an ",
            { href: "/door-replacement", text: "exterior door" },
            ".",
          ],
        ],
      },
      {
        id: "garage-cost",
        heading: "What affects the cost of a detached garage?",
        paragraphs: [
          [
            "How many vehicles, and how big they are. One bay is not two. A standard door height is not a tall door for a truck or a lift. If you want a lift, we need both the ceiling height and a door that clears the vehicle. Width, depth, and that door height follow from what you park. So does a workspace along the side, a walk door, or windows.",
          ],
          [
            "The finish changes the number. A ",
            { href: "/metal-roofing", text: "metal roof" },
            " and ",
            { href: "/metal-siding", text: "metal walls" },
            " are common and should be named in the estimate, not assumed. The lot matters: a flat spot with a straight driveway is simpler than a tight side yard.",
          ],
          [
            "Tell us what you park and what you want to do in the building besides park. Storage and shop use change the layout more than the word 'garage' does.",
          ],
        ],
      },
      {
        id: "garage-ask",
        heading: "What to send",
        paragraphs: [
          [
            "The number of vehicles, anything tall that has to clear the door, and a photo of where the garage would sit. The ZIP code is how we know the lot is in range.",
          ],
          person,
          area,
        ],
      },
    ],
    faqs: [
      {
        question: "Do you replace garage doors?",
        answer:
          "No. We build detached garages. We don't offer garage door installation or replacement by itself.",
      },
      {
        question: "Can the garage have a taller door?",
        answer: "Yes. Tell us what has to fit. Door height is part of the plan, not an add-on we guess at later.",
      },
      {
        question: "Is a garage the same as a pole building?",
        answer:
          "A garage is sized for vehicles. A pole building is the larger barn, shop, or storage building. If you're between the two, say how you'll use it.",
      },
    ],
  },
  additions: {
    title: "Home Additions in Pittsburgh, PA",
    description:
      "Home additions around Pittsburgh, including mudrooms and utility rooms, tied to the house you already have.",
    intro:
      "We build additions on houses around Pittsburgh. A mudroom, a utility room, or another room you actually need. The new space has to meet the house that's already there.",
    sections: [
      {
        id: "addition-use",
        heading: "What people add",
        paragraphs: [
          [
            "Mudrooms, utility rooms, and extra living space come up the most. The use matters more than a label. A mudroom that has to hold coats, a bench, and a door to the yard is a different room than a utility room for a washer and a water heater. Tell us how you'll walk into it and what has to fit.",
          ],
          [
            "An addition is not a detached garage and it isn't a new pole building. Those have their own pages: ",
            { href: "/garages", text: "garages" },
            " and ",
            { href: "/pole-buildings", text: "pole buildings" },
            ". If the project is really a room on the house, stay here.",
          ],
        ],
      },
      {
        id: "addition-cost",
        heading: "What affects the cost of an addition?",
        paragraphs: [
          [
            "The size of the room and how it ties into the house. Roof, walls, and the way you enter both the new space and the old one have to be planned together. A simple bump on a flat wall is different from cutting into a roof and matching the existing slope.",
          ],
          [
            "The roof and the siding can be part of the same job. If you want ",
            { href: "/metal-roofing", text: "metal roofing" },
            " or ",
            { href: "/metal-siding", text: "metal siding" },
            " on the addition, say so. Matching what's already on the house is the point, and the estimate should name the finish instead of saying 'to match' and leaving it vague.",
          ],
          [
            "We look at where the addition sits on the lot, how you'll get to it, and whether the existing foundation or floor is something we can tie to. Photos of that side of the house, inside and out, are the fastest way to start. Also say what's on the other side of the wall. A mudroom off a kitchen is a different door and floor than a utility room that has to hold a washer. If the room needs water or a door to the yard, tell us before we size it.",
          ],
        ],
      },
      {
        id: "addition-ask",
        heading: "How to start",
        paragraphs: [
          person,
          area,
          [
            "If you want to check financing offers, that's through Acorn on the ",
            { href: "/financing", text: "financing page" },
            ". We don't lend the money.",
          ],
        ],
      },
    ],
    faqs: [
      {
        question: "Can the addition include a new roof or new siding?",
        answer: "Yes. The roof and the siding can be part of the same job when the addition needs them.",
      },
      {
        question: "Do you build mudrooms and utility rooms?",
        answer: "Yes. Tell us how you'll use the room and about how big it needs to be.",
      },
      {
        question: "Is an addition the same as a detached garage?",
        answer: "No. An addition is tied to the house. A detached garage is its own building.",
      },
    ],
  },
  commercial: {
    title: "Commercial Metal Roofing and Siding in Pittsburgh, PA",
    description:
      "Commercial metal roofs and metal walls around Pittsburgh for offices, retail, churches, shops, warehouses, and light-industrial buildings.",
    intro:
      "We install metal roofs and metal walls on commercial buildings around Pittsburgh. HBG can do the roof and the siding together, or just the part that's failing.",
    sections: [
      {
        id: "commercial-buildings",
        heading: "Buildings we work on",
        paragraphs: [
          [
            "Offices, retail, churches, auto shops, mixed-use buildings, warehouses, and light-industrial buildings. Older block buildings are in that mix. The photo on this page is a commercial exterior we finished, and the ",
            { href: "/projects/complete-metal-exterior-transformation", text: "project page" },
            " has more of that job.",
          ],
          [
            "The roof systems are the same two we install elsewhere: exposed-fastener and standing seam. The wall is metal siding, usually the larger panels, with trim that meets the roof. Details are on the ",
            { href: "/metal-roofing", text: "metal roofing" },
            " and ",
            { href: "/metal-siding", text: "metal siding" },
            " pages if you want the residential versions of those systems too.",
          ],
        ],
      },
      {
        id: "commercial-cost",
        heading: "What affects the cost of a commercial exterior?",
        paragraphs: [
          [
            "Roof area, wall area, and whether we're doing one or both. A building with a lot of rooftop equipment, odd drains, or penetrations takes more planning than an empty rectangle. Drainage and the equipment already on the roof are part of how we look at the job, because the new metal has to live with them.",
          ],
          [
            "Existing buildings and new construction are both work we do. An occupied building is different from an empty shell. Tell us how the place is used and what has to stay open. We don't need a novel. We need the address, the building type, and photos of the roof and the walls.",
          ],
          [
            "Send the address, what the building is, and whether you need the roof, the walls, or both. Photos from the ground are enough to start. If you know where the drains and the rooftop units sit, include that so we aren't discovering them the day the metal shows up. This is not a homeowner financing pitch. If the property is a house, use the residential pages.",
          ],
        ],
      },
      {
        id: "commercial-ask",
        heading: "Where we work",
        paragraphs: [
          [
            "You'll deal with one person from the estimate through the job. The price and the scope go in writing before we start.",
          ],
          area,
        ],
      },
    ],
    faqs: [
      {
        question: "Can you do the roof and the walls together?",
        answer: "Yes. We can also do just the roof or just the walls if that's all the building needs.",
      },
      {
        question: "What kinds of buildings?",
        answer:
          "Offices, retail, churches, auto shops, mixed-use buildings, warehouses, and light-industrial buildings, including older block buildings.",
      },
      {
        question: "Do you work on buildings that are still in use?",
        answer: "Yes. Tell us what has to stay open and we'll plan around that.",
      },
    ],
  },
};

export function serviceStory(slug: string) {
  if (slug in serviceStories) return serviceStories[slug as StorySlug];
  return undefined;
}

export const serviceDirectory = [
  {
    title: "Roofing",
    items: [
      {
        href: "/metal-roofing",
        label: "Metal roofing",
        copy: "Exposed-fastener and standing seam roofs for houses, garages, barns, and commercial buildings.",
      },
      {
        href: "/shingle-roofing",
        label: "Shingle roofing",
        copy: "Asphalt shingle roofs on homes, including replacements.",
      },
    ],
  },
  {
    title: "Siding",
    items: [
      {
        href: "/metal-siding",
        label: "Metal siding",
        copy: "Board-and-batten and larger metal panels for homes, barns, and commercial walls.",
      },
      {
        href: "/vinyl-siding",
        label: "Vinyl siding",
        copy: "Vinyl siding installed or replaced on houses.",
      },
      {
        href: "/fiber-cement-siding",
        label: "Fiber-cement siding",
        copy: "Lap and panel fiber-cement siding for houses.",
      },
      {
        href: "/barn-siding",
        label: "Barn siding",
        copy: "New metal siding on a barn you already have.",
      },
    ],
  },
  {
    title: "Windows and exterior doors",
    items: [
      {
        href: "/window-replacement",
        label: "Window replacement",
        copy: "Exterior windows, measured to the openings. Doors can be on the same job.",
      },
      {
        href: "/door-replacement",
        label: "Exterior doors",
        copy: "Entry doors you walk through. Not garage doors.",
      },
    ],
  },
  {
    title: "Buildings and additions",
    items: [
      {
        href: "/pole-buildings",
        label: "Pole buildings",
        copy: "New barns, shops, and storage buildings. We build them. We don't sell a kit for you to raise.",
      },
      {
        href: "/garages",
        label: "Garages",
        copy: "Detached garages sized for the vehicles and the door height.",
      },
      {
        href: "/additions",
        label: "Additions",
        copy: "Rooms added onto a house, such as a mudroom or a utility room.",
      },
    ],
  },
  {
    title: "Commercial",
    items: [
      {
        href: "/commercial",
        label: "Commercial exteriors",
        copy: "Metal roofs and metal walls, together or one at a time.",
      },
    ],
  },
] as const;
