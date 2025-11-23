// Grab elements
const input = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const messages = document.getElementById("messages");
const typingIndicator = document.getElementById("typing-indicator");
const locationInput = document.getElementById("location");
const weatherInput = document.getElementById("weather");
const locationSubmitBtn = document.getElementById("location-submit");

// Conversation state for multi-step interactions
let conversationState = {
  awaitingLocation: false,
  lastTopic: null,
};

// Add message to chat window
function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.textContent = text;
  messages.appendChild(msg);
  messages.scrollTop = messages.scrollHeight; // auto-scroll
}

// Simple bot replies
// ------------- Knowledge Base (50+ topics) -------------
const knowledgeBase = [
  /* Crop selection */
  { keywords: ["tomato", "tomatoes"], answer: "🍅 Tomatoes prefer well-drained loamy soil (pH 6.0-6.8) and full sun. Succession-plant every 2–3 weeks for continual harvests." },
  { keywords: ["cucumber", "cucumbers"], answer: "🥒 Cucumbers thrive in warm soil and need consistent moisture. Use trellises to improve airflow and reduce disease." },
  { keywords: ["lettuce"], answer: "🥬 Lettuce grows best in cool weather. Sow every two weeks for a steady supply." },
  { keywords: ["spinach"], answer: "🌱 Spinach tolerates light frost. Plant early spring or late summer; high nitrogen boosts leafy growth." },
  { keywords: ["strawberry", "strawberries"], answer: "🍓 Strawberries enjoy slightly acidic soil. Remove runners in year 1 to focus energy on root establishment." },
  { keywords: ["blueberry", "blueberries"], answer: "🫐 Blueberries need acidic soil and mycorrhizal companions. Mulch with pine needles." },
  { keywords: ["corn", "maize"], answer: "🌽 Corn is wind-pollinated; sow blocks (not rows) for better pollination. Requires high nitrogen." },
  { keywords: ["wheat"], answer: "🌾 Wheat prefers well-drained clay-loam soil; plant winter wheat 6–8 weeks before hard frost." },
  { keywords: ["rice"], answer: "🍚 Rice needs flooded paddies for weed suppression; maintain 5-10 cm water depth until grain fill." },
  { keywords: ["soybean", "soybeans"], answer: "🌱 Soybeans fix nitrogen; inoculate seed with Bradyrhizobium for optimal nodulation." },
  { keywords: ["carrot", "carrots"], answer: "🥕 Carrots need loose, stone-free soil for straight roots. Sow directly and keep moist." },
  { keywords: ["potato", "potatoes"], answer: "🥔 Potatoes prefer slightly acidic soil. Hill up soil as plants grow to protect tubers from light." },
  { keywords: ["onion", "onions"], answer: "🧅 Onions can be grown from seed, sets, or transplants. Require consistent moisture and full sun." },
  { keywords: ["garlic"], answer: "🧄 Garlic is best planted in fall for harvest the following summer. Needs well-drained soil." },
  { keywords: ["broccoli"], answer: "🥦 Broccoli thrives in cool weather. Needs consistent moisture and rich soil. Harvest central head first, then side shoots." },
  { keywords: ["cabbage"], answer: "🥬 Cabbage is a heavy feeder. Plant in rich, well-drained soil. Protect from cabbage worms." },
  { keywords: ["pepper", "peppers"], answer: "🌶️ Peppers love heat and sun. Start indoors and transplant after all danger of frost has passed." },
  { keywords: ["eggplant"], answer: "🍆 Eggplant needs warm temperatures and full sun. Support plants with stakes as fruits develop." },
  { keywords: ["okra"], answer: "💚 Okra is a heat-loving plant. Thrives in full sun and well-drained soil. Harvest pods when young and tender." },
  { keywords: ["sweet potato", "sweet potatoes"], answer: "🍠 Sweet potatoes need a long, warm growing season. Plant slips after the last frost." },
  { keywords: ["basil"], answer: "🌿 Basil is a tender herb that loves sun and warmth. Pinch back regularly to encourage bushy growth." },
  { keywords: ["mint"], answer: "🍃 Mint is a vigorous grower. Best grown in containers to prevent it from spreading too aggressively." },
  { keywords: ["rosemary"], answer: "🌿 Rosemary is a woody herb that prefers full sun and well-drained soil. Drought-tolerant once established." },
  { keywords: ["thyme"], answer: "🌿 Thyme is a low-growing herb that thrives in full sun and poor to moderately fertile soil." },
  { keywords: ["oregano"], answer: "🌿 Oregano is a hardy perennial herb. Prefers full sun and well-drained soil. Great for Mediterranean dishes." },
  { keywords: ["cilantro"], answer: "🌿 Cilantro prefers cool weather. Bolts quickly in heat. Succession plant for continuous harvest." },
  { keywords: ["dill"], answer: "🌿 Dill is an annual herb. Grows best in full sun and well-drained soil. Attracts beneficial insects." },
  { keywords: ["parsley"], answer: "🌿 Parsley is a biennial herb often grown as an annual. Prefers moist, well-drained soil and partial shade." },
  { keywords: ["sage"], answer: "🌿 Sage is a perennial herb. Prefers full sun and well-drained soil. Drought-tolerant." },
  { keywords: ["chive", "chives"], answer: "🌿 Chives are perennial herbs. Grow in full sun to partial shade and well-drained soil." },
  { keywords: ["lavender"], answer: "💜 Lavender is a fragrant herb that loves full sun and well-drained soil. Attracts pollinators." },
  { keywords: ["sunflower", "sunflowers"], answer: "🌻 Sunflowers are easy to grow and attract pollinators. Need full sun and well-drained soil." },
  { keywords: ["zucchini"], answer: "🥒 Zucchini is a prolific producer. Needs full sun and rich soil. Harvest regularly to encourage more fruit." },
  { keywords: ["pumpkin"], answer: "🎃 Pumpkins need a long, warm growing season and plenty of space. Grow on mounds for better drainage." },
  { keywords: ["watermelon"], answer: "🍉 Watermelons need hot weather and plenty of water. Grow on a trellis to save space." },
  { keywords: ["cantaloupe"], answer: "🍈 Cantaloupes need warm temperatures and full sun. Grow on a trellis or allow to sprawl." },
  { keywords: ["snap pea", "snap peas"], answer: "🫛 Snap peas are cool-season crops. Grow on a trellis for support. Harvest pods when plump." },
  { keywords: ["snow pea", "snow peas"], answer: "🫛 Snow peas are cool-season crops. Grow on a trellis for support. Harvest pods when flat." },
  { keywords: ["green bean", "green beans"], answer: "🫛 Green beans are easy to grow. Bush beans don't need support, pole beans do." },
  { keywords: ["lima bean", "lima beans"], answer: "🫛 Lima beans need warm weather. Grow on a trellis for pole varieties." },
  { keywords: ["fava bean", "fava beans"], answer: "🫘 Fava beans are cool-season crops. Can tolerate some frost. Harvest pods when young." },
  { keywords: ["radish", "radishes"], answer: "🌶️ Radishes are quick-growing cool-season crops. Sow directly and harvest promptly." },
  { keywords: ["turnip", "turnips"], answer: "🧅 Turnips are cool-season root crops. Grow for both roots and greens." },
  { keywords: ["beet", "beets"], answer: "🌱 Beets are cool-season root crops. Grow for both roots and greens." },
  { keywords: ["swiss chard"], answer: "🥬 Swiss chard is a leafy green that tolerates both cool and warm weather. Harvest outer leaves." },
  { keywords: ["kale"], answer: "🥬 Kale is a very cold-hardy leafy green. Flavor improves after a frost." },
  { keywords: ["collard green", "collard greens"], answer: "🥬 Collard greens are heat-tolerant leafy greens. Flavor improves after a frost." },
  { keywords: ["mustard green", "mustard greens"], answer: "🥬 Mustard greens are quick-growing leafy greens with a pungent flavor." },
  { keywords: ["arugula"], answer: "🥬 Arugula is a quick-growing leafy green with a peppery flavor. Bolts in heat." },
  { keywords: ["bok choy"], answer: "🥬 Bok choy is a quick-growing leafy green. Prefers cool weather." },
  { keywords: ["kohlrabi"], answer: "🥬 Kohlrabi is a cool-season crop. Grow for its swollen stem." },
  { keywords: ["artichoke"], answer: "🌸 Artichokes are perennial plants. Need a long growing season and mild winters." },
  { keywords: ["asparagus"], answer: "🌱 Asparagus is a perennial vegetable. Takes a few years to establish but produces for decades." },
  { keywords: ["rhubarb"], answer: "🌿 Rhubarb is a perennial plant. Grow for its edible stalks. Do not eat the leaves." },
  { keywords: ["ginger"], answer: "🌱 Ginger needs a warm, humid climate and partial shade. Grow from rhizomes." },
  { keywords: ["turmeric"], answer: "🌱 Turmeric needs a warm, humid climate and partial shade. Grow from rhizomes." },
  { keywords: ["lemongrass"], answer: "🌿 Lemongrass is a tropical grass. Grows best in full sun and moist soil." },
  { keywords: ["fennel"], answer: "🌿 Fennel is a cool-season crop. Grow for its bulb, leaves, and seeds." },
  { keywords: ["celery"], answer: "🥬 Celery needs consistent moisture and cool temperatures. Can be challenging to grow." },
  { keywords: ["leek", "leeks"], answer: "🧅 Leeks are cool-season crops. Blanch stems by hilling soil around them for tender white stalks." },
  { keywords: ["parsnip", "parsnips"], answer: "🥕 Parsnips are cool-season root crops. Flavor improves after a frost." },
  { keywords: ["rutabaga", "rutabagas"], answer: "🧅 Rutabagas are cool-season root crops. A cross between a turnip and a cabbage." },
  { keywords: ["salsify"], answer: "🥕 Salsify is a root vegetable with an oyster-like flavor. Needs deep, loose soil." },
  { keywords: ["scorzonera"], answer: "🥕 Scorzonera is a root vegetable similar to salsify. Has black skin and white flesh." },
  { keywords: ["sweet corn"], answer: "🌽 Sweet corn needs full sun and rich soil. Plant in blocks for good pollination." },
  { keywords: ["popcorn"], answer: "🍿 Popcorn is grown similarly to sweet corn but harvested when kernels are dry and hard." },
  { keywords: ["flint corn"], answer: "🌽 Flint corn is a type of corn with hard kernels, often used for cornmeal or decoration." },
  { keywords: ["dent corn"], answer: "🌽 Dent corn is a type of corn with a dent in the top of each kernel, primarily used for animal feed and ethanol." },
  { keywords: ["heirloom tomato"], answer: "🍅 Heirloom tomatoes are open-pollinated varieties passed down through generations, known for diverse flavors and colors." },
  { keywords: ["cherry tomato"], answer: "🍒 Cherry tomatoes are small, sweet tomatoes, great for snacking and salads. Very prolific." },
  { keywords: ["roma tomato"], answer: "🍅 Roma tomatoes are plum-shaped, meaty tomatoes, ideal for sauces and canning." },
  { keywords: ["beefsteak tomato"], answer: "🥩 Beefsteak tomatoes are large, juicy tomatoes, perfect for slicing and sandwiches." },
  { keywords: ["aphids", "pest control", "aphid prevention"], answer: "🐞 To prevent aphids, try introducing beneficial insects like ladybugs, using neem oil, or a strong spray of water to dislodge them. Ensure good air circulation and avoid over-fertilizing with nitrogen." },
  {
    keywords: ["overwatering", "too much water", "yellow leaves water", "drooping leaves water"],
    answer: "💧 Overwatering is a common issue. Signs include yellowing or drooping leaves, stunted growth, and moldy soil. To prevent it, check soil moisture before watering, use well-draining soil, and ensure pots have drainage holes. Water thoroughly but less frequently."
  },
  {
    keywords: ["underwatering", "not enough water", "wilting leaves dry"],
    answer: "☀️ Underwatering causes wilting, dry and crispy leaves, and slow growth. To prevent it, feel the soil regularly; if it's dry an inch or two down, it's time to water. Water deeply until it drains from the bottom."
  },
  {
    keywords: ["poor soil", "bad soil", "soil quality"],
    answer: "🌱 Poor soil can lead to nutrient deficiencies and drainage issues. Improve your soil by adding organic matter like compost. This enhances fertility, water retention, and drainage, creating a healthier environment for roots."
  },
  {
    keywords: ["not enough sunlight", "low light", "shade plants"],
    answer: "☀️ Most vegetables need at least 6-8 hours of direct sunlight daily. Signs of insufficient light include leggy growth, pale leaves, and poor flowering/fruiting. Ensure your plants are in the sunniest spot available or consider grow lights."
  },
  {
    keywords: ["wrong plant choice", "unsuitable plants"],
    answer: "🤔 Choosing the wrong plants for your climate or space is a common mistake. Research plants that thrive in your specific climate zone and consider their mature size. Start with easy-to-grow varieties like lettuce, radishes, or bush beans."
  },
  {
    keywords: ["companion planting", "plant pairings", "beneficial plants"],
    answer: "🌱 Companion planting is the practice of planting different crops in close proximity for mutual benefit. This can include pest control, attracting beneficial insects, maximizing space, and improving plant growth or flavor. Some popular pairings include tomatoes and basil, carrots and rosemary, and the 'Three Sisters' (corn, beans, and squash). Marigolds are also often used to deter pests. It's a great way to create a more resilient and productive garden naturally!"
  },
  {
    keywords: ["easy-to-grow crops for beginners", "beginner friendly plants", "first time gardener crops"],
    answer: "🌱 For beginners, easy-to-grow crops build confidence. Excellent choices include lettuce, radishes, bush beans, spinach, zucchini, and herbs like basil, mint, and chives. These are generally less demanding regarding soil, water, and pest control, making them ideal for your first gardening adventures!"
  },
  {
    keywords: ["how to start seeds indoors", "starting seeds indoors", "seed starting guide"],
    answer: "🏡 Starting seeds indoors gives plants a head start. Check seed packets for timing. You'll need seed-starting mix, trays, and a light source. Plant seeds at recommended depth, keep soil moist, and provide 12-16 hours of light daily. Harden off seedlings before transplanting outdoors."
  },
];

