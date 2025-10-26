export type ReuseItem = {
  id: string
  title: string
  source: "video" | "blog" | "guide"
  url: string
  description?: string
  category: "recyclable" | "reuse" | "diy"
}

export const REUSE_ITEMS: ReuseItem[] = [
  // ==============================
  // Recyclable (10+ items)
  // ==============================
  {
    id: "ewaste-overview",
    title: "What is E‑waste Recycling? (Overview)",
    source: "guide",
    url: "https://www.epa.gov/recycle/electronics-donation-and-recycling",
    description: "Overview explaining how electronic waste is collected, sorted, and recycled safely.",
    category: "recyclable",
  },
  {
    id: "find-certified-recyclers",
    title: "Find Certified Recyclers (e‑Stewards Directory)",
    source: "blog",
    url: "https://e-stewards.org/find-a-recycler/",
    description: "Locate certified facilities that safely recycle electronics following strict environmental standards.",
    category: "recyclable",
  },
  {
    id: "recycling-process-steps",
    title: "How Electronics Are Recycled",
    source: "blog",
    url: "https://www.instructables.com/How-to-Recycle-Electronics/",
    description: "Step-by-step explanation of how electronics are dismantled and valuable materials recovered.",
    category: "recyclable",
  },
  {
    id: "eco-friendly-ewaste",
    title: "Eco-Friendly E-Waste Disposal Tips",
    source: "blog",
    url: "https://www.greentechmedia.com/articles/read/how-to-recycle-electronics-responsibly",
    description: "Guidelines to dispose of old electronics responsibly and environmentally friendly.",
    category: "recyclable",
  },
  {
    id: "printer-recycling",
    title: "Recycling Printers & Toner Cartridges",
    source: "guide",
    url: "https://www.instructables.com/Upcycling-Old-Printer/",
    description: "Shows how printers and cartridges are recycled and reused to prevent landfill accumulation.",
    category: "recyclable",
  },
  {
    id: "tv-recycling",
    title: "Television Recycling Tips",
    source: "blog",
    url: "https://www.recyclenation.com/2011/03/recycle-old-tv/",
    description: "Tips for safely recycling CRT, LED, and LCD televisions.",
    category: "recyclable",
  },
  {
    id: "appliance-recycling",
    title: "Recycling Large Appliances",
    source: "guide",
    url: "https://www.instructables.com/Repurpose-Old-Appliances/",
    description: "Demonstrates how large household appliances are dismantled and recycled.",
    category: "recyclable",
  },
  {
    id: "mobile-recycling",
    title: "Smartphone Recycling Guide",
    source: "guide",
    url: "https://www.call2recycle.ca/how-to-recycle-your-cell-phone/",
    description: "Detailed instructions for recycling old mobile devices safely.",
    category: "recyclable",
  },
  {
    id: "laptop-recycling",
    title: "Laptop Recycling & Material Recovery",
    source: "blog",
    url: "https://www.instructables.com/Laptop-Recycling-Guide/",
    description: "How to safely recycle laptops and recover valuable metals and plastics.",
    category: "recyclable",
  },
  {
    id: "battery-recycling",
    title: "Battery Recycling & Disposal",
    source: "guide",
    url: "https://www.call2recycle.org/locator/",
    description: "Safe ways to recycle batteries from electronics to prevent pollution.",
    category: "recyclable",
  },

  // ==============================
  // Reuse (10+ items)
  // ==============================
  {
    id: "donate-computers",
    title: "Donate Computers – World Computer Exchange",
    source: "blog",
    url: "https://worldcomputerexchange.org/donate-computers/",
    description: "Give functional devices a second life by donating to children and schools in need.",
    category: "reuse",
  },
  {
    id: "reuse-laptops-students",
    title: "Repurpose Old Laptops for Students",
    source: "blog",
    url: "https://www.makeuseof.com/tag/ways-reuse-old-laptops/",
    description: "Ideas for giving old laptops a second life for learning, coding, or productivity.",
    category: "reuse",
  },
  {
    id: "repurpose-smartphones",
    title: "Repurpose Old Smartphones",
    source: "guide",
    url: "https://www.makeuseof.com/tag/ways-reuse-old-phones/",
    description: "Guide to repurposing old phones as IoT devices, security cams, or remotes.",
    category: "reuse",
  },
  {
    id: "donate-old-devices",
    title: "Donate Old Devices to Charities",
    source: "blog",
    url: "https://www.charitynavigator.org/electronics-donation-guide/",
    description: "Guide for donating old electronics safely to support charitable programs.",
    category: "reuse",
  },
  {
    id: "reuse-printer",
    title: "Reuse Old Printers",
    source: "blog",
    url: "https://www.instructables.com/Upcycling-Old-Printer/",
    description: "Turn old printers into DIY projects or donate to schools.",
    category: "reuse",
  },
  {
    id: "reuse-tv",
    title: "Repurpose Old TVs",
    source: "guide",
    url: "https://www.makeuseof.com/tag/ways-reuse-old-tvs/",
    description: "Creative ways to reuse old TVs for gaming, monitors, or art projects.",
    category: "reuse",
  },
  {
    id: "reuse-appliance",
    title: "Reuse Old Appliances",
    source: "blog",
    url: "https://www.familyhandyman.com/project/repurpose-old-appliances/",
    description: "Ideas to upcycle old household appliances into functional or decorative objects.",
    category: "reuse",
  },
  {
    id: "reuse-smartwatch",
    title: "Repurpose Old Smartwatch or Fitness Tracker",
    source: "guide",
    url: "https://www.makeuseof.com/tag/ways-reuse-old-smartwatches/",
    description: "Reuse old wearables for experiments, notifications, or hobby projects.",
    category: "reuse",
  },
  {
    id: "refurbish-laptop",
    title: "Refurbish Old Laptops",
    source: "guide",
    url: "https://www.instructables.com/Refurbish-Old-Laptops/",
    description: "Step-by-step tutorial to clean, replace parts, and optimize old laptops.",
    category: "reuse",
  },
  {
    id: "reuse-electronics-for-iot",
    title: "Use Old Electronics for IoT Projects",
    source: "guide",
    url: "https://www.instructables.com/IoT-Projects-With-Old-Devices/",
    description: "Learn to use old devices as sensors, smart home tools, or microcontroller projects.",
    category: "reuse",
  },

  // ==============================
  // DIY Projects (10+ items)
  // ==============================
  {
    id: "upgrade-laptop-ssd",
    title: "Upgrade Laptop With SSD",
    source: "guide",
    url: "https://www.instructables.com/Upgrade-an-Old-Laptop-With-an-SSD/",
    description: "Step-by-step guide to replacing a hard drive with SSD to extend device life.",
    category: "diy",
  },
  {
    id: "repair-basics",
    title: "Safe Electronics Repair & ESD Precautions",
    source: "guide",
    url: "https://www.instructables.com/Basics-of-Electronics-Repair/",
    description: "Learn safety practices before attempting any DIY electronics repair.",
    category: "diy",
  },
  {
    id: "pcb-art-upcycling",
    title: "DIY PCB Art & Upcycling Projects",
    source: "blog",
    url: "https://www.instructables.com/search/?q=pcb%20art",
    description: "Creative projects using old circuit boards for art and functional DIY items.",
    category: "diy",
  },
  {
    id: "repair-old-laptop",
    title: "Repair and Restore Old Laptop",
    source: "guide",
    url: "https://www.instructables.com/Repair-Old-Laptop/",
    description: "Tips to revive old laptops and make them functional again.",
    category: "diy",
  },
  {
    id: "phone-repair-basics",
    title: "Phone Repair for Beginners",
    source: "guide",
    url: "https://www.instructables.com/Repair-Old-Smartphones/",
    description: "Step-by-step techniques to repair smartphones safely.",
    category: "diy",
  },
  {
    id: "upgrade-ram-laptop",
    title: "How to Upgrade RAM on Laptop",
    source: "guide",
    url: "https://www.instructables.com/Upgrade-RAM-on-Laptop/",
    description: "Increase memory to boost old laptop performance.",
    category: "diy",
  },
  {
    id: "custom-pc-build",
    title: "DIY Custom PC Build From Old Parts",
    source: "guide",
    url: "https://www.instructables.com/Custom-PC-Build-From-Old-Parts/",
    description: "Turn old computer parts into a fully functional PC for learning or gaming.",
    category: "diy",
  },
  {
    id: "raspberry-pi-old-laptop",
    title: "Convert Old Laptop Into Raspberry Pi Workstation",
    source: "guide",
    url: "https://www.instructables.com/Old-Laptop-Raspberry-Pi-Project/",
    description: "Repurpose old laptops for DIY electronics projects using Raspberry Pi.",
    category: "diy",
  },
  {
    id: "build-diy-tablet",
    title: "DIY Tablet From Old Laptop",
    source: "guide",
    url: "https://www.instructables.com/DIY-Tablet-From-Old-Laptop/",
    description: "Convert old laptops into functional tablets for learning or productivity.",
    category: "diy",
  },
  {
    id: "arduino-old-devices",
    title: "Use Old Electronics With Arduino",
    source: "guide",
    url: "https://www.instructables.com/Arduino-Projects-With-Old-Devices/",
    description: "Combine old electronics with Arduino for unique DIY projects.",
    category: "diy",
  },
]
