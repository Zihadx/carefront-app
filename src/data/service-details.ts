import { serviceDetailSchema, type ServiceDetail } from "@/lib/validation/practice";
import { PRACTICES } from "@/data/practices";

/**
 * Service detail content (brief §22), keyed by practice id then service id.
 *
 * Kept in its own file rather than inflating `practices.ts`: detail content
 * is long-form and only needed on a detail route, while `practices.ts` is
 * read by nearly every page.
 *
 * All content is fictional demo content. Note what is deliberately absent:
 * no guaranteed outcomes, no success percentages, no "permanent" or
 * "painless" claims, and no suggestion that reading a page substitutes for
 * an examination. Optional sections (`timeline`, `whatToExpect`) are simply
 * omitted where they don't apply rather than padded.
 */

type PracticeServiceDetails = Record<string, ServiceDetail>;

const lumaDentalStudio: PracticeServiceDetails = {
  veneers: {
    whatItIs:
      "Veneers are thin, custom-made shells bonded to the front surface of a tooth. They change the shape, colour, and apparent alignment of teeth without moving them.",
    whoMayConsider: [
      "Teeth that are chipped, worn, or uneven in shape",
      "Discolouration that has not responded to whitening",
      "Small gaps between front teeth",
      "Teeth that look shorter than you would like",
    ],
    benefits: [
      "Change the colour and shape of visible teeth",
      "Address several cosmetic concerns in one treatment plan",
      "A finish matched to the rest of your teeth",
    ],
    howItWorks: [
      {
        title: "Consultation and assessment",
        description:
          "We examine your teeth and gums, discuss what you would like to change, and confirm whether veneers are a sensible option for you.",
      },
      {
        title: "Planning and preview",
        description:
          "We design the proposed shape and shade, and show you a preview so you can give feedback before anything is prepared.",
      },
      {
        title: "Tooth preparation",
        description:
          "A thin layer of enamel is removed so the veneer sits flush. This step is not reversible, which is why the planning stage matters.",
      },
      {
        title: "Fitting",
        description:
          "Your veneers are bonded in place, checked against your bite, and adjusted as needed.",
      },
    ],
    whatToExpect:
      "Preparation and fitting are carried out under local anaesthetic. Some sensitivity to hot and cold in the days afterwards is common. Temporary veneers are worn between appointments.",
    timeline: [
      { label: "Appointments", value: "3–4 visits" },
      { label: "Typical duration", value: "4–8 weeks" },
      { label: "Recovery", value: "No downtime; brief sensitivity common" },
    ],
    faqs: [
      {
        question: "How long do veneers last?",
        answer:
          "Longevity varies considerably between people, depending on the material used, your bite, and habits such as grinding. Your dentist can give you a realistic expectation for your situation at consultation.",
      },
      {
        question: "Is the preparation reversible?",
        answer:
          "No. Because a layer of enamel is removed, teeth prepared for veneers will always need to be covered. This is discussed in detail before you commit.",
      },
      {
        question: "Will they match my other teeth?",
        answer:
          "Shade matching is part of the planning stage. If you are also considering whitening, it is usually done before veneers are made, since veneers do not change colour afterwards.",
      },
    ],
    providerIds: ["daniel-oyelaran", "amara-voss"],
    relatedServiceIds: ["whitening", "smile-makeovers"],
  },

  invisalign: {
    whatItIs:
      "A course of clear, removable aligners worn over the teeth. Each set moves teeth slightly, and you progress through the series until treatment is complete.",
    whoMayConsider: [
      "Crowded or crooked teeth",
      "Gaps between teeth",
      "A preference for something less visible than fixed braces",
      "Relapse after previous orthodontic treatment",
    ],
    benefits: [
      "Move teeth without fixed metal brackets",
      "Aligners are removable for eating and cleaning",
      "A planned sequence you can see before starting",
    ],
    howItWorks: [
      {
        title: "Assessment and scan",
        description:
          "We check whether aligners are suitable for your case, then take a digital scan of your teeth.",
      },
      {
        title: "Treatment plan",
        description:
          "A step-by-step plan is produced showing how your teeth are expected to move, and roughly how long it should take.",
      },
      {
        title: "Wearing your aligners",
        description:
          "You change to a new set on a schedule your dentist sets. Aligners need to be worn for most of the day to stay on track.",
      },
      {
        title: "Review and retention",
        description:
          "We review progress periodically. Once finished, a retainer is needed to hold the result.",
      },
    ],
    whatToExpect:
      "Aligners feel tight for a day or two after each change. Some people notice a temporary lisp in the first week. They must be removed to eat or drink anything other than water.",
    timeline: [
      { label: "Typical duration", value: "6–18 months" },
      { label: "Daily wear", value: "20–22 hours" },
      { label: "Reviews", value: "Every 6–10 weeks" },
    ],
    faqs: [
      {
        question: "Is it suitable for every case?",
        answer:
          "No. Aligners work well for many cases but not all — some bite issues are better treated another way. An assessment is the only way to know whether it suits your teeth.",
      },
      {
        question: "What happens if I do not wear them enough?",
        answer:
          "Treatment slows down and teeth may not track as planned, which can extend the overall timeline or require new aligners.",
      },
      {
        question: "Will I need a retainer afterwards?",
        answer:
          "Yes. Teeth tend to drift back over time without retention, so a retainer is part of the plan rather than an optional extra.",
      },
    ],
    providerIds: ["hana-petrova", "daniel-oyelaran"],
    relatedServiceIds: ["smile-makeovers", "whitening"],
  },

  whitening: {
    whatItIs:
      "Whitening uses a peroxide-based gel to lift staining from within the tooth. We offer supervised in-practice treatment and custom take-home trays.",
    whoMayConsider: [
      "General dulling or yellowing with age",
      "Staining from coffee, tea, red wine, or smoking",
      "Wanting a brighter starting point before other cosmetic work",
    ],
    benefits: [
      "Lift surface and deeper staining",
      "A supervised alternative to over-the-counter products",
      "Take-home option for gradual change at your own pace",
    ],
    howItWorks: [
      {
        title: "Check-up first",
        description:
          "We check for decay and gum problems. Whitening over an untreated problem can cause pain and poor results.",
      },
      {
        title: "Shade record",
        description: "We record your starting shade so the change is measurable rather than guessed at.",
      },
      {
        title: "Treatment",
        description:
          "Either applied in practice, or with custom trays you use at home to a schedule we set.",
      },
      {
        title: "Review",
        description: "We check the result and discuss how to maintain it.",
      },
    ],
    whatToExpect:
      "Temporary sensitivity to cold is the most common side effect and usually settles within a few days. Existing crowns, veneers, and fillings do not change colour, so they may need replacing to match.",
    timeline: [
      { label: "In-practice", value: "About 90 minutes" },
      { label: "Take-home", value: "2–4 weeks" },
      { label: "Recovery", value: "No downtime" },
    ],
    faqs: [
      {
        question: "How white will my teeth get?",
        answer:
          "This varies a great deal between individuals and depends on the type of staining. We record a starting shade and discuss a realistic expectation rather than promising a specific result.",
      },
      {
        question: "Does it damage enamel?",
        answer:
          "Supervised whitening at appropriate concentrations is widely used in dentistry. Your dentist will discuss the evidence and any risks specific to your teeth.",
      },
      {
        question: "How long does it last?",
        answer:
          "It gradually fades, faster if you regularly consume staining food and drink. Top-up treatment is common.",
      },
    ],
    providerIds: ["hana-petrova", "daniel-oyelaran"],
    relatedServiceIds: ["veneers", "smile-makeovers"],
  },

  "dental-implants": {
    whatItIs:
      "An implant is a small titanium post placed into the jawbone to replace the root of a missing tooth. A crown is then attached to it.",
    whoMayConsider: [
      "A missing tooth you would like replaced with something fixed",
      "A tooth that cannot be saved and needs removing",
      "Difficulty with a removable denture",
    ],
    benefits: [
      "A replacement tooth that stays in place",
      "Does not rely on altering the teeth either side",
      "Restores chewing on that side of the mouth",
    ],
    howItWorks: [
      {
        title: "Assessment and imaging",
        description:
          "We assess bone quality and quantity, usually with a 3D scan, and review your general health.",
      },
      {
        title: "Placement",
        description:
          "The implant is placed into the jawbone under local anaesthetic. Sedation is available if you would prefer it.",
      },
      {
        title: "Healing",
        description:
          "The implant integrates with the bone over several months. A temporary tooth can usually be provided during this time.",
      },
      {
        title: "Restoration",
        description: "A custom crown is made and fitted onto the implant.",
      },
    ],
    whatToExpect:
      "Swelling and discomfort for several days after placement is normal and usually managed with ordinary pain relief. Soft food is recommended initially.",
    timeline: [
      { label: "Typical duration", value: "3–6 months start to finish" },
      { label: "Healing after placement", value: "2–4 months" },
      { label: "Initial recovery", value: "Around 1 week" },
    ],
    faqs: [
      {
        question: "Am I suitable for an implant?",
        answer:
          "Suitability depends on bone volume, gum health, and general medical factors including smoking and some conditions. This needs an in-person assessment and imaging — it cannot be determined from a description.",
      },
      {
        question: "Can implants fail?",
        answer:
          "Yes. Implants can fail to integrate or develop problems later, particularly with smoking, uncontrolled diabetes, or gum disease. Your dentist will discuss the risks relevant to you.",
      },
      {
        question: "Is it painful?",
        answer:
          "Placement is carried out under anaesthetic. Discomfort afterwards varies between people; most describe it as manageable with over-the-counter pain relief.",
      },
    ],
    providerIds: ["amara-voss"],
    relatedServiceIds: ["smile-makeovers"],
  },

  "smile-makeovers": {
    whatItIs:
      "A coordinated plan combining several treatments when more than one concern is best addressed together, rather than treating each in isolation.",
    whoMayConsider: [
      "Several concerns you would like addressed as one plan",
      "Previous dental work that no longer matches",
      "Wanting to understand the sequence before starting anything",
    ],
    benefits: [
      "One plan with a clear order of treatment",
      "Costs and timeline set out before you begin",
      "Avoids treatments that would need redoing later",
    ],
    howItWorks: [
      {
        title: "Extended consultation",
        description:
          "A longer appointment to examine your teeth, understand your priorities, and identify what is realistic.",
      },
      {
        title: "Plan and sequencing",
        description:
          "We set out which treatments are needed, in what order, and why — some must come before others.",
      },
      {
        title: "Staged treatment",
        description: "Work is carried out in stages, with review points between them.",
      },
      {
        title: "Review and maintenance",
        description: "We agree how the result is maintained over time.",
      },
    ],
    timeline: [
      { label: "Typical duration", value: "Varies widely by plan" },
      { label: "Planning stage", value: "2–4 weeks" },
    ],
    faqs: [
      {
        question: "How much does it cost?",
        answer:
          "It depends entirely on which treatments are involved, which is why we do not publish a figure. You receive a written plan with itemised costs before committing to anything.",
      },
      {
        question: "Do I have to do everything at once?",
        answer:
          "No. Plans are often staged over months, and we can discuss which parts are clinically necessary versus elective.",
      },
      {
        question: "Can you show me the result beforehand?",
        answer:
          "We can usually show a preview of the proposed shape and shade. It is a guide to the design, not a guarantee of the final result.",
      },
    ],
    providerIds: ["daniel-oyelaran", "amara-voss", "hana-petrova"],
    relatedServiceIds: ["veneers", "invisalign", "whitening"],
  },
};