// New: Data structure for month-specific planting advice
const monthPlantingAdvice = {
  "january": {
    "temperate": "In January, focus on planning your garden, ordering seeds, and starting cool-season crops indoors like lettuce and spinach.",
    "tropical": "January is a great time to plant heat-loving crops like tomatoes, peppers, and eggplant in tropical climates.",
    "arid": "For arid regions in January, consider planting drought-tolerant herbs and vegetables. Ensure efficient irrigation.",
    "continental": "In continental climates, January is ideal for indoor seed starting. Plan your spring garden layout."
  },
  "february": {
    "temperate": "February is good for starting more seeds indoors, pruning fruit trees, and preparing garden beds for spring planting.",
    "tropical": "Continue planting warm-season vegetables. Monitor for pests and diseases as humidity increases.",
    "arid": "Plant onions, carrots, and radishes. Protect young plants from strong winds.",
    "continental": "Start broccoli, cabbage, and kale indoors. Check your gardening tools and equipment."
  },
  "march": {
    "temperate": "March is when you can start planting cool-season crops directly outdoors, such as peas, spinach, and radishes.",
    "tropical": "Plant corn, beans, and squash. Ensure good drainage to prevent root rot.",
    "arid": "Plant melons, cucumbers, and peppers. Provide shade during the hottest parts of the day.",
    "continental": "Direct sow cool-season crops like lettuce and peas. Harden off seedlings started indoors."
  },
  "april": {
    "temperate": "April is perfect for planting most warm-season crops like tomatoes, peppers, and beans after the last frost.",
    "tropical": "Plant sweet potatoes and okra. Be vigilant about pest control.",
    "arid": "Plant heat-tolerant crops like okra and sweet potatoes. Maintain consistent watering.",
    "continental": "Plant warm-season vegetables after the danger of frost has passed. Fertilize garden beds."
  },
  "may": {
    "temperate": "In May, ensure all warm-season crops are planted. Focus on weeding, mulching, and consistent watering.",
    "tropical": "Harvest early plantings and prepare for successive planting. Consider cover crops for soil health.",
    "arid": "Continue planting heat-loving crops. Use mulch to conserve soil moisture.",
    "continental": "Monitor for pests and diseases. Provide adequate water as temperatures rise."
  },
  "june": {
    "temperate": "June is a time for maintenance: regular watering, fertilizing, and pest management. Enjoy your first harvests!",
    "tropical": "Plant ginger and turmeric. Manage heavy rainfall and potential flooding.",
    "arid": "Harvest early crops. Plant a second round of heat-tolerant vegetables.",
    "continental": "Harvest cool-season crops. Plant quick-growing warm-season vegetables for a second harvest."
  },
  "july": {
    "temperate": "July is peak harvest season for many crops. Continue watering and watch out for summer pests.",
    "tropical": "Plant leafy greens that can tolerate some shade. Protect plants from intense sun.",
    "arid": "Focus on harvesting. Consider shade cloths for sensitive plants.",
    "continental": "Continue harvesting. Plant fall crops like beans and squash for a late-season yield."
  },
  "august": {
    "temperate": "In August, start planning for fall gardens. Plant cool-season crops for a late-season harvest.",
    "tropical": "Plant root vegetables like carrots and radishes. Prepare for cooler, drier weather.",
    "arid": "Prepare beds for fall planting. Improve soil with compost.",
    "continental": "Harvest summer crops. Plant cool-season vegetables for a fall harvest."
  },
  "september": {
    "temperate": "September is ideal for planting fall vegetables like broccoli, cabbage, and kale. Harvest summer crops.",
    "tropical": "Plant cool-season vegetables as temperatures begin to drop. Monitor for fungal diseases.",
    "arid": "Plant garlic and onions. Prepare for winter protection of perennial plants.",
    "continental": "Harvest fall crops. Clean up garden beds and plant cover crops."
  },
  "october": {
    "temperate": "October is for harvesting fall crops, planting garlic, and preparing garden beds for winter.",
    "tropical": "Plant herbs and leafy greens. Enjoy the cooler weather for gardening.",
    "arid": "Plant winter vegetables like spinach and lettuce. Protect from early frosts.",
    "continental": "Harvest remaining crops. Winterize irrigation systems and garden tools."
  },
  "november": {
    "temperate": "In November, focus on garden cleanup, mulching, and protecting tender perennials from frost.",
    "tropical": "Plant peas and beans. Prepare for the dry season.",
    "arid": "Plant cover crops to improve soil. Protect sensitive plants from cold nights.",
    "continental": "Clean up garden debris. Apply thick mulch to garden beds for winter protection."
  },
  "december": {
    "temperate": "December is a time for rest and planning. Review your past season and dream up next year's garden.",
    "tropical": "Plant tomatoes, peppers, and other warm-season crops. Enjoy the mild weather.",
    "arid": "Plant cool-season vegetables. Provide windbreaks for young plants.",
    "continental": "Plan your garden for the upcoming year. Maintain indoor plants."
  }
};

