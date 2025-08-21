import { Pinecone } from "@pinecone-database/pinecone";

const pinecone = new Pinecone();

async function createIndex() {
  try {
    await pinecone.createIndex({
      name: "company-chatbot-index-1024",
      dimension: 1024,
      metric: "cosine",
      spec: {
        serverless: {
          cloud: "aws",
          region: "us-east-1"
        }
      }
    });
    console.log("Index created successfully");
  } catch (error) {
    console.error("Error creating index:", error);
  }
}

createIndex();