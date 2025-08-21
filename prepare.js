import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { CohereEmbeddings } from "@langchain/cohere";
import { PineconeStore } from "@langchain/pinecone";
import { Pinecone as PineconeClient } from "@pinecone-database/pinecone";

const embeddings = new CohereEmbeddings({
  model: "embed-english-v3.0",
});
const pinecone = new PineconeClient();
const pineconeIndex = pinecone.Index("company-chatbot-index-1024");

export const vectorStore = new PineconeStore(embeddings, {
  pineconeIndex,
  maxConcurrency: 5,
});

export async function indextTheDocs(filePath) {
  const loader = new PDFLoader(filePath, {
    splitPages: false,
  });
  const doc = await loader.load();

  const textSplitter = new RecursiveCharacterTextSplitter({
    chunkSize: 500,
    chunkOverlap: 100,
    separators: ["\n\n", "\n", ". ", "! ", "? ", " ", ""],
    keepSeparator: true,
  });

  const texts = await textSplitter.splitText(doc[0].pageContent);

  const docs = texts.map((text) => ({
    pageContent: text,
    metadata: doc[0].metadata,
  }));

  await vectorStore.addDocuments(docs);

  console.log("Documents indexed successfully");
}