// New: Function to get month-specific planting advice
function getMonthSpecificAdvice(month, climateZone) {
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const currentMonthName = monthNames[month];
  let advice = `In ${currentMonthName}, consider the following for your ${climateZone} climate: `;

  const monthData = monthPlantingAdvice[month.toLowerCase()];
  if (monthData && monthData[climateZone.toLowerCase()]) {
    return monthData[climateZone.toLowerCase()];
  }
  return `I don't have specific planting advice for ${month} in a ${climateZone} climate.`;
}

// New: Function to get personalized advice based on location and weather
function getPersonalizedAdvice(location, weather) {
  let advice = `Based on your ${location} climate zone and ${weather} weather, here's some personalized advice: `;

  // Example advice (can be expanded with more sophisticated logic)
  if (location.toLowerCase().includes("tropical")) {
    advice += "Focus on heat-loving crops like okra, sweet potatoes, and certain varieties of peppers. Ensure good drainage during rainy seasons.";
  } else if (location.toLowerCase().includes("temperate")) {
    advice += "Spring is ideal for planting leafy greens, peas, and root vegetables. Summer is great for tomatoes, corn, and beans. Prepare for frost in autumn.";
  } else if (location.toLowerCase().includes("arid")) {
    advice += "Prioritize drought-tolerant plants and efficient irrigation methods like drip systems. Consider shade cloths to protect from intense sun.";
  } else {
    advice += "Consider researching local agricultural guides for best practices in your specific region.";
  }

  if (weather.toLowerCase().includes("sunny")) {
    advice += " Ensure adequate watering, especially for young plants. Monitor for signs of heat stress.";
  } else if (weather.toLowerCase().includes("rainy")) {
    advice += " Check for proper drainage to prevent waterlogging and fungal diseases. This is a good time to collect rainwater.";
  } else if (weather.toLowerCase().includes("dry")) {
    advice += " Implement water conservation techniques and mulch heavily to retain soil moisture.";
  }
  return advice;
}

