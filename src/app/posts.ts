export interface Post {
  slug: string;
  title: string;
  label: string;
  summary: string;
  paragraphs: string[];
}

export const posts: Post[] = [
  {
    slug: 'where-the-work-happens',
    title: 'Ship the model where the work already happens',
    label: 'Practice',
    summary: 'A forward deployed engineer stays with the operation until people use the system, not until the demo looks finished.',
    paragraphs: [
      'I work as a forward deployed engineer in AI. The useful test is simple: did the queue get shorter for the people who already own the process?',
      'That means putting the model into the workflow they have, routing a request to the right specialist, and grounding the answer in the documents the organization already trusts.',
      'Forecasting belongs in the same habit. Read the operational data, name what moves the number, and leave behind a forecast a team can act on.',
      'The same pattern showed up earlier, before the enterprise work: a device, a robot, a book, and patents filed from university research.'
    ]
  },
  {
    slug: 'one-hub-for-support',
    title: 'One hub for support across 320 applications',
    label: 'Enterprise support',
    summary: 'A controller routes a request to a specialist agent, and retrieval keeps the answer tied to policy and operating procedures.',
    paragraphs: [
      'At Tata Consultancy Services I designed a generative-AI support application for about 600,000 people. A central controller sends each request to a specialist agent instead of making one model answer everything.',
      'Retrieval-augmented generation sits with those agents. Answers are drawn from policy documents and standard operating procedures, not from a guess.',
      'The hub covers issue resolution for 320 or more enterprise applications and handles about 30,000 issues a month.',
      'The system runs on Azure OpenAI, Azure Web Apps, Blob Storage, and Azure AI services. The same period also included Vertex AI and PaLM 2 for patent summaries, claim drafts, and a point of view built from public news for leadership meetings.',
      'A related search change for HR and sales used Azure OpenAI so results were contextual. Separate extraction work raised recommendation accuracy by about 15 percent and mapped 60,000 employees in a knowledge graph.'
    ]
  },
  {
    slug: 'forecasting-across-currencies',
    title: 'A billing forecast across 15 currencies',
    label: 'Forecasting',
    summary: 'SAP billing data from 50 geographies, worth about $4 billion a month, only helps if the forecast names what moves the number.',
    paragraphs: [
      'The billing work started in SAP. The data covered 50 geographies and 15 currencies, and the monthly billing was about $4 billion.',
      'Exploratory analysis named the factors that moved the prediction. That pass improved model performance by about 7 percent.',
      'A PESTLE review of the outside factors added about 3 percent more. The point of the forecast was a number a team could act on, not a chart that stayed in a notebook.',
      'The tools on that work were Python, machine learning, SAP, and the surrounding visualization and MLOps stack used to inspect the data.'
    ]
  }
];

export function postBySlug(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}
