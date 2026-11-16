import { articleDetailSchema, type ArticleDetail } from "@/lib/validation/practice";
import { PRACTICES } from "@/data/practices";

/**
 * Article body content (brief §19-M19), keyed by practice id then resource
 * id — the exact same pattern as `service-details.ts` (M08): kept separate
 * from `practices.ts` since it's long-form and only needed on the detail
 * route, validated and referentially checked at module load (brief §15).
 *
 * All content is fictional demo content, same discipline as every other
 * data file in this project: no fabricated statistics, no guaranteed
 * outcomes, no claims the underlying service/outcome/review data doesn't
 * already support.
 */

type PracticeArticleDetails = Record<string, ArticleDetail>;

const lumaDentalStudio: PracticeArticleDetails = {
  "caring-for-teeth-between-visits": {
    sections: [
      {
        paragraphs: [
          "Most of what determines how your teeth look and feel between visits happens at home, not in the chair. A few consistent habits do more than any single appointment.",
        ],
      },
      {
        heading: "The basics that actually matter",
        paragraphs: [
          "Brushing twice a day for two minutes is more effective than brushing harder or more often. An electric brush helps some people reach a consistent technique, but a manual brush used well works just as well.",
          "Flossing once a day reaches the roughly forty percent of tooth surface a brush can't. It matters most along the gumline, where plaque builds up fastest.",
        ],
      },
      {
        heading: "What to watch for",
        paragraphs: [
          "Bleeding when you brush or floss isn't normal, even if it's mild and consistent. It's usually an early sign of gum inflammation that's straightforward to address before it becomes something larger.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is mouthwash necessary?",
        answer:
          "Not for everyone. It can help with specific concerns your dentist identifies, but it doesn't replace brushing and flossing.",
      },
    ],
    relatedResourceIds: ["dental-financing-faq"],
  },

  "what-to-expect-invisalign": {
    sections: [
      {
        paragraphs: [
          "Invisalign moves teeth gradually using a series of custom, removable aligners. Here's what the process actually looks like from a patient's side, beyond the marketing.",
        ],
      },
      {
        heading: "Getting started",
        paragraphs: [
          "After a digital scan, you'll see a simulation of how your teeth are expected to move over the course of treatment. It's a planning tool, not a guarantee — actual movement can vary from the simulation.",
        ],
      },
      {
        heading: "Living with aligners",
        paragraphs: [
          "You'll change to a new aligner roughly every one to two weeks, on a schedule your dentist sets. They need to come out to eat or drink anything but water, which is the adjustment most patients mention first.",
          "A new aligner typically feels snug for a day or two. That pressure is expected — it's what's moving the tooth.",
        ],
      },
    ],
    relatedResourceIds: ["why-i-said-yes-to-veneers"],
  },

  "dental-financing-faq": {
    sections: [
      {
        paragraphs: [
          "Cost is one of the first questions most people have, and often one of the hardest to ask out loud. Here are the questions we hear most often.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you accept insurance?",
        answer:
          "We work with most major dental plans and can check your coverage before treatment begins, so there are no surprises partway through.",
      },
      {
        question: "What if I don't have insurance?",
        answer:
          "Our membership plan is built for that situation — it covers routine preventive care for an annual fee, without needing an insurer involved.",
      },
      {
        question: "Can I split up a larger treatment cost?",
        answer:
          "Yes, through a monthly payment plan with our financing partner. It's worth asking about at consultation once you have a specific treatment plan.",
      },
    ],
    relatedResourceIds: ["caring-for-teeth-between-visits"],
  },

  "meet-dr-amara-voss": {
    sections: [
      {
        paragraphs: [
          "Dr. Amara Voss joined Luma Dental Studio in 2016 after several years in hospital-based practice, bringing a particular interest in cases involving multiple missing teeth.",
        ],
      },
      {
        heading: "Why prosthodontics",
        paragraphs: [
          "\"I liked general dentistry, but I kept being drawn to the harder restorative cases — the ones where a few different problems had to be solved together, not one at a time,\" she says. That's what led her to specialize.",
        ],
      },
      {
        heading: "How she works",
        paragraphs: [
          "Dr. Voss is known among patients for walking through the reasoning behind a treatment plan, not just the steps. \"I would rather spend an extra ten minutes explaining the options than have someone agree to a plan they don't fully understand.\"",
        ],
      },
    ],
    relatedResourceIds: ["what-to-expect-invisalign"],
  },

  "why-i-said-yes-to-veneers": {
    sections: [
      {
        paragraphs: [
          "A patient's account of weighing the decision to get veneers, in their own words. Shared with permission; details have been kept general.",
        ],
      },
      {
        heading: "The hesitation",
        paragraphs: [
          "\"I'd thought about it for close to two years. What held me back wasn't the cost — it was worrying I'd end up looking like I'd 'had work done.' That mattered more to me than I expected it to.\"",
        ],
      },
      {
        heading: "What changed",
        paragraphs: [
          "\"Seeing a preview of the proposed shape before anything was prepared made the decision feel less abstract. I could actually picture the result instead of just trusting a description.\"",
          "\"The appointments themselves were straightforward. The bigger shift was mental, not physical.\"",
        ],
      },
    ],
    relatedResourceIds: ["meet-dr-amara-voss"],
  },
};

const maisonAesthetics: PracticeArticleDetails = {
  "skincare-routine-after-40": {
    sections: [
      {
        paragraphs: [
          "Skin changes with age in fairly predictable ways — slower cell turnover, gradual collagen loss, more visible sun damage. A routine built around those changes doesn't need to be complicated.",
        ],
      },
      {
        heading: "Where to actually focus",
        paragraphs: [
          "Daily sun protection has more long-term impact than almost anything else you can do. A retinoid, introduced gradually, is the next highest-value addition for most people.",
          "Beyond that, most of what's marketed as essential is optional — a routine with two or three consistent steps outperforms an elaborate one used inconsistently.",
        ],
      },
      {
        heading: "When a routine isn't enough",
        paragraphs: [
          "Some concerns — deeper pigmentation, more significant texture change — respond better to an in-clinic treatment course than to products alone. That's a conversation worth having at a consultation rather than guessing from home.",
        ],
      },
    ],
    relatedResourceIds: ["what-injectables-can-and-cant-do"],
  },

  "what-injectables-can-and-cant-do": {
    sections: [
      {
        paragraphs: [
          "Injectable treatments are widely discussed but often not well understood. Here's a realistic look at what they can achieve, and where expectations tend to go wrong.",
        ],
      },
      {
        heading: "What they're good at",
        paragraphs: [
          "Softening lines that show at rest, and restoring volume in specific areas — both with a planned, conservative approach. Results are gradual to appear (up to two weeks) and are not permanent.",
        ],
      },
      {
        heading: "What they don't do",
        paragraphs: [
          "They won't change the underlying structure of your face, address skin texture or pigmentation, or produce a dramatically different appearance without it looking done. Anyone promising that is setting an expectation the treatment can't actually meet.",
        ],
      },
    ],
    faqs: [
      {
        question: "How soon will I see results?",
        answer: "The full effect typically takes up to two weeks to appear, which is part of why review appointments are scheduled rather than immediate.",
      },
    ],
    relatedResourceIds: ["injectables-faq", "sofias-story"],
  },

  "injectables-faq": {
    sections: [
      {
        paragraphs: [
          "The questions we're asked most often at consultation, answered directly.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is there downtime?",
        answer: "Usually minimal — some redness or bruising at injection sites is common and typically settles within a few days.",
      },
      {
        question: "How long does it last?",
        answer: "Duration varies between individuals and by treatment area. Your provider gives you a realistic range specific to your plan, not a fixed number.",
      },
      {
        question: "Is it safe?",
        answer: "All injectable treatments carry risks, discussed in full before you consent to anything. A medical consultation and history review happens before any treatment.",
      },
    ],
    relatedResourceIds: ["what-injectables-can-and-cant-do"],
  },

  "meet-dr-noor-haddad": {
    sections: [
      {
        paragraphs: [
          "Dr. Noor Haddad leads the clinical team at Maison Aesthetics and oversees every treatment plan involving injectables, after training in general medicine before moving into aesthetic practice.",
        ],
      },
      {
        heading: "A conservative starting point",
        paragraphs: [
          "\"My job is as much about telling people what not to have done as what to have done,\" she says. \"It's straightforward to add more later. It's not possible to walk something back early.\"",
        ],
      },
    ],
    relatedResourceIds: ["what-injectables-can-and-cant-do"],
  },

  "sofias-story": {
    sections: [
      {
        paragraphs: [
          "A patient's account of choosing a provider, in their own words. Shared with permission; details have been kept general.",
        ],
      },
      {
        heading: "What she was looking for",
        paragraphs: [
          "\"I'd had a consultation somewhere else first that felt more like a sales pitch than a medical conversation. That's what made the difference here — Dr. Haddad actually talked me out of one thing I'd asked about.\"",
        ],
      },
      {
        heading: "Looking back",
        paragraphs: [
          "\"I think I would have said yes to more than I needed if someone hadn't been willing to say less was the better plan.\"",
        ],
      },
    ],
    relatedResourceIds: ["meet-dr-noor-haddad"],
  },
};

const motionHealth: PracticeArticleDetails = {
  "first-week-of-rehab": {
    sections: [
      {
        paragraphs: [
          "The first week after surgery or a significant injury is often where expectations and reality diverge most. Here's what tends to actually happen.",
        ],
      },
      {
        heading: "Progress is rarely visible day to day",
        paragraphs: [
          "Early rehabilitation focuses on managing swelling and protecting the healing tissue — not on visible strength or range-of-motion gains. That can feel discouraging if you're expecting fast, obvious progress.",
        ],
      },
      {
        heading: "What actually helps",
        paragraphs: [
          "Following the prescribed exercises consistently, even when they feel too small to matter, tends to produce better outcomes than doing more, faster. Plateaus later in recovery are common and don't necessarily mean something is wrong.",
        ],
      },
    ],
    relatedResourceIds: ["meet-rosa-delgado"],
  },

  "strength-program-that-prevents-injury": {
    sections: [
      {
        paragraphs: [
          "Training for performance and training to avoid re-injury aren't the same goal, and a program built for one doesn't automatically deliver the other.",
        ],
      },
      {
        heading: "Where most programs fall short",
        paragraphs: [
          "A program that only strengthens what's already strong leaves the actual weak point unaddressed. Identifying that weak point takes an assessment, not a generic template.",
        ],
      },
      {
        heading: "What resilience actually looks like",
        paragraphs: [
          "Progressive loading — gradually increasing demand at a rate your tissue can adapt to — builds capacity in a way that rushing training volume doesn't. It's slower to start and more durable over time.",
        ],
      },
    ],
    relatedResourceIds: ["physiotherapy-timeline-faq"],
  },

  "physiotherapy-timeline-faq": {
    sections: [
      {
        paragraphs: [
          "Questions about timelines come up constantly, understandably — here's how we actually think about them.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why won't you give me an exact timeline?",
        answer:
          "Recovery depends on the tissue involved, how long a problem has been present, and individual factors that vary too much for a fixed number to be honest. We give an expected range after assessment instead.",
      },
      {
        question: "Is it normal for progress to stall?",
        answer:
          "Yes — plateaus are a common part of recovery, not a sign something has gone wrong. We reassess rather than simply pushing harder through one.",
      },
    ],
    relatedResourceIds: ["strength-program-that-prevents-injury"],
  },

  "meet-rosa-delgado": {
    sections: [
      {
        paragraphs: [
          "Rosa Delgado leads the clinical team at Motion Health and oversees the most complex post-surgical cases, working directly with patients' surgical teams throughout rehabilitation.",
        ],
      },
      {
        heading: "Measuring, not guessing",
        paragraphs: [
          "\"Progress that isn't measured is just a guess,\" she says. \"I test against specific criteria before moving someone to the next stage — not because of how many weeks have passed.\"",
        ],
      },
    ],
    relatedResourceIds: ["first-week-of-rehab"],
  },

  "owens-story": {
    sections: [
      {
        paragraphs: [
          "A patient's account of returning to running after a calf strain, in their own words. Shared with permission; details have been kept general.",
        ],
      },
      {
        heading: "The hardest part wasn't physical",
        paragraphs: [
          "\"Slowing down in the first three weeks was harder than any of the exercises. I wanted to just push through it the way I always had.\"",
          "\"Grace was clear about why rushing back would likely set me back further than waiting would. That reasoning is what actually got me to follow the plan.\"",
        ],
      },
    ],
    relatedResourceIds: ["meet-rosa-delgado"],
  },
};

export const RESOURCE_DETAILS: Record<string, PracticeArticleDetails> = {
  "luma-dental-studio": lumaDentalStudio,
  "maison-aesthetics": maisonAesthetics,
  "motion-health": motionHealth,
};

// Validate all detail content at module load (brief §15).
Object.values(RESOURCE_DETAILS).forEach((practiceDetails) =>
  Object.values(practiceDetails).forEach((detail) => articleDetailSchema.parse(detail))
);

/**
 * Coverage + referential-integrity guards, same discipline as
 * `service-details.ts` (M08). Without these, a resource added to
 * `practices.ts` without matching detail content would 404 silently, and
 * a typo'd related-resource id would render an empty section rather than
 * failing loudly.
 */
PRACTICES.forEach((practice) => {
  const details = RESOURCE_DETAILS[practice.id];
  if (!details) {
    throw new Error(`No article details defined for practice "${practice.id}".`);
  }

  const resourceIds = new Set(practice.resources.map((r) => r.id));

  practice.resources.forEach((resource) => {
    const detail = details[resource.id];
    if (!detail) {
      throw new Error(
        `Resource "${resource.id}" in practice "${practice.id}" has no article detail content.`
      );
    }
    detail.relatedResourceIds.forEach((id) => {
      if (!resourceIds.has(id)) {
        throw new Error(
          `Resource "${resource.id}" references unknown related resource "${id}" in practice "${practice.id}".`
        );
      }
    });
  });
});

export function getArticleDetail(practiceId: string, resourceId: string): ArticleDetail | undefined {
  return RESOURCE_DETAILS[practiceId]?.[resourceId];
}