// ---------- 2. Handle user location input ----------
function handleLocationInput(location, weather) {
  const advice = getPersonalizedAdvice(location, weather);
  addMessage(advice, "bot");
}

// Smart reply function with improved logic
async function smartReply(userText) {
  const lowerCaseText = userText.toLowerCase();
  const currentMonth = new Date().toLocaleString('en-us', { month: 'long' });
  const userPreferences = JSON.parse(localStorage.getItem("agriaiUserPreferences"));
  const isBeginner = userPreferences && userPreferences.experienceLevel === "beginner";

  // New: Extract month and climate from user input
  const monthMatch = /(january|february|march|april|may|june|july|august|september|october|november|december)/.exec(lowerCaseText);
  const climateMatch = /(warm, rainy|temperate|tropical|arid|continental)/.exec(lowerCaseText);

  if (monthMatch && climateMatch) {
    const extractedMonth = monthMatch[0];
    let extractedClimate = climateMatch[0];

    // Map descriptive climate to predefined climate zones
    if (extractedClimate === "warm, rainy") {
      extractedClimate = "tropical";
    }

    const monthAdvice = getMonthSpecificAdvice(extractedMonth, extractedClimate);
    if (monthAdvice && monthAdvice !== `I don't have specific planting advice for ${extractedMonth} in a ${extractedClimate} climate.`) {
      return monthAdvice;
    }
  }

  // 1. Check for direct knowledge base matches first (more specific)
  for (const entry of knowledgeBase) {
    for (const keyword of entry.keywords) {
      if (lowerCaseText.includes(keyword)) {
        let response = entry.answer;
        // Add beginner-friendly context if applicable
        if (isBeginner) {
          if (keyword === "tomato" || keyword === "tomatoes") {
            response += " For beginners, tomatoes are a great choice! Start with a sturdy cage or stake for support.";
          } else if (keyword === "cucumber" || keyword === "cucumbers") {
            response += " Cucumbers are relatively easy for beginners. Ensure consistent watering to avoid bitter fruits.";
          } else if (keyword === "aphids") {
            response += " As a beginner, early detection is key! Check your plants regularly for small green or black bugs on new growth.";
          }
          // Add more beginner-specific tips for other keywords as needed
        }
        return response;
      }
    }
  }

  // 2. Check for beginner-specific questions (reordered and refined for priority)
  if (/(common beginner mistake|common mistake|avoid error)/.test(lowerCaseText) && isBeginner) {
    return "For beginners, common mistakes include overwatering, planting in poor soil, and not providing enough sunlight. Would you like tips on any of these?";
  } else if (/(beginner|first-time|new to gardening)/.test(lowerCaseText) && isBeginner) {
    return "Welcome to the world of gardening! As a beginner, I recommend starting with easy-to-grow plants like lettuce, radishes, or bush beans. What would you like to learn first?";
  }

  // 3. Check for month-specific planting advice (if location is known)
  if (userPreferences && userPreferences.climateZone) {
    const monthAdvice = getMonthSpecificAdvice(currentMonth, userPreferences.climateZone);
    if (monthAdvice && monthAdvice !== `I don't have specific planting advice for ${currentMonth} in a ${userPreferences.climateZone} climate.`) {
      return monthAdvice;
    }
  }

  // 4. General regex patterns (less specific)
  if (/(hello|hi|hey)/.test(lowerCaseText)) {
    return "Hello there! How can I help you with your farm today?";
  } else if (/(how are you|whats up)/.test(lowerCaseText)) {
    return "I'm a bot, so I don't have feelings, but I'm ready to help you with your farming questions!";
  } else if (/(weather|temperature|forecast)/.test(lowerCaseText)) {
    return "I can provide general advice, but for specific weather, please check a local weather app!";
  } else if (/(soil|dirt|ground)/.test(lowerCaseText)) {
    return "Healthy soil is the foundation of a successful garden! Are you interested in soil testing, amendments, or types of soil?";
  } else if (/(water|watering)/.test(lowerCaseText)) {
    return "Watering needs vary greatly by plant, climate, and soil type. What plant are you asking about?";
  } else if (/(plant|grow|cultivate)/.test(lowerCaseText)) {
    return "What kind of plant are you interested in? I can provide tips on many different crops!";
  } else if (/(pest|bug|insect|disease)/.test(lowerCaseText)) {
    return "Pests and diseases can be tricky. Can you describe the problem or the plant affected?";
  } else if (/(fertilizer|nutrient)/.test(lowerCaseText)) {
    return "Fertilizers provide essential nutrients. Are you looking for organic options, or advice on specific nutrient deficiencies?";
  } else if (/(harvest|picking)/.test(lowerCaseText)) {
    return "Harvesting at the right time ensures the best flavor and yield. What crop are you planning to harvest?";
  } else if (/(thank you|thanks)/.test(lowerCaseText)) {
    return "You're welcome! Happy to help.";
  }

  // 5. Fallback response
  return "I'm still learning! Can you rephrase your question or ask about a specific crop or farming topic?";
}

