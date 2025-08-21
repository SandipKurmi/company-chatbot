# company-chatbot

To install dependencies:

```bash
bun install
```

To run:

```bash
bun run index.ts
```

This project was created using `bun init` in bun v1.2.20. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.

# company-chatbot

A customizable AI-powered internal chatbot for companies, built using Retrieval Augmented Generation (RAG) and vector embeddings. It is designed to answer employee queries and provide instant access to company knowledge and policies.

**Example Query:**  
_How many paid leaves are allowed in our company policy?_

**Retrieval Process:**  
Company Policy Docs → Chunking → Vector Generation → Vector Database → Query Search → Pass to LLM → Generate Response

<!--
## Implementation Plan

### Stage 1: Indexing
- Load the document (PDF, text) => complete the prepare.js file
- Chunk the document => complete the prepare.js file
- Generate vectors
- Store the vectors in the vector database
- Search the vector database for the query
- Pass the query to the LLM to generate the response

### Stage 2: Retrieval
- Setup LLM
- Add retrieval step
- Add RAG pipeline
- Pass input and relevant information to LLM
- Congratulations
-->
