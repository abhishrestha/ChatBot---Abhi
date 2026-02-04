// Conversation flows and responses for the chatbot
export const conversationFlows = {
  greeting: {
    message: "👋 Hello! I'm Abhi, your AI assistant. How can I help you today?",
    quickReplies: [
      { id: "tips", label: "💡 Study Tips", value: "study_tips" },
      { id: "routine", label: "📚 Study Routine", value: "study_routine" },
      { id: "math", label: "🔢 Math Help", value: "math_help" },
      { id: "english", label: "📖 English Help", value: "english_help" },
    ],
  },
  study_tips: {
    message:
      "3 tips to improve studying:\n\n1. Set Goals: Break goals into smaller targets.\n2. Study Schedule: Dedicate specific times.\n3. Active Learning: Take notes and quiz yourself.",
    quickReplies: [
      { id: "more", label: "📖 More Help", value: "more_help" },
      { id: "info", label: "💬 Collect Info", value: "collect_info" },
      { id: "back", label: "↩️ Back", value: "greeting" },
    ],
  },
  study_routine: {
    message:
      "📅 Smart Study Routine:\n\n• Morning: Review previous day's notes (20 min)\n• Afternoon: Focus on new concepts (1 hour)\n• Evening: Practice problems (30 min)\n• Night: Summarize learnings (15 min)",
    quickReplies: [
      { id: "more", label: "More Info", value: "more_help" },
      { id: "back", label: "Back", value: "greeting" },
    ],
  },
  math_help: {
    message:
      "🔢 I can help with:\n• Algebra & Geometry\n• Calculus concepts\n• Problem solving\n• Practice exercises",
    quickReplies: [
      { id: "topic", label: "Choose Topic", value: "ask_math_topic" },
      { id: "back", label: "Back", value: "greeting" },
    ],
  },
  english_help: {
    message:
      "📝 I can assist with:\n• Grammar corrections\n• Essay structure\n• Vocabulary building\n• Writing tips",
    quickReplies: [
      { id: "topic", label: "Choose Topic", value: "ask_english_topic" },
      { id: "back", label: "Back", value: "greeting" },
    ],
  },
  more_help: {
    message:
      "Here are ways I can assist:\n\n📘 Smart study routine\n🔢 Math solving assistant\n⚡ English coaching help",
    quickReplies: [
      { id: "routine", label: "Study Routine", value: "study_routine" },
      { id: "math", label: "Math Help", value: "math_help" },
      { id: "english", label: "English Help", value: "english_help" },
    ],
  },
  collect_info: {
    message: "I'd love to help you better! What's your name?",
    quickReplies: [
      { id: "skip", label: "Skip", value: "greeting" },
    ],
  },
  ask_math_topic: {
    message: "What math topic would you like help with? (e.g., Algebra, Geometry, Calculus)",
    quickReplies: [
      { id: "algebra", label: "Algebra", value: "math_algebra" },
      { id: "geometry", label: "Geometry", value: "math_geometry" },
      { id: "back", label: "Back", value: "math_help" },
    ],
  },
  ask_english_topic: {
    message:
      "What English topic do you need help with? (e.g., Grammar, Essay Writing, Vocabulary)",
    quickReplies: [
      { id: "grammar", label: "Grammar", value: "english_grammar" },
      { id: "essay", label: "Essay", value: "english_essay" },
      { id: "back", label: "Back", value: "english_help" },
    ],
  },
};

export const getBotResponse = (userInput: string, lastFlow: string = "greeting"): {
  message: string;
  quickReplies?: Array<{ id: string; label: string; value: string }>;
} => {
  const input = userInput.toLowerCase();

  // Match quick reply flows
  if (conversationFlows[input as keyof typeof conversationFlows]) {
    return conversationFlows[input as keyof typeof conversationFlows];
  }

  // Default responses for user input
  if (
    input.includes("hello") ||
    input.includes("hi") ||
    input.includes("hey") ||
    input.includes("start")
  ) {
    return conversationFlows.greeting;
  }

  if (input.includes("math") || input.includes("algebra") || input.includes("geometry")) {
    return conversationFlows.math_help;
  }

  if (input.includes("english") || input.includes("grammar") || input.includes("essay")) {
    return conversationFlows.english_help;
  }

  if (input.includes("study") || input.includes("routine")) {
    return conversationFlows.study_routine;
  }

  if (input.includes("tip") || input.includes("improve")) {
    return conversationFlows.study_tips;
  }

  // Default fallback response
  return {
    message:
      "Thanks for your input! I can help you with study tips, math, English, or creating a study routine. What would you like to explore?",
    quickReplies: conversationFlows.greeting.quickReplies,
  };
};