// Bot response function
async function botRespond(userText) {
  try {
    const response = await smartReply(userText);
    addMessage(response, "bot");
  } catch (error) {
    console.error("Error in botRespond:", error);
    addMessage("Oops! I encountered an error while trying to respond. Please try again.", "bot");
  }
}

// Function to process user input
async function processUserInput() {
  const userText = input.value.trim();
  if (userText) {
    addMessage(userText, "user");
    input.value = "";
    typingIndicator.classList.remove("hidden");
    try {
      await botRespond(userText.toLowerCase());
    } catch (error) {
      console.error("Error during bot response:", error);
      addMessage("Oops! Something went wrong while I was thinking. Please try again.", "bot");
    } finally {
      typingIndicator.classList.add("hidden");
    }
  }
}

// ---------- 3. Add location input UI ----------
const locationForm = document.createElement("div");
locationForm.innerHTML = `
  <div id="location-input">
    <label for="location">Enter your climate zone (e.g., tropical, temperate):</label>
    <input type="text" id="location" placeholder="e.g., tropical" />
    <label for="weather">Current weather (e.g., sunny, rainy, dry):</label>
    <input type="text" id="weather" placeholder="e.g., sunny" />
    <button id="location-submit">Submit</button>
  </div>
`;
document.body.insertBefore(locationForm, document.querySelector(".chat"));

