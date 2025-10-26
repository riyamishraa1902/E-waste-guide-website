export type RecyclingStep = {
  title: string
  description: string
  image: string
}

export type KnowledgeItem = {
  id: string
  name: string
  image?: string
  hazards: string[]
  recycling?: string[]
  guidelines?: string[]
  recyclingSteps?: RecyclingStep[]
  guidelinesDo?: string[]
  guidelinesDont?: string[]
}

export type KnowledgeCategory = {
  id: string
  title: string
  items: KnowledgeItem[]
}

export const CATEGORIES: KnowledgeCategory[] = [
  // ===============================
  // LARGE APPLIANCES
  // ===============================
  {
    id: "large-appliances",
    title: "Large Appliances",
    items: [
      {
        id: "refrigerator",
        name: "Refrigerator",
        image: "/large-appliance-refrigerator.jpg",
        hazards: [
          "Refrigerant gases can harm the ozone layer",
          "Compressor oil can be hazardous",
          "Sharp metal edges when dismantled",
        ],
        recyclingSteps: [
          {
            title: "Intake & Assessment",
            description: "Units are inspected for leaks and safe handling procedures.",
            image: "/refrigerator-intake.jpg",
          },
          {
            title: "Refrigerant Recovery",
            description: "Technicians recover refrigerant using certified equipment.",
            image: "/refrigerant-recovery.jpg",
          },
          {
            title: "Safe Dismantling",
            description: "Doors, shelves, and insulation are removed in controlled areas.",
            image: "/safe-dismantling.jpg",
          },
          {
            title: "Material Segregation",
            description: "Metals, plastics, and foam are separated for recycling.",
            image: "/material-segregation.jpg",
          },
          {
            title: "Responsible Disposal",
            description: "Non-recyclables are disposed of per environmental rules.",
            image: "/responsible-disposal.jpg",
          },
        ],
        guidelinesDo: [
          "Keep the unit upright; schedule a certified pickup",
          "Clear food and removable parts before transport",
        ],
        guidelinesDont: ["Do not puncture coils", "Do not drain coolant yourself"],
      },
      {
        id: "washing-machine",
        name: "Washing Machine",
        image: "/washing_machine.jpeg",
        hazards: ["Heavy to lift; risk of injury", "Capacitors can hold charge", "Electrical components"],
        recyclingSteps: [
          {
            title: "Pre-check",
            description: "Disconnect from water and power supply safely.",
            image: "/wm-precheck.jpg",
          },
          {
            title: "Draining & Cleaning",
            description: "Drain leftover water and clean for handling.",
            image: "/wm-cleaning.jpg",
          },
          {
            title: "Component Dismantling",
            description: "Motor, drum, and body panels removed for sorting.",
            image: "/wm-dismantle.jpg",
          },
          {
            title: "Material Recovery",
            description: "Metals and plastics sent to dedicated recyclers.",
            image: "/wm-recovery.jpg",
          },
          {
            title: "Final Disposal",
            description: "Non-recyclables handled per safety standards.",
            image: "/wm-disposal.jpg",
          },
        ],
        guidelinesDo: ["Disconnect hoses properly", "Use proper trolleys for moving"],
        guidelinesDont: ["Do not throw or drop", "Avoid storing in damp areas"],
      },
      {
        id: "air-conditioner",
        name: "Air Conditioner",
        image: "/home-air-conditioner.png",
        hazards: ["Refrigerants pose environmental risks", "High-voltage capacitors", "Sharp fins"],
        recyclingSteps: [
          {
            title: "System Inspection",
            description: "Technicians check refrigerant levels and leaks.",
            image: "/ac-inspection.jpg",
          },
          {
            title: "Refrigerant Recovery",
            description: "Certified equipment collects and stores refrigerants.",
            image: "/ac-recovery.jpg",
          },
          {
            title: "Unit Disassembly",
            description: "Compressor, coils, and electronics are separated.",
            image: "/ac-disassembly.jpg",
          },
          {
            title: "Material Segregation",
            description: "Copper, steel, and aluminum sorted for recycling.",
            image: "/ac-segregation.jpg",
          },
          {
            title: "Safe Disposal",
            description: "Residual waste is treated per environmental norms.",
            image: "/ac-disposal.jpg",
          },
        ],
        guidelinesDo: ["Schedule pickup with certified handlers", "Keep unit upright during transport"],
        guidelinesDont: ["Do not cut pipes", "Avoid releasing gas yourself"],
      },
      {
        id: "microwave-oven",
        name: "Microwave Oven",
        image: "/microwave.jpeg",
        hazards: ["High-voltage capacitors", "Glass and metal parts", "Microwave radiation risk if damaged"],
        recyclingSteps: [
          {
            title: "Unplug & Cool Down",
            description: "Ensure the oven is cool and unplugged before handling.",
            image: "/microwave-prep.jpg",
          },
          {
            title: "Door & Tray Removal",
            description: "Remove glass tray and door carefully to prevent breakage.",
            image: "/microwave-door.jpg",
          },
          {
            title: "Component Dismantling",
            description: "Capacitor and magnetron safely extracted by technicians.",
            image: "/microwave-dismantle.jpg",
          },
          {
            title: "Metal & Plastic Sorting",
            description: "Outer shell and internal metals separated for recycling.",
            image: "/microwave-sorting.jpg",
          },
          {
            title: "Responsible Disposal",
            description: "Hazardous materials sent to specialized facilities.",
            image: "/microwave-disposal.jpg",
          },
        ],
        guidelinesDo: ["Ensure unit is unplugged", "Transport with glass removed"],
        guidelinesDont: ["Do not break magnetron", "Avoid exposure to internal components"],
      },
      {
        id: "dishwasher",
        name: "Dishwasher",
        image: "/dishwasher.jpeg",
        hazards: ["Water leakage risk", "Sharp metal edges", "Electrical connections"],
        recyclingSteps: [
          {
            title: "Disconnect Utilities",
            description: "Detach water and power lines safely.",
            image: "/dishwasher-disconnect.jpg",
          },
          {
            title: "Drain Residual Water",
            description: "Empty and dry before transport.",
            image: "/dishwasher-drain.jpg",
          },
          {
            title: "Dismantling",
            description: "Racks, motor, and body panels separated.",
            image: "/dishwasher-dismantle.jpg",
          },
          {
            title: "Material Recovery",
            description: "Plastic, metal, and electronics sorted.",
            image: "/dishwasher-recovery.jpg",
          },
          {
            title: "Eco Disposal",
            description: "Non-recyclables handled as per policy.",
            image: "/dishwasher-disposal.jpg",
          },
        ],
        guidelinesDo: ["Ensure it's dry before transport", "Label fragile parts"],
        guidelinesDont: ["Do not bend cords", "Avoid rough handling"],
      },
      {
        id: "water-heater",
        name: "Water Heater",
        image: "/waterheater.jpeg",
        hazards: ["Pressurized tank explosion risk", "Electrical shock hazard"],
        recyclingSteps: [
          {
            title: "Pressure Release",
            description: "Ensure water and pressure are released before removal.",
            image: "/heater-release.jpg",
          },
          {
            title: "Disconnect Power & Water",
            description: "Safely disconnect from all sources.",
            image: "/heater-disconnect.jpg",
          },
          {
            title: "Shell Dismantling",
            description: "Outer body and insulation removed.",
            image: "/heater-dismantle.jpg",
          },
          {
            title: "Material Segregation",
            description: "Steel and copper sent for recovery.",
            image: "/heater-segregation.jpeg",
          },
          {
            title: "Final Disposal",
            description: "Residual insulation safely treated.",
            image: "/heater-disposal.jpeg",
          },
        ],
        guidelinesDo: ["Let it cool before removing", "Call professionals for uninstallation"],
        guidelinesDont: ["Do not open pressurized tanks", "Avoid cutting pipes"],
      },
      {
        id: "oven",
        name: "Electric Oven",
        image: "/electricoven.jpeg",
        hazards: ["High heat residuals", "Sharp edges", "Glass panels"],
        recyclingSteps: [
          {
            title: "Cooling & Cleaning",
            description: "Let the oven cool and remove all trays.",
            image: "/oven-cool.jpeg",
          },
          {
            title: "Disconnection",
            description: "Unplug and prepare for dismantling.",
            image: "/oven-unplug.jpeg",
          },
          {
            title: "Dismantling",
            description: "Remove heating elements and panels.",
            image: "/oven-dismantle.jpeg",
          },
          {
            title: "Sorting",
            description: "Separate metal frame and wiring for recycling.",
            image: "/oven-sorting.jpeg",
          },
          {
            title: "Eco Disposal",
            description: "Dispose non-recyclable materials responsibly.",
            image: "/oven-disposal.jpeg",
          },
        ],
        guidelinesDo: ["Remove detachable trays", "Ensure oven is unplugged"],
        guidelinesDont: ["Do not spray water inside", "Avoid bending heating elements"],
      },
    ],
  },

  // ===============================
  // SMALL APPLIANCES
  // ===============================
  {
    id: "small-appliances",
    title: "Small Appliances",
    items: [
      {
        id: "toaster",
        name: "Toaster",
        image: "/small-appliance-toaster.jpg",
        hazards: ["Heating elements and sharp edges", "Crumbs can ignite if mishandled"],
        recyclingSteps: [
          {
            title: "Preparation",
            description: "Unplug and ensure the unit is cool and clean.",
            image: "/toaster-prep.jpg",
          },
          {
            title: "Collection",
            description: "Drop at an e-waste point or schedule pickup.",
            image: "/collection-point.jpg",
          },
          {
            title: "Dismantling",
            description: "Covers removed; heating elements separated.",
            image: "/dismantling.jpg",
          },
          {
            title: "Sorting",
            description: "Metals and plastics segregated for processing.",
            image: "/sorting.jpg",
          },
          {
            title: "Recycling",
            description: "Materials go to their dedicated recovery streams.",
            image: "/recycling-stream.jpg",
          },
        ],
        guidelinesDo: ["Use a collection program", "Keep plug and cord secured"],
        guidelinesDont: ["Do not dispose in household bins", "Do not smash to separate parts"],
      },
      {
        id: "iron",
        name: "Electric Iron",
        image: "/small-appliance-iron.jpg",
        hazards: ["Residual heat burns", "Capacitors and wiring"],
        recyclingSteps: [
          {
            title: "Cooling",
            description: "Let the iron cool completely.",
            image: "/iron-cool.jpg",
          },
          {
            title: "Unplug & Pack",
            description: "Unplug and wrap cord neatly.",
            image: "/iron-pack.jpg",
          },
          {
            title: "Disassembly",
            description: "Technicians separate plate and circuit.",
            image: "/iron-disassembly.jpg",
          },
          {
            title: "Sorting",
            description: "Metal soleplate and plastic body recycled separately.",
            image: "/iron-sorting.jpg",
          },
          {
            title: "Final Disposal",
            description: "Residual parts disposed of safely.",
            image: "/iron-disposal.jpg",
          },
        ],
        guidelinesDo: ["Let it cool first", "Label for e-waste pickup"],
        guidelinesDont: ["Do not burn cords", "Avoid direct landfill dumping"],
      },
      {
        id: "mixer",
        name: "Mixer/Blender",
        image: "/small-appliance-mixer.jpg",
        hazards: ["Sharp blades", "Motor windings contain copper"],
        recyclingSteps: [
          {
            title: "Preparation",
            description: "Detach jar and clean before disposal.",
            image: "/mixer-prep.jpg",
          },
          {
            title: "Blade Removal",
            description: "Blades carefully separated to avoid injury.",
            image: "/mixer-blade.jpg",
          },
          {
            title: "Motor Dismantling",
            description: "Motor windings removed for copper recovery.",
            image: "/mixer-motor.jpeg",
          },
          {
            title: "Plastic Sorting",
            description: "Plastic parts sent to polymer recyclers.",
            image: "/mixer-plastic.jpeg",
          },
          {
            title: "Disposal",
            description: "Hazardous parts treated responsibly.",
            image: "/mixer-disposal.jpeg",
          },
        ],
        guidelinesDo: ["Cover blades when packing", "Use protective gloves if needed"],
        guidelinesDont: ["Do not throw in trash", "Avoid washing motor unit"],
      },
      {
        id: "hair-dryer",
        name: "Hair Dryer",
        image: "/small-appliance-hairdryer.jpeg",
        hazards: ["Heating coil can retain heat", "Electrical wires"],
        recyclingSteps: [
          {
            title: "Unplug & Cool",
            description: "Allow to cool before handling.",
            image: "/hairdryer-cool.jpeg",
          },
          {
            title: "Collection",
            description: "Drop at nearest e-waste bin.",
            image: "/hairdryer-collection.jpeg",
          },
          {
            title: "Disassembly",
            description: "Separate fan, motor, and casing.",
            image: "/hairdryer-disassembly.jpeg",
          },
          {
            title: "Sorting",
            description: "Metal coils and plastic shells sorted.",
            image: "/hairdryer-sorting.jpeg",
          },
          {
            title: "Recycling",
            description: "Reusable metals and plastics sent for recovery.",
            image: "/hairdryer-recycling.jpeg",
          },
        ],
        guidelinesDo: ["Ensure unplugged before disposal"],
        guidelinesDont: ["Do not cut cords", "Avoid using damaged devices"],
      },
      {
        id: "electric-kettle",
        name: "Electric Kettle",
        image: "/electric-kettle.jpeg",
        hazards: ["Residual heat", "Electrical components"],
        recyclingSteps: [
          {
            title: "Cool & Clean",
            description: "Empty and cool before disposal.",
            image: "/kettle-cool.jpeg",
          },
          {
            title: "Remove Lid & Base",
            description: "Detach base and cord before recycling.",
            image: "/kettle-remove.jpeg",
          },
          {
            title: "Disassembly",
            description: "Metal and plastic separated for recovery.",
            image: "/kettle-dismantle.jpeg",
          },
          {
            title: "Sorting",
            description: "Metals sent to smelters; plastics to recyclers.",
            image: "/kettle-sorting.jpeg",
          },
          {
            title: "Final Disposal",
            description: "Non-recyclables safely discarded.",
            image: "/kettle-disposal.jpeg",
          },
        ],
        guidelinesDo: ["Ensure dry before handling"],
        guidelinesDont: ["Avoid mixing with household waste"],
      },
      {
        id: "vacuum-cleaner",
        name: "Vacuum Cleaner",
        image: "/vacuum-cleaner.jpeg",
        hazards: ["Motor dust contamination", "Plastic hose and filters"],
        recyclingSteps: [
          {
            title: "Clean & Empty",
            description: "Remove dust bag and clean filters.",
            image: "/vacuum-clean.jpeg",
          },
          {
            title: "Cord Removal",
            description: "Unplug and wind cord properly.",
            image: "/vacuum-cord.jpeg",
          },
          {
            title: "Dismantling",
            description: "Motor, body, and wheels separated.",
            image: "/vacuum-dismantle.jpeg",
          },
          {
            title: "Sorting",
            description: "Plastic body and metal parts sorted.",
            image: "/vacuum-sorting.jpeg",
          },
          {
            title: "Recycling",
            description: "Parts sent to recycling stream.",
            image: "/vacuum-recycling.jpeg",
          },
        ],
        guidelinesDo: ["Empty dust container", "Label before pickup"],
        guidelinesDont: ["Do not burn filter", "Avoid water contact"],
      },
      {
        id: "coffee-maker",
        name: "Coffee Maker",
        image: "/coffee-maker.jpeg",
        hazards: ["Hotplate retains heat", "Electrical wiring"],
        recyclingSteps: [
          {
            title: "Cool & Drain",
            description: "Let it cool and remove water tank.",
            image: "/coffee-cool.jpeg",
          },
          {
            title: "Disassembly",
            description: "Separate glass, heater, and motor.",
            image: "/coffee-dismantle.jpeg",
          },
          {
            title: "Sorting",
            description: "Metals, glass, and plastics sorted.",
            image: "/coffee-sorting.jpeg",
          },
          {
            title: "Recycling",
            description: "Usable materials recycled.",
            image: "/coffee-recycle.jpeg",
          },
          {
            title: "Safe Disposal",
            description: "Hazardous residues properly handled.",
            image: "/coffee-dispose.jpeg",
          },
        ],
        guidelinesDo: ["Drain all water", "Handle glass parts carefully"],
        guidelinesDont: ["Do not break carafe", "Avoid short-circuiting base"],
      },
    ],
  },

  // ===============================
  // IT EQUIPMENT
  // ===============================
  {
    id: "it-equipment",
    title: "IT Equipment",
    items: [
      {
        id: "laptop",
        name: "Laptop",
        image: "/modern-laptop-workspace.jpeg",
        hazards: ["Lithium battery fire risk", "Data privacy on storage"],
        recyclingSteps: [
          {
            title: "Data Reset",
            description: "Backup and factory reset the device.",
            image: "/laptop-reset.png",
          },
          {
            title: "Battery Handling",
            description: "Remove user-removable batteries; isolate if swollen.",
            image: "/battery-handling.jpeg",
          },
          {
            title: "Component Recovery",
            description: "Boards, RAM, and storage extracted for reuse.",
            image: "/component-recovery.jpeg",
          },
          {
            title: "Material Sorting",
            description: "Aluminum, plastics, and glass separated.",
            image: "/material-sorting.jpeg",
          },
          {
            title: "Responsible Disposal",
            description: "Hazardous residues handled per regulation.",
            image: "/hazardous-handling.jpeg",
          },
        ],
        guidelinesDo: ["Enable 'Erase all content'", "Use ESD-safe handling if possible"],
        guidelinesDont: ["Do not crush batteries", "Do not puncture cells"],
      },
      {
        id: "smartphone",
        name: "Smartphone",
        image: "/modern-smartphone.png",
        hazards: ["Swollen Li-ion batteries may ignite", "Heavy metals on PCB"],
        recyclingSteps: [
          {
            title: "Backup & Reset",
            description: "Backup data and perform a factory reset.",
            image: "/smartphone-reset.png",
          },
          {
            title: "Battery Check",
            description: "Isolate swollen or damaged batteries.",
            image: "/martphone-battery.jpeg",
          },
          {
            title: "Dismantling",
            description: "Technicians separate screen, PCB, and casing.",
            image: "/smartphone-dismantle..jpeg",
          },
          {
            title: "Sorting",
            description: "Metals and plastics sorted for recovery.",
            image: "/smartphone-sorting.jpeg",
          },
          {
            title: "Recycling",
            description: "Gold and copper recovered from boards.",
            image: "/smartphone-recycle.jpeg",
          },
        ],
        guidelinesDo: ["Power off before handling", "Drop at official center"],
        guidelinesDont: ["Do not puncture batteries", "Avoid water exposure"],
      },
      {
        id: "printer",
        name: "Printer",
        image: "/office-printer.png",
        hazards: ["Toner can irritate lungs/skin", "Power supply capacitors"],
        recyclingSteps: [
          {
            title: "Cartridge Removal",
            description: "Remove ink or toner cartridges safely.",
            image: "/printer-cartridge.jpeg",
          },
          {
            title: "Outer Shell Removal",
            description: "Detach covers and trays for recycling.",
            image: "/printer-shell.jpeg",
          },
          {
            title: "Component Sorting",
            description: "Separate plastic, metal, and PCB parts.",
            image: "/printer-sorting.jpeg",
          },
          {
            title: "Recycling",
            description: "Toner and cartridges processed separately.",
            image: "/printer-recycle.jpeg",
          },
          {
            title: "Safe Disposal",
            description: "Residual toner dust safely discarded.",
            image: "/printer-dispose.jpeg",
          },
        ],
        guidelinesDo: ["Seal cartridges", "Clean spills with gloves"],
        guidelinesDont: ["Do not burn toner", "Avoid breaking cartridges"],
      },
      {
        id: "monitor",
        name: "Monitor",
        image: "/computer-monitor.jpeg",
        hazards: ["LCD contains mercury", "Fragile glass screen"],
        recyclingSteps: [
          {
            title: "Unplug & Prepare",
            description: "Disconnect all cables and pack safely.",
            image: "/monitor-unplug.jpeg",
          },
          {
            title: "Screen Separation",
            description: "Glass and LCD layers separated.",
            image: "/monitor-screen.jpeg",
          },
          {
            title: "Circuit Board Removal",
            description: "PCBs extracted for recovery.",
            image: "/monitor-pcb.jpeg",
          },
          {
            title: "Material Sorting",
            description: "Glass, plastic, and metal separated.",
            image: "/material-segregation.jpg",
          },
          {
            title: "Responsible Disposal",
            description: "Hazardous parts sent to special recyclers.",
            image: "/monitor-disposal.jpeg",
          },
        ],
        guidelinesDo: ["Handle with care", "Keep upright"],
        guidelinesDont: ["Do not smash screens", "Avoid heat exposure"],
      },
      {
        id: "keyboard",
        name: "Keyboard",
        image: "/computer-keyboard.jpg",
        hazards: ["Dust buildup", "Electronic PCB waste"],
        recyclingSteps: [
          {
            title: "Cleaning",
            description: "Clean and remove detachable keys.",
            image: "/keyboard-clean.jpg",
          },
          {
            title: "Disassembly",
            description: "Separate plastic frame and circuit membrane.",
            image: "/keyboard-dismantle.jpg",
          },
          {
            title: "Sorting",
            description: "Plastics and small circuits separated.",
            image: "/keyboard-sorting.jpeg",
          },
          {
            title: "Recycling",
            description: "Plastic keys melted for reuse.",
            image: "/keyboard-recycle.jpeg",
          },
          {
            title: "Final Disposal",
            description: "Tiny residues treated responsibly.",
            image: "/keyboard-dispose.jpeg",
          },
        ],
        guidelinesDo: ["Keep dry and clean"],
        guidelinesDont: ["Avoid burning plastic", "Do not break PCB manually"],
      },
      {
        id: "router",
        name: "Wi-Fi Router",
        image: "/wifi-router.jpg",
        hazards: ["Small lithium cells", "Electronic circuit boards"],
        recyclingSteps: [
          {
            title: "Unplug & Reset",
            description: "Power off and factory reset device.",
            image: "/router-reset.jpg",
          },
          {
            title: "Disassembly",
            description: "Outer casing removed for circuit access.",
            image: "/router-dismantle.jpg",
          },
          {
            title: "Board Recovery",
            description: "PCBs collected for precious metal recovery.",
            image: "/router-board.jpg",
          },
          {
            title: "Sorting",
            description: "Plastic housing sent for recycling.",
            image: "/router-sorting.jpg",
          },
          {
            title: "Disposal",
            description: "Non-recyclables disposed per e-waste norms.",
            image: "/router-disposal.jpg",
          },
        ],
        guidelinesDo: ["Label device before drop-off"],
        guidelinesDont: ["Do not expose to heat", "Avoid manual board burning"],
      },
      {
        id: "tablet",
        name: "Tablet",
        image: "/tablet-device.jpg",
        hazards: ["Lithium battery", "Fragile screen", "Heavy metals in circuits"],
        recyclingSteps: [
          {
            title: "Data Backup",
            description: "Backup data before factory reset.",
            image: "/tablet-backup.jpg",
          },
          {
            title: "Battery Isolation",
            description: "Battery removed safely to prevent fire.",
            image: "/tablet-battery.jpg",
          },
          {
            title: "Component Sorting",
            description: "Screen, PCB, and casing separated.",
            image: "/tablet-sorting.jpg",
          },
          {
            title: "Material Recovery",
            description: "Aluminum and glass recovered for reuse.",
            image: "/tablet-recovery.jpg",
          },
          {
            title: "Responsible Disposal",
            description: "Toxic residues handled per standards.",
            image: "/tablet-disposal.jpg",
          },
        ],
        guidelinesDo: ["Erase personal data", "Pack in padded material"],
        guidelinesDont: ["Avoid bending screen", "Do not puncture battery"],
      },
    ],
  },
]
