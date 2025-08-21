import Groq from "groq-sdk";
import readline from "readline";
import { vectorStore } from "./prepare";
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

async function chat() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  while (true) {
    const userInput = await new Promise((resolve) => {
      rl.question("Enter your message: ", resolve);
    });

    // console.log("User input: ", userInput);

    if (!userInput || userInput.toLowerCase() === "bye") {
      break;
    }

    const results = await vectorStore.similaritySearch(userInput, 5);
    // console.log("Results: ", results);

    const context = results.map((doc) => doc.pageContent).join("\n\n");

    const prompt = `Based on the following context, answer the user's question:

Context:
${context}

Question: ${userInput}

Answer:`;

    const completion = await groq.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "openai/gpt-oss-20b",
      tool_choice: "auto",
    });

    console.log("\nResponse:", completion.choices[0]?.message?.content || "");
    console.log("\n" + "=".repeat(50) + "\n");
  }

  rl.close();
}

chat();