// ---------- 4. Handle location form submission ----------
document.getElementById("location-submit").addEventListener("click", () => {
  const location = document.getElementById("location").value.trim();
  const weather = document.getElementById("weather").value.trim();
  if (!location) {
    addMessage("🌍 Please enter your climate zone.", "bot");
    return;
  }
  handleLocationInput(location, weather);
});

// Event Listeners
document.addEventListener("DOMContentLoaded", () => {
  sendBtn.addEventListener("click", processUserInput);
  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      processUserInput();
    }
  });
  document.getElementById("quick-actions").addEventListener("click", e => {
    if (e.target.dataset.question) {
      input.value = e.target.dataset.question;
      sendBtn.click();
    }
  });
  document.getElementById("clear-btn").addEventListener("click", () => {
    messages.innerHTML = "";
    addMessage("Hello! How can I assist you with your farming today?", "bot");
  });

  // New: Theme Toggle Logic
  const themeToggleBtn = document.getElementById("theme-toggle");
  const currentTheme = localStorage.getItem("theme");

  if (currentTheme) {
    document.body.classList.add(currentTheme);
    if (currentTheme === "dark-mode") {
      themeToggleBtn.textContent = "🌙"; // Moon icon for dark mode
    } else {
      themeToggleBtn.textContent = "☀️"; // Sun icon for light mode
    }
  } else {
    // Default to light mode if no preference is set
    document.body.classList.add("light-mode");
    themeToggleBtn.textContent = "☀️";
  }

  themeToggleBtn.addEventListener("click", () => {
    if (document.body.classList.contains("dark-mode")) {
      document.body.classList.remove("dark-mode");
      document.body.classList.add("light-mode");
      localStorage.setItem("theme", "light-mode");
      themeToggleBtn.textContent = "☀️";
    } else {
      document.body.classList.remove("light-mode");
      document.body.classList.add("dark-mode");
      localStorage.setItem("theme", "dark-mode");
      themeToggleBtn.textContent = "🌙";
    }
  });

  // New: Onboarding logic
  const onboardingModal = document.getElementById("onboarding-modal");
  const onboardingForm = document.getElementById("onboarding-form");
  const experienceLevel = document.getElementById("experience-level");
  const gardeningSpace = document.getElementById("gardening-space");
  const climateZonePref = document.getElementById("climate-zone-pref");
  const preferredCrops = document.getElementById("preferred-crops");

  // Check if user preferences exist in localStorage
  const userPreferences = JSON.parse(localStorage.getItem("agriaiUserPreferences"));

  if (!userPreferences) {
    onboardingModal.style.display = "flex"; // Show the modal
  } else {
    // If preferences exist, provide a personalized welcome
    displayPersonalizedWelcome(userPreferences);
  }

  onboardingForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const preferences = {
      experienceLevel: experienceLevel.value,
      gardeningSpace: gardeningSpace.value,
      climateZone: climateZonePref.value.trim(),
      preferredCrops: preferredCrops.value.split(",").map(crop => crop.trim()).filter(crop => crop !== "")
    };

    localStorage.setItem("agriaiUserPreferences", JSON.stringify(preferences));
    onboardingModal.style.display = "none"; // Hide the modal

    displayPersonalizedWelcome(preferences);
  });

  function displayPersonalizedWelcome(preferences) {
    let welcomeMessage = `Welcome back, ${preferences.experienceLevel} farmer! `;
    welcomeMessage += `Based on your ${preferences.gardeningSpace} and ${preferences.climateZone} climate, here are some initial recommendations: `;

    if (preferences.preferredCrops.length > 0) {
      welcomeMessage += `You're interested in ${preferences.preferredCrops.join(", ")}. `;
    }

    if (preferences.experienceLevel === "beginner") {
      welcomeMessage += "Let's start with some easy-to-grow crops and basic gardening tips!";
    } else if (preferences.experienceLevel === "intermediate") {
      welcomeMessage += "We can explore more advanced techniques and diverse crop options.";
    } else if (preferences.experienceLevel === "experienced") {
      welcomeMessage += "Great to have you! Let's dive into optimizing your yields and sustainable practices.";
    }
    addMessage(welcomeMessage, "bot");
  }
});