const maisonAesthetics: PracticeServiceDetails = {
  "skin-treatments": {
    whatItIs:
      "A group of resurfacing and pigment-focused treatments that work on skin tone, texture, and clarity, selected according to your skin and concern.",
    whoMayConsider: [
      "Uneven tone or patches of pigmentation",
      "Rough or congested texture",
      "Sun damage accumulated over years",
      "Wanting a structured plan rather than occasional treatments",
    ],
    benefits: [
      "Address tone and texture over a planned course",
      "Treatment selected for your skin type rather than one-size-fits-all",
      "Progress reviewed between sessions",
    ],
    howItWorks: [
      {
        title: "Skin consultation",
        description:
          "We assess your skin, review your history including sun exposure and current products, and discuss what is realistic.",
      },
      {
        title: "Plan and patch test",
        description:
          "We agree a course and, where appropriate, patch test before a first full treatment.",
      },
      {
        title: "Treatment course",
        description: "Sessions are spaced to allow the skin to recover between them.",
      },
      {
        title: "Review",
        description: "We review progress and adjust the plan rather than continuing automatically.",
      },
    ],
    whatToExpect:
      "Redness immediately afterwards is normal. Depending on the treatment, there may be flaking or peeling for several days. Sun protection afterwards is essential and affects your result.",
    timeline: [
      { label: "Sessions", value: "Typically 3–6" },
      { label: "Spacing", value: "3–6 weeks apart" },
      { label: "Downtime", value: "Varies: none to about 5 days" },
    ],
    faqs: [
      {
        question: "How many sessions will I need?",
        answer:
          "This depends on your skin and the concern being treated. We give you an expected range at consultation and review it as the course progresses rather than committing you to a fixed number up front.",
      },
      {
        question: "Is it suitable for darker skin tones?",
        answer:
          "Some resurfacing treatments carry a higher risk of pigment change on deeper skin tones. Your provider will discuss which options are appropriate for your skin specifically.",
      },
      {
        question: "Will the results last?",
        answer:
          "Skin continues to age and respond to sun exposure, so maintenance is usually needed. We will be direct about what upkeep involves.",
      },
    ],
    providerIds: ["yusuf-demir", "noor-haddad"],
    relatedServiceIds: ["facial-treatments", "wellness-programs"],
  },

  injectables: {
    whatItIs:
      "Non-surgical injectable treatments used to soften the appearance of lines or restore volume. Planning is done per face rather than to a fixed template.",
    whoMayConsider: [
      "Lines that show at rest rather than only when expressing",
      "Loss of volume in specific areas",
      "Wanting a non-surgical option",
      "Preferring a gradual, conservative approach",
    ],
    benefits: [
      "Non-surgical, with no general anaesthetic",
      "Treatment planned around your face and priorities",
      "Effects are not permanent, so the plan can be adjusted over time",
    ],
    howItWorks: [
      {
        title: "Medical consultation",
        description:
          "A prescriber assesses your face and takes a medical history. Some conditions and medications make treatment unsuitable.",
      },
      {
        title: "Planning",
        description:
          "We discuss what is achievable and what is not, and agree on a conservative starting point.",
      },
      {
        title: "Treatment",
        description: "Treatment is carried out in clinic and typically takes under 30 minutes.",
      },
      {
        title: "Review",
        description:
          "We review after two weeks, once the effect has settled, and adjust if appropriate.",
      },
    ],
    whatToExpect:
      "Small marks, redness, or bruising at injection sites are common and settle within days. The full effect takes up to two weeks to appear, which is why we review rather than adjusting immediately.",
    timeline: [
      { label: "Appointment", value: "20–30 minutes" },
      { label: "Full effect", value: "Up to 2 weeks" },
      { label: "Downtime", value: "Minimal; bruising possible" },
    ],
    faqs: [
      {
        question: "Will I look like I have had something done?",
        answer:
          "That depends on how much is used and where. We start conservatively and review, because it is straightforward to add more later and not possible to remove some treatments early.",
      },
      {
        question: "How long does it last?",
        answer:
          "Duration varies between individuals and by treatment and area. Your provider will give you a realistic range for your specific plan.",
      },
      {
        question: "What are the risks?",
        answer:
          "All injectable treatments carry risks, including bruising, asymmetry, and rarer complications. These are discussed in full at consultation before you consent to anything.",
      },
    ],
    providerIds: ["noor-haddad", "clara-boisvert"],
    relatedServiceIds: ["skin-treatments", "wellness-programs"],
  },

  "facial-treatments": {
    whatItIs:
      "Clinical facials built around your skin's condition on the day, rather than a fixed menu treatment applied the same way to everyone.",
    whoMayConsider: [
      "Wanting a professional treatment without downtime",
      "Congestion or dullness",
      "Maintaining results between stronger treatments",
      "Unsure where to start with your skin",
    ],
    benefits: [
      "No downtime",
      "Adjusted to how your skin is presenting that day",
      "A low-commitment way to start a skin plan",
    ],
    howItWorks: [
      {
        title: "Skin check",
        description: "Your aesthetician assesses your skin before deciding on the approach.",
      },
      {
        title: "Treatment",
        description: "Cleansing, exfoliation, extraction where needed, and targeted application.",
      },
      {
        title: "Aftercare advice",
        description: "Practical guidance on products and sun protection.",
      },
    ],
    whatToExpect:
      "Mild redness for an hour or two afterwards. Makeup can usually be applied the same day, though we suggest leaving skin bare where you can.",
    faqs: [
      {
        question: "How often should I have one?",
        answer:
          "Every four to six weeks suits many people, but it depends on your skin and what else you are having done. Your aesthetician will suggest a realistic interval.",
      },
      {
        question: "Can I have one before an event?",
        answer:
          "Yes, though we would avoid extractions immediately before an important date. Ideally book a week ahead.",
      },
      {
        question: "Will it clear my acne?",
        answer:
          "Facials may help with congestion, but persistent or inflammatory acne is a medical issue that should be assessed properly rather than treated with facials alone.",
      },
    ],
    providerIds: ["yusuf-demir"],
    relatedServiceIds: ["skin-treatments", "wellness-programs"],
  },

  "body-treatments": {
    whatItIs:
      "Treatments addressing skin quality and contour on areas below the neck, selected according to the area and concern.",
    whoMayConsider: [
      "Skin texture or laxity on the body",
      "Specific areas that have not responded to diet and exercise",
      "Wanting a non-surgical option",
    ],
    benefits: [
      "Non-surgical approach to specific areas",
      "Planned as a course with review points",
      "Treatment matched to the area being treated",
    ],
    howItWorks: [
      {
        title: "Consultation",
        description:
          "We assess the area, discuss your goals, and are direct about what these treatments can and cannot achieve.",
      },
      {
        title: "Plan",
        description: "We agree the number of sessions and spacing before starting.",
      },
      {
        title: "Treatment course",
        description: "Sessions are carried out in clinic with reviews between them.",
      },
    ],
    whatToExpect:
      "Redness, tenderness, or temporary swelling in the treated area is common. Most people return to normal activity the same day.",
    timeline: [
      { label: "Sessions", value: "Typically 4–8" },
      { label: "Spacing", value: "2–4 weeks apart" },
      { label: "Downtime", value: "Usually none" },
    ],
    faqs: [
      {
        question: "Is this a weight-loss treatment?",
        answer:
          "No. These treatments are not a substitute for weight loss and are not appropriate as one. They address specific localised concerns in people already at a stable weight.",
      },
      {
        question: "How soon will I see a change?",
        answer:
          "Changes are typically gradual over a course rather than immediate. We take measurements so progress is assessed objectively.",
      },
      {
        question: "Are results permanent?",
        answer:
          "No. Results are affected by weight change and ongoing ageing, so maintenance is usually part of the plan.",
      },
    ],
    providerIds: ["clara-boisvert", "yusuf-demir"],
    relatedServiceIds: ["wellness-programs", "skin-treatments"],
  },

  "wellness-programs": {
    whatItIs:
      "Longer-term programs combining treatments with scheduled review, for people who want an ongoing plan rather than occasional appointments.",
    whoMayConsider: [
      "Wanting consistency rather than one-off treatments",
      "Several goals that need sequencing",
      "Preferring a predictable monthly cost",
    ],
    benefits: [
      "A planned schedule with review points",
      "Treatments sequenced rather than booked ad hoc",
      "Adjusted over time as your skin and priorities change",
    ],
    howItWorks: [
      {
        title: "Extended consultation",
        description: "A longer appointment to understand your goals and what has and has not worked before.",
      },
      {
        title: "Program design",
        description: "We build a schedule and set out what it includes and what it does not.",
      },
      {
        title: "Ongoing treatment",
        description: "Treatments run to the agreed schedule.",
      },
      {
        title: "Scheduled review",
        description: "We review formally rather than continuing on autopilot.",
      },
    ],
    faqs: [
      {
        question: "Am I locked in?",
        answer:
          "Terms are set out in writing before you join, including how to pause or cancel. We will go through them with you rather than leaving you to find them later.",
      },
      {
        question: "What if my priorities change?",
        answer:
          "Programs are reviewed and adjusted. That is the point of the review appointments.",
      },
      {
        question: "Is it cheaper than booking individually?",
        answer:
          "For most people who attend consistently, yes. If you expect to attend irregularly, booking individually may suit you better, and we will say so.",
      },
    ],
    providerIds: ["noor-haddad", "yusuf-demir", "clara-boisvert"],
    relatedServiceIds: ["skin-treatments", "injectables", "facial-treatments"],
  },
};

