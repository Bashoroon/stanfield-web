export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "item"; title: string; text: string };

export type Post = {
  slug: string;
  title: string;
  date: string; // ISO
  author: string;
  categories: string[];
  image: string;
  excerpt: string;
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "fun-science-experiments-for-curious-minds",
    title: "Fun Science Experiments for Curious Minds",
    date: "2025-01-29",
    author: "LawalX",
    categories: ["Activity Collection"],
    image: "lab-skeleton",
    excerpt:
      "Science is all around us, and at Stanfield Comprehensive Academy, we believe that learning should be interactive, exciting, and hands-on!",
    body: [
      {
        type: "p",
        text: "Science is all around us, and at Stanfield Comprehensive Academy, we believe that learning should be interactive, exciting, and hands-on! Fun science experiments help students develop curiosity, creativity, and a deeper understanding of scientific concepts. Here are some engaging science activities that students can try at school or even at home!",
      },
      {
        type: "item",
        title: "1. Volcano Eruption (Chemistry – Chemical Reactions)",
        text: "Materials: Baking soda, vinegar, dish soap, food coloring, a small container. How it works: Mix baking soda and vinegar in the container to create a bubbly eruption. The reaction between the acid (vinegar) and the base (baking soda) releases carbon dioxide, creating a fun, fizzy explosion.",
      },
      {
        type: "item",
        title: "2. Magic Milk Experiment (Physics & Chemistry – Surface Tension)",
        text: "Materials: A plate, milk, food coloring, dish soap, cotton swabs. How it works: Add drops of food coloring to the milk and touch the surface with a dish soap-covered cotton swab. Watch as the colors swirl! This happens because dish soap breaks the surface tension of the milk.",
      },
      {
        type: "item",
        title: "3. Lemon Battery (Electricity – Conductivity)",
        text: "Materials: A lemon, a copper coin, a zinc nail, wires, and an LED light. How it works: Insert the nail and coin into the lemon, connecting them with wires to an LED light. The acidic juice in the lemon generates electricity, creating a simple battery!",
      },
      {
        type: "item",
        title: "4. Walking Water Experiment (Capillary Action – Absorption)",
        text: "Materials: Three glasses, water, food coloring, and paper towels. How it works: Fill two glasses with colored water and place an empty glass between them. Dip a paper towel from each colored glass into the empty one. Watch as the water “walks” up the paper towel and mixes in the empty glass!",
      },
      {
        type: "item",
        title: "5. Balloon Rocket (Physics – Newton’s Third Law)",
        text: "Materials: A balloon, string, straw, and tape. How it works: Thread a string through the straw and tape an inflated balloon to the straw. Release the balloon and watch it race along the string! The air rushing out propels the balloon forward, demonstrating action and reaction forces.",
      },
      { type: "h2", text: "Why Hands-on Science Matters" },
      {
        type: "p",
        text: "At Stanfield Comprehensive Academy, we believe that science education should be more than just textbooks and lectures. Engaging in experiments helps students develop problem-solving skills, encourages teamwork, and fosters a love for discovery. These activities inspire young minds to think critically and apply their knowledge in real-world scenarios.",
      },
      {
        type: "p",
        text: "Encourage your child to explore the wonders of science with these simple experiments. Who knows? They may just discover the scientist within them!",
      },
    ],
  },
  {
    slug: "adventures-in-outdoor-playtime",
    title: "Adventures in Outdoor Playtime",
    date: "2025-01-29",
    author: "LawalX",
    categories: ["Activity Collection", "Adventure"],
    image: "turf-play",
    excerpt:
      "Outdoor playtime has a profound impact on children’s physical, emotional, social, and cognitive development.",
    body: [
      {
        type: "p",
        text: "Outdoor playtime has a profound impact on children’s physical, emotional, social, and cognitive development.",
      },
      { type: "h2", text: "Physical Benefits" },
      {
        type: "item",
        title: "Motor Skills Development",
        text: "Engaging in outdoor activities helps children develop gross and fine motor skills. Activities like running, climbing, or playing ball enhance coordination and balance.",
      },
      {
        type: "item",
        title: "Physical Health",
        text: "Regular outdoor play promotes physical fitness, helps maintain a healthy weight, and reduces the risk of obesity. It also encourages active lifestyles, which can lead to lifelong healthy habits.",
      },
      {
        type: "item",
        title: "Exposure to Nature",
        text: "Being outdoors exposes children to natural sunlight, providing essential vitamin D, which is vital for bone health and immune function.",
      },
      { type: "h2", text: "Emotional Benefits" },
      {
        type: "item",
        title: "Stress Relief",
        text: "Outdoor playtime allows children to explore, which can help reduce anxiety and stress levels. Nature has a calming effect, and play can be an excellent outlet for expressing emotions.",
      },
      {
        type: "item",
        title: "Boosted Self-Esteem",
        text: "Successfully mastering new skills or overcoming challenges during play boosts confidence and self-esteem.",
      },
      { type: "h2", text: "Social Benefits" },
      {
        type: "item",
        title: "Development of Social Skills",
        text: "Playing outdoors provides opportunities for children to interact with peers, communicate, and learn teamwork and cooperation. They navigate social dynamics, resolve conflicts, and develop friendships.",
      },
      {
        type: "item",
        title: "Cultural Awareness",
        text: "Outdoor environments can include diverse groups, allowing children to learn and appreciate different cultures and backgrounds.",
      },
      { type: "h2", text: "Cognitive Benefits" },
      {
        type: "item",
        title: "Enhancement of Creativity",
        text: "Outdoor play encourages imaginative and creative thinking as children invent games and create stories in their own play scenarios. Unstructured playtime fosters innovation.",
      },
      {
        type: "item",
        title: "Critical Thinking Skills",
        text: "Whether climbing structures or building forts, outdoor play encourages risk assessment, problem-solving, and decision-making, critical components of cognitive development.",
      },
      {
        type: "p",
        text: "Overall, outdoor playtime is essential to a child’s comprehensive development. Parents and caregivers should encourage regular outdoor activities to harness these benefits fully, helping children grow into healthy, happy, and well-adjusted individuals. Creating a safe and stimulating outdoor environment can enhance these positive effects, making outdoor play an integral part of childhood.",
      },
    ],
  },
  {
    slug: "creative-crafts-for-curious-kids",
    title: "Creative Crafts for Curious Kids",
    date: "2025-01-29",
    author: "LawalX",
    categories: ["Activity Collection", "Drawing & Painting"],
    image: "bead-craft",
    excerpt:
      "Creative crafts for our children offers a multitude of advantages for curious kids, fostering their development in various ways.",
    body: [
      {
        type: "p",
        text: "Creative crafts for our children offers a multitude of advantages for curious kids, fostering their development in various ways. Here are some key benefits:",
      },
      {
        type: "item",
        title: "Enhanced Creativity and Imagination",
        text: "Engaging in creative crafts stimulates a child’s imagination. It allows them to explore new ideas, experiment with materials, and express their unique viewpoints, which can lead to greater creative thinking in other areas of life.",
      },
      {
        type: "item",
        title: "Improved Fine Motor Skills",
        text: "Craft activities, such as cutting, gluing, and shaping materials, help develop fine motor skills and hand-eye coordination. These skills are foundational for tasks like writing, typing, and other hand-based activities.",
      },
      {
        type: "item",
        title: "Problem-Solving Skills",
        text: "While crafting, kids often encounter challenges that require them to think critically and solve problems. This process enhances their ability to approach difficulties with a problem-solving mindset in everyday scenarios.",
      },
      {
        type: "item",
        title: "Boosted Self-Esteem and Confidence",
        text: "Completing a craft project gives children a sense of accomplishment. This boosts their self-esteem as they take pride in their work, encouraging them to explore more creative endeavors.",
      },
      {
        type: "item",
        title: "Encouragement of Patience and Persistence",
        text: "Crafting often takes time and requires patience, especially when projects don’t go as planned. Children learn the value of persistence, seeing how their efforts can lead to a rewarding end result.",
      },
      {
        type: "item",
        title: "Social Skills Development",
        text: "Crafting can be a collaborative activity that encourages teamwork and communication. Working on projects with peers or family members helps kids learn to share ideas, accept feedback, and negotiate roles.",
      },
      {
        type: "item",
        title: "Emotional Expression",
        text: "Crafts provide a platform for children to express their feelings and emotions. Art has therapeutic benefits, allowing kids to process their emotions and communicate what they may not yet be ready to verbalize.",
      },
      {
        type: "item",
        title: "Cultural Awareness and Exploration",
        text: "Through various crafts, children can explore different cultures and histories, fostering an appreciation for diversity. This can broaden their understanding and respect for other perspectives.",
      },
      {
        type: "item",
        title: "Connection to Nature",
        text: "Many crafts involve natural materials (like leaves, stones, and wood), linking kids to the environment. This connection can cultivate a sense of responsibility toward nature and promote eco-friendly practices.",
      },
      {
        type: "item",
        title: "Fun and Enjoyment",
        text: "Ultimately, creative crafts are an enjoyable activity that can relieve stress and provide a break from more structured learning. They allow children to play, experiment, and have fun, making learning a pleasurable experience.",
      },
    ],
  },
  {
    slug: "virtual-learning-tools-transform-early-education",
    title: "Virtual Learning Tools Transform Early Education",
    date: "2024-04-30",
    author: "LawalX",
    categories: ["Virtual learning"],
    image: "computer-lab",
    excerpt:
      "In a pioneering move, schools across the country are embracing virtual learning tools to enhance early education.",
    body: [
      {
        type: "p",
        text: "In a pioneering move, schools across the country are embracing virtual learning tools to enhance early education.",
      },
      {
        type: "p",
        text: "Virtual learning tools for our school often include interactive educational games, multimedia content, and online platforms designed to support early learning objectives. These tools can cater to different learning styles, providing a more dynamic and engaging environment.",
      },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export type SchoolEvent = {
  slug: string;
  title: string;
  date: string; // ISO
  time: string;
  venue?: "Indoor" | "Outdoor";
  address: string;
  organizer: string;
  image: string;
  gallery: string[];
  summary: string;
};

export const events: SchoolEvent[] = [
  {
    slug: "movie-date-with-classmates",
    title: "Movie Date with Classmates",
    date: "2026-12-25",
    time: "11am – 1pm",
    venue: "Indoor",
    address: "Stanfield School, Benin City",
    organizer: "Stanfield Comprehensive Academy",
    image: "movie-day-2",
    gallery: ["movie-day-1", "movie-day-5", "movie-day-6", "movie-day-8", "movie-day-readers", "movie-day-3"],
    summary: "An indoor movie date for pupils and their classmates, with popcorn and friends.",
  },
  {
    slug: "graduation-day",
    title: "Graduation Day",
    date: "2025-07-03",
    time: "8am – 5pm",
    address: "Stanfield School, Benin City",
    organizer: "Stanfield Comprehensive Academy",
    image: "lab-coats",
    gallery: ["senior-trio", "secondary-trio", "uniform-hall", "celebrate"],
    summary: "Our annual Graduation Day, celebrating pupils and students as they move on to the next stage of their journey.",
  },
  {
    slug: "stanfest-splendor",
    title: "StanFest Splendor",
    date: "2025-03-08",
    time: "2pm – 5pm",
    venue: "Outdoor",
    address: "Stanfield School, Benin City",
    organizer: "Stanfield Comprehensive Academy",
    image: "culture-parade",
    gallery: ["culture-1", "culture-2", "culture-3", "joy", "party-hall", "celebration"],
    summary: "An outdoor afternoon festival on the school grounds for pupils, parents and staff.",
  },
];

export const getEvent = (slug: string) => events.find((e) => e.slug === slug);

export const formatDate = (iso: string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" }) =>
  new Intl.DateTimeFormat("en-GB", { ...opts, timeZone: "Africa/Lagos" }).format(new Date(`${iso}T12:00:00+01:00`));