// Function to generate the Season Wheel
function generateSeasonWheel() {
  const seasonWheelDisplay = document.getElementById('season-wheel-display');
  seasonWheelDisplay.innerHTML = ''; // Clear previous content

  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const climateZone = JSON.parse(localStorage.getItem("agriaiUserPreferences"))?.climateZone || "temperate"; // Default to temperate if not set

  const wheelContainer = document.createElement('div');
  wheelContainer.classList.add('season-wheel-container');

  months.forEach((month, index) => {
    const monthSegment = document.createElement('div');
    monthSegment.classList.add('month-segment');
    monthSegment.style.transform = `rotate(${index * 30}deg) skewY(30deg)`; // Rotate and skew for wheel effect

    const monthName = document.createElement('span');
    monthName.classList.add('month-name');
    monthName.textContent = month;
    monthSegment.appendChild(monthName);

    const adviceText = document.createElement('p');
    adviceText.classList.add('month-advice-text');
    const advice = monthPlantingAdvice[month.toLowerCase()]?.[climateZone.toLowerCase()] || `No specific advice for ${month} in ${climateZone}.`;
    adviceText.textContent = advice;
    monthSegment.appendChild(adviceText);

    wheelContainer.appendChild(monthSegment);
  });

  seasonWheelDisplay.appendChild(wheelContainer);
}