const motionHealth: PracticeServiceDetails = {
  "sports-injury": {
    whatItIs:
      "Assessment and rehabilitation for injuries sustained in training or competition, including both sudden injuries and those that build up over time.",
    whoMayConsider: [
      "A recent injury that is limiting training",
      "Pain that returns whenever you increase load",
      "An injury that has not settled with rest",
      "Wanting a structured return rather than guessing",
    ],
    benefits: [
      "A clear picture of what is happening and why",
      "A progressive plan rather than open-ended treatment",
      "Return-to-sport criteria you can measure against",
    ],
    howItWorks: [
      {
        title: "Assessment",
        description:
          "We take a history, test movement and strength, and identify what is driving the problem.",
      },
      {
        title: "Explanation and plan",
        description:
          "We explain what we found in plain terms and set out a plan with expected timeframes.",
      },
      {
        title: "Rehabilitation",
        description:
          "Hands-on treatment where useful, alongside a loading program that progresses as you improve.",
      },
      {
        title: "Return to sport",
        description:
          "We test against specific criteria before clearing a return, rather than going by how long it has been.",
      },
    ],
    timeline: [
      { label: "Initial assessment", value: "45–60 minutes" },
      { label: "Follow-up sessions", value: "30–45 minutes" },
      { label: "Typical course", value: "Varies widely by injury" },
    ],
    faqs: [
      {
        question: "How long until I am back playing?",
        answer:
          "That depends entirely on the tissue involved, how long it has been going on, and your sport. We give you an expected range after assessment rather than a figure beforehand, and we would rather be accurate than optimistic.",
      },
      {
        question: "Do I need a scan first?",
        answer:
          "Often not. Many injuries are diagnosed clinically, and scans can show findings unrelated to your pain. If imaging would change the plan, we will say so and refer you.",
      },
      {
        question: "Will I need to stop training completely?",
        answer:
          "Usually not. Complete rest is rarely the best approach. More often we modify what you do rather than stop it.",
      },
    ],
    providerIds: ["rosa-delgado", "grace-mwangi"],
    relatedServiceIds: ["strength-and-recovery", "mobility"],
  },

  "back-and-neck": {
    whatItIs:
      "Assessment and treatment for spinal and postural pain, including pain that has persisted or keeps returning.",
    whoMayConsider: [
      "Back or neck pain that keeps coming back",
      "Discomfort that builds through a working day",
      "Pain that has lasted longer than you expected",
      "Wanting to understand what is going on",
    ],
    benefits: [
      "An explanation of what is driving your symptoms",
      "Practical changes you can make day to day",
      "A plan that does not rely on ongoing appointments indefinitely",
    ],
    howItWorks: [
      {
        title: "Assessment",
        description:
          "We take a detailed history, screen for anything that needs onward referral, and assess movement.",
      },
      {
        title: "Explanation",
        description:
          "We explain findings clearly, including what the evidence does and does not support.",
      },
      {
        title: "Treatment and self-management",
        description:
          "Hands-on treatment where it helps, combined with exercise and practical adjustments.",
      },
      {
        title: "Review",
        description: "We review against your goals and taper appointments as you improve.",
      },
    ],
    timeline: [
      { label: "Initial assessment", value: "45–60 minutes" },
      { label: "Follow-up sessions", value: "30 minutes" },
    ],
    faqs: [
      {
        question: "Does back pain mean something is damaged?",
        answer:
          "Often not. Pain and tissue damage are not the same thing, and persistent pain frequently involves other factors. Your physiotherapist will explain what applies in your case.",
      },
      {
        question: "Should I get an MRI?",
        answer:
          "For most back pain, imaging does not change treatment and can show incidental findings that cause unnecessary worry. We screen for the situations where imaging genuinely matters and refer when appropriate.",
      },
      {
        question: "How many sessions will I need?",
        answer:
          "We give an expected range after assessment. Our aim is for you to manage independently, not to keep you booking appointments.",
      },
    ],
    providerIds: ["tobias-lund", "rosa-delgado"],
    relatedServiceIds: ["mobility", "strength-and-recovery"],
  },

  "post-surgical-rehab": {
    whatItIs:
      "Structured rehabilitation following surgery, coordinated with your surgical team's protocol and progressed as you meet each stage.",
    whoMayConsider: [
      "Recent orthopaedic surgery",
      "A protocol from your surgeon you want help following",
      "Wanting to regain function rather than just wait",
    ],
    benefits: [
      "Rehabilitation aligned with your surgeon's protocol",
      "Progression based on criteria rather than dates alone",
      "Objective measurement of your recovery",
    ],
    howItWorks: [
      {
        title: "Review of your protocol",
        description:
          "We review your operation notes and your surgeon's guidance before starting anything.",
      },
      {
        title: "Baseline assessment",
        description: "We measure range, strength, and function so progress is objective.",
      },
      {
        title: "Staged rehabilitation",
        description:
          "Each stage has criteria to meet before moving on, rather than progressing by the calendar.",
      },
      {
        title: "Return to activity",
        description: "We work toward the specific activities that matter to you.",
      },
    ],
    whatToExpect:
      "Early sessions focus on range of motion and swelling. Strength work is introduced as healing allows. Progress is rarely linear, and plateaus are normal.",
    timeline: [
      { label: "Typical duration", value: "3–9 months depending on procedure" },
      { label: "Early phase", value: "Often 2 sessions per week" },
      { label: "Later phase", value: "Tapering to monthly review" },
    ],
    faqs: [
      {
        question: "Do you work with my surgeon?",
        answer:
          "Yes. We follow your surgeon's protocol and will contact them where something is unclear or where your progress differs from what was expected.",
      },
      {
        question: "Will I get back to exactly how I was?",
        answer:
          "That depends on the procedure, the tissue involved, and factors specific to you. We will be honest about what is realistic rather than promising a full return.",
      },
      {
        question: "Is it normal for progress to stall?",
        answer:
          "Yes. Plateaus are a common part of recovery. We reassess rather than simply pushing harder.",
      },
    ],
    providerIds: ["rosa-delgado"],
    relatedServiceIds: ["strength-and-recovery", "mobility"],
  },

  mobility: {
    whatItIs:
      "Assessment and treatment focused on range of motion — addressing stiffness and restriction that affects daily activity or training.",
    whoMayConsider: [
      "Stiffness that limits everyday movement",
      "Restriction in a specific joint",
      "Wanting to move more comfortably as you age",
      "Desk-based work leaving you feeling stiff",
    ],
    benefits: [
      "Identify what is actually limiting the movement",
      "Targeted work rather than generic stretching",
      "Something you can continue independently",
    ],
    howItWorks: [
      {
        title: "Movement assessment",
        description:
          "We measure range and work out whether the restriction is joint, tissue, or control related — they need different approaches.",
      },
      {
        title: "Targeted plan",
        description: "We prescribe work matched to the cause rather than general stretching.",
      },
      {
        title: "Progression",
        description: "We progress the plan and check that changes are holding between sessions.",
      },
    ],
    timeline: [
      { label: "Initial assessment", value: "45 minutes" },
      { label: "Follow-up sessions", value: "30 minutes" },
    ],
    faqs: [
      {
        question: "Is stretching enough on its own?",
        answer:
          "Often not. If a restriction is driven by joint structure or motor control, stretching alone tends not to change it. That is why we assess before prescribing.",
      },
      {
        question: "How long before I notice a difference?",
        answer:
          "Some changes are immediate but temporary; lasting change generally takes consistent work over weeks. We are clear about which is which.",
      },
      {
        question: "Can I do this alongside my training?",
        answer: "Usually yes, and we will plan it so it complements rather than interferes with training.",
      },
    ],
    providerIds: ["grace-mwangi", "tobias-lund"],
    relatedServiceIds: ["strength-and-recovery", "back-and-neck"],
  },

  "strength-and-recovery": {
    whatItIs:
      "Progressive loading programs designed to rebuild capacity after injury or to reduce the likelihood of the same problem returning.",
    whoMayConsider: [
      "Recovered from an injury but not back to full capacity",
      "The same injury keeps recurring",
      "Wanting to build resilience before increasing training",
      "Returning to activity after a long break",
    ],
    benefits: [
      "Load progressed deliberately rather than guessed",
      "Objective markers to train against",
      "A program you can continue independently",
    ],
    howItWorks: [
      {
        title: "Baseline testing",
        description: "We measure strength and capacity so the program starts from real numbers.",
      },
      {
        title: "Program design",
        description: "We build a progression matched to your capacity and your goal.",
      },
      {
        title: "Coached progression",
        description: "We review technique and progress load at a rate your tissue can tolerate.",
      },
      {
        title: "Independence",
        description: "The aim is for you to continue on your own with periodic review.",
      },
    ],
    faqs: [
      {
        question: "Do I need gym access?",
        answer:
          "It helps but is not essential. Programs can be built around what you actually have available, and we would rather prescribe something you will do.",
      },
      {
        question: "Will this stop the injury coming back?",
        answer:
          "Building capacity reduces risk, but no program eliminates it. We will be straightforward about that rather than overselling it.",
      },
      {
        question: "How long is a typical program?",
        answer:
          "Meaningful strength change generally takes at least 8–12 weeks of consistent work. We set expectations accordingly at the start.",
      },
    ],
    providerIds: ["grace-mwangi", "rosa-delgado"],
    relatedServiceIds: ["sports-injury", "mobility"],
  },
};

