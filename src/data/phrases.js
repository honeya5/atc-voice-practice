export const scenarios = [
  {
    id: 1,
    category: "takeoff",
    difficulty: "beginner",
    atc_message: "Golf Bravo Alpha, runway two seven, cleared for takeoff, wind two seven zero at one zero",
    expected_readback: "Runway two seven, cleared for takeoff, Golf Bravo Alpha",
    key_elements: [
      { id: "runway", text: "runway two seven", weight: 30, error_type: "wrong_runway" },
      { id: "clearance", text: "cleared for takeoff", weight: 40, error_type: "wrong_clearance" },
      { id: "callsign", text: "Golf Bravo Alpha", weight: 30, error_type: "missing_callsign" }
    ],
    hint: "Always end your readback with your callsign."
  },
  {
    id: 2,
    category: "landing",
    difficulty: "beginner",
    atc_message: "Golf Bravo Alpha, runway three six, cleared to land, wind three six zero at eight",
    expected_readback: "Runway three six, cleared to land, Golf Bravo Alpha",
    key_elements: [
      { id: "runway", text: "runway three six", weight: 30, error_type: "wrong_runway" },
      { id: "clearance", text: "cleared to land", weight: 40, error_type: "wrong_clearance" },
      { id: "callsign", text: "Golf Bravo Alpha", weight: 30, error_type: "missing_callsign" }
    ],
    hint: "Cleared to land — not cleared for landing. Exact words matter."
  },
  {
    id: 3,
    category: "taxi",
    difficulty: "beginner",
    atc_message: "Golf Bravo Alpha, taxi to runway two seven via taxiway alpha, hold short of runway one eight",
    expected_readback: "Taxi to runway two seven via alpha, hold short runway one eight, Golf Bravo Alpha",
    key_elements: [
      { id: "destination", text: "runway two seven", weight: 25, error_type: "wrong_runway" },
      { id: "taxiway", text: "via alpha", weight: 25, error_type: "wrong_taxiway" },
      { id: "holdshort", text: "hold short runway one eight", weight: 25, error_type: "missing_holdshort" },
      { id: "callsign", text: "Golf Bravo Alpha", weight: 25, error_type: "missing_callsign" }
    ],
    hint: "Always read back hold short instructions — they are mandatory."
  },
  {
    id: 4,
    category: "altitude",
    difficulty: "intermediate",
    atc_message: "Golf Bravo Alpha, climb and maintain flight level three five zero",
    expected_readback: "Climb and maintain flight level three five zero, Golf Bravo Alpha",
    key_elements: [
      { id: "instruction", text: "climb and maintain", weight: 30, error_type: "wrong_instruction" },
      { id: "altitude", text: "flight level three five zero", weight: 40, error_type: "wrong_altitude" },
      { id: "callsign", text: "Golf Bravo Alpha", weight: 30, error_type: "missing_callsign" }
    ],
    hint: "Use flight level for altitudes above transition altitude."
  },
  {
    id: 5,
    category: "frequency",
    difficulty: "intermediate",
    atc_message: "Golf Bravo Alpha, contact approach on one two four decimal four",
    expected_readback: "Contact approach one two four decimal four, Golf Bravo Alpha",
    key_elements: [
      { id: "unit", text: "approach", weight: 30, error_type: "wrong_unit" },
      { id: "frequency", text: "one two four decimal four", weight: 40, error_type: "wrong_frequency" },
      { id: "callsign", text: "Golf Bravo Alpha", weight: 30, error_type: "missing_callsign" }
    ],
    hint: "Say each digit individually for frequencies."
  },
  {
    id: 6,
    category: "heading",
    difficulty: "intermediate",
    atc_message: "Golf Bravo Alpha, turn left heading two seven zero",
    expected_readback: "Turn left heading two seven zero, Golf Bravo Alpha",
    key_elements: [
      { id: "direction", text: "turn left", weight: 30, error_type: "wrong_direction" },
      { id: "heading", text: "heading two seven zero", weight: 40, error_type: "wrong_heading" },
      { id: "callsign", text: "Golf Bravo Alpha", weight: 30, error_type: "missing_callsign" }
    ],
    hint: "Always specify left or right when given a heading."
  },
  {
    id: 7,
    category: "squawk",
    difficulty: "advanced",
    atc_message: "Golf Bravo Alpha, squawk seven seven zero zero",
    expected_readback: "Squawk seven seven zero zero, Golf Bravo Alpha",
    key_elements: [
      { id: "squawk", text: "squawk", weight: 30, error_type: "missing_squawk" },
      { id: "code", text: "seven seven zero zero", weight: 40, error_type: "wrong_code" },
      { id: "callsign", text: "Golf Bravo Alpha", weight: 30, error_type: "missing_callsign" }
    ],
    hint: "Read each squawk digit individually."
  },
  {
    id: 8,
    category: "holding",
    difficulty: "advanced",
    atc_message: "Golf Bravo Alpha, hold at ALPHA fix, inbound track zero nine zero, right turns, expect further clearance at one four three zero",
    expected_readback: "Hold at ALPHA, inbound zero nine zero, right turns, Golf Bravo Alpha",
    key_elements: [
      { id: "fix", text: "hold at alpha", weight: 25, error_type: "wrong_fix" },
      { id: "track", text: "inbound zero nine zero", weight: 25, error_type: "wrong_track" },
      { id: "turns", text: "right turns", weight: 25, error_type: "wrong_turns" },
      { id: "callsign", text: "Golf Bravo Alpha", weight: 25, error_type: "missing_callsign" }
    ],
    hint: "Holding instructions must be read back completely."
  }
]

export const difficultyLevels = ["beginner", "intermediate", "advanced"]

export const errorTypes = {
  missing_callsign: "Missing callsign",
  wrong_runway: "Wrong runway number",
  wrong_clearance: "Wrong clearance type",
  wrong_altitude: "Wrong altitude",
  wrong_heading: "Wrong heading",
  wrong_frequency: "Wrong frequency",
  wrong_direction: "Wrong direction",
  wrong_taxiway: "Wrong taxiway",
  missing_holdshort: "Missing hold short instruction",
  wrong_instruction: "Wrong instruction type",
  wrong_unit: "Wrong ATC unit",
  wrong_code: "Wrong transponder code",
  missing_squawk: "Missing squawk instruction",
  wrong_fix: "Wrong holding fix",
  wrong_track: "Wrong inbound track",
  wrong_turns: "Wrong turn direction"
}