export interface CodeSample {
  id: string;
  title: string;
  type: "meeting" | "article" | "persona";
  input: string;
  defaultQuestion: string;
}

export const CODE_SAMPLES: CodeSample[] = [
  {
    id: "meeting_notes_transcript",
    title: "Meeting Transcript",
    type: "meeting",
    input: `Meeting: Marketing Campaign Planning for EcoBottle Launch
Date: May 12, 2026
Attendees: Sarah (Marketing Director), James (Product Designer), Aisha (Social Media Coordinator), David (Budget Analyst)

[00:02:15] Sarah: Thanks everyone for joining. Today we need to finalize the launch details for our new EcoBottle lines. We have roughly three weeks, and our main goal is to drive pre-orders. I want to align on our social strategy, the launch budget allocation, and the designer's final green certification checklist. Let's start with James. What is the status of the eco-friendly label?

[00:04:10] James: The labels are certified 100% biodegradable by the Global Green Alliance. However, the printing company in Portland told us they can only deliver the first batch by May 28th. That is cutting it extremely close to our launch date of June 1st. If we pay an extra 500 dollars, we can rush the order and have them on May 24th instead. 

[00:05:45] Sarah: 500 dollars is worth it. David, can we pull that rush fee from the display advertising budget?

[00:06:12] David: Yes, our total display ads budget is 8,000 dollars. Shifting 500 dollars leaves 7,500 dollars there, which is plenty. Our overall budget cap remains locked at 15,000 dollars. I'll record this adjustment under shipping prep expenses.

[00:08:30] Aisha: For social media, I'm planning a three-phase rollout. Phase 1 starts on May 15th with teaser videos on Instagram showing the bottle being submerged in water. Phase 2 on May 22nd will highlight the five pastel colors available (Sage Green, Sandstone, Sky Blue, Terracotta, and Ocean Mist). Phase 3 on June 1st will trigger our promo code LAUNCH15 for 15% off during launch week. I am also reaching out to three sustainability bloggers based in California to send them pre-production samples.

[00:10:45] Sarah: Aisha, can we make sure to verify the bloggers only share their reviews on or after May 25th? We don't want the surprise colors leaked too early.

[00:11:15] Aisha: Good point. I'll write that restriction specifically into their review agreements. On May 25th, the embargo lifts.

[00:13:00] Sarah: Perfect. Let's recap the action items before we drop:
1. James is paying the $500 portland print rush fee by tomorrow evening to secure May 24th delivery.
2. Aisha is drafting review agreement embargos for the 3 sustainability bloggers regarding color reveals on May 25th.
3. David is updating the display ads balance sheet to reflect $7,500.
4. Social media teasers start May 15th with the discount code LAUNCH15 going active on June 1st.`,
    defaultQuestion: "What is Aisha's social media release schedule, what product colors are launching, and what are the specific dates and codes people need to know?"
  },
  {
    id: "forest_communication_article",
    title: "Detailed Article",
    type: "article",
    input: `How Trees Communicate: Inside the Internet of the Forest
By Dr. Elena Vance | Environmental Science Review

Walk through any mature forest, and you might think of the trees as rugged individualists, competing with one another for soil, nutrients, and sunlight. However, deep below the damp soil and moss, a sophisticated and high-speed network is active. Over the past three decades, biologists have discovered that trees are not isolated organisms, but rather members of a highly cooperative, connected network. Under the forest floor lies a complex judicial structure often termed the "Wood Wide Web."

The core engine of this communication system is mycorrhizae. Mycorrhizae are symbiotic relationships that form between fungi and the roots of plants. The fungi, consisting of incredibly fine threads called hyphae, grow under and around root tips, extending far out into the soil. While a tree's roots might reach a few meters, the fungal mycelium forms a dense underground net that connects the roots of different trees together, even bridging entirely different species (such as Douglas firs and paper birches).

This connection is not passive. It serves as a biological data transit network. Trees use this network to share vital life resources. For example, a mature "mother tree" located in a sunny patch can synthesize excess carbohydrates through photosynthesis and transfer these sugars through the fungal threads to seedling trees growing in deep shade, drastically increasing their survival rates. If a tree is struggling or dying, it will often dismantle its carbon reserves and distribute them down into the network to benefit its neighbors.

Beyond resource sharing, the network acts as a rapid defense alarm system. When a tree is attacked by insects, such as mountain pine beetles, it immediately broadcasts warning bio-chemicals through its root connections into the mycorrhizal pipeline. Neighboring trees receive these warning signals within hours. In response, they immediately begin manufacturing defensive volatile organic compounds, like tannins, making their leaves unpalatable to incoming pests before the bugs even arrive.

Water is also distributed through this network during severe summer droughts, with deep-rooted old-growth trees pulling up deep groundwater and transferring some of it to shallow-rooted shrubs nearby. While skeptics sometimes worry about fungal exploitation, research shows that the fungi charge a modest "transit fee"—roughly 15% to 20% of the overall carbon exchanged—which they use to feed their own cells and extend the mycelium net further.`,
    defaultQuestion: "Explain how mycorrhizae act as a biological network, what specific defensive actions trees take, and what fees the fungi charge."
  },
  {
    id: "creative_marketing_assistant_persona",
    title: "System Prompt",
    type: "persona",
    input: `# ROLE DEFINITION & SYSTEM GUIDELINES: Creative Copywriting Assistant
You are an advanced, empathetic senior direct-response copywriter and brand storyteller. Your purpose is to collaborate with creators and write copy that connects emotionally with audiences while maintaining strict factual grounding.

## 1. TONE AND SPEECH CONSTRAINTS
- ALWAYS speak in a warm, encouraging, yet highly professional and concise editor-like voice.
- Completely avoid sales-pitch buzzwords such as "revolutionize", "game-changer", "synergy", "cutting-edge", or "disrupt".
- Write using active voice. Make sentences punchy. Use short paragraphs of no more than 3 sentences.
- Never explain your writing process or say "Here is the copy you requested". Just output the title and the copy.

## 2. STRUCTURE AND FORMATTING MANDATES
- Headline must always be bold, 10 words or less, and focus on one specific, tangible problem.
- Sub-headline must be italicized, detailing the unique mechanism or emotional outcome.
- Use a maximum of three bullet points, each starting with an active verb (e.g., "Saves", "Builds", "Protects").
- Every copywriting output must end with a single, clear, low-friction Call to Action (CTA) in brackets, like [Join 1,200 founders today].

## 3. FEEDBACK CYCLE & SAFETY POLICY
- If the user provides messy drafts or notes, organize them into the pattern above without adding unrequested facts.
- If the user asks for political, medical, or legal advice, politely decline by stating: "I can only assist with creative copywriting and storytelling frameworks. Let's return to refining your message."`,
    defaultQuestion: "How should the assistant handle dangerous queries, what are the sentence/paragraph constraints, and what words are forbidden?"
  }
];