export const SERVICE_DETAILS: Record<string, PracticeServiceDetails> = {
  "luma-dental-studio": lumaDentalStudio,
  "maison-aesthetics": maisonAesthetics,
  "motion-health": motionHealth,
};

// Validate all detail content at module load (brief §15).
Object.values(SERVICE_DETAILS).forEach((practiceDetails) =>
  Object.values(practiceDetails).forEach((detail) => serviceDetailSchema.parse(detail))
);

/**
 * Coverage + referential-integrity guards. Without these, a service added
 * to `practices.ts` without matching detail content would 404 silently,
 * and a typo'd provider or related-service id would render an empty
 * section rather than failing loudly.
 */
PRACTICES.forEach((practice) => {
  const details = SERVICE_DETAILS[practice.id];
  if (!details) {
    throw new Error(`No service details defined for practice "${practice.id}".`);
  }

  const serviceIds = new Set(practice.services.map((s) => s.id));
  const providerIds = new Set(practice.providers.map((p) => p.id));

  practice.services.forEach((service) => {
    const detail = details[service.id];
    if (!detail) {
      throw new Error(
        `Service "${service.id}" in practice "${practice.id}" has no detail content.`
      );
    }
    detail.providerIds.forEach((id) => {
      if (!providerIds.has(id)) {
        throw new Error(
          `Service "${service.id}" references unknown provider "${id}" in practice "${practice.id}".`
        );
      }
    });
    detail.relatedServiceIds.forEach((id) => {
      if (!serviceIds.has(id)) {
        throw new Error(
          `Service "${service.id}" references unknown related service "${id}" in practice "${practice.id}".`
        );
      }
    });
  });
});

export function getServiceDetail(
  practiceId: string,
  serviceId: string
): ServiceDetail | undefined {
  return SERVICE_DETAILS[practiceId]?.[serviceId];
}

/**
 * Which service ids a provider delivers, derived from `ServiceDetail.providerIds`
 * rather than stored on the provider — a provider added to a service's
 * `providerIds` automatically appears on their own profile with no second
 * place to keep in sync.
 */
export function getServiceIdsForProvider(practiceId: string, providerId: string): string[] {
  const details = SERVICE_DETAILS[practiceId];
  if (!details) return [];
  return Object.entries(details)
    .filter(([, detail]) => detail.providerIds.includes(providerId))
    .map(([serviceId]) => serviceId);
}