// Function to log activities and check for milestones
function logActivity() {
  const plantNameInput = document.getElementById('tracked-plant-name');
  const trackerActionSelect = document.getElementById('tracker-action');
  const activityLog = document.getElementById('activity-log');
  const milestoneCelebrations = document.getElementById('milestone-celebrations');

  const plantName = plantNameInput.value.trim();
  const action = trackerActionSelect.value;

  if (plantName) {
    const timestamp = new Date().toLocaleString();
    const logEntry = document.createElement('li');
    logEntry.textContent = `${timestamp}: ${plantName} - ${action}`;
    activityLog.prepend(logEntry); // Add to top

    // Store in local storage
    let activities = JSON.parse(localStorage.getItem('agriaiActivities')) || [];
    activities.unshift({ plantName, action, timestamp });
    localStorage.setItem('agriaiActivities', JSON.stringify(activities));

    // Check for milestones
    checkMilestones(activities, milestoneCelebrations);

    plantNameInput.value = ''; // Clear input
  }
}

// Function to check and display milestones
function checkMilestones(activities, milestoneCelebrations) {
  milestoneCelebrations.innerHTML = ''; // Clear previous celebrations

  const plantedCount = activities.filter(a => a.action === 'planted').length;
  const harvestedCount = activities.filter(a => a.action === 'harvested').length;

  if (plantedCount >= 1) {
    const milestone = document.createElement('p');
    milestone.classList.add('milestone');
    milestone.textContent = `🎉 You've planted ${plantedCount} crop(s)! Keep up the great work!`;
    milestoneCelebrations.appendChild(milestone);
  }
  if (harvestedCount >= 1) {
    const milestone = document.createElement('p');
    milestone.classList.add('milestone');
    milestone.textContent = `🥳 You've harvested ${harvestedCount} crop(s)! Enjoy the fruits of your labor!`;
    milestoneCelebrations.appendChild(milestone);
  }
  // Add more complex milestones here (e.g., first harvest of a specific crop, 10 waterings, etc.)
}

// Event Listeners for new features
document.addEventListener('DOMContentLoaded', () => {
  // Season Wheel
  if (document.getElementById('season-wheel-display')) {
    generateSeasonWheel();
  }

  // Success Tracker
  const logActivityBtn = document.getElementById('log-activity-btn');
  if (logActivityBtn) {
    logActivityBtn.addEventListener('click', logActivity);
    // Load existing activities on page load
    const activities = JSON.parse(localStorage.getItem('agriaiActivities')) || [];
    const activityLog = document.getElementById('activity-log');
    const milestoneCelebrations = document.getElementById('milestone-celebrations');
    activities.forEach(activity => {
      const logEntry = document.createElement('li');
      logEntry.textContent = `${activity.timestamp}: ${activity.plantName} - ${activity.action}`;
      activityLog.appendChild(logEntry);
    });
    checkMilestones(activities, milestoneCelebrations);
  }
});