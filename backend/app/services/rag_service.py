from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_core.prompts import ChatPromptTemplate

from ..core.llm import get_llm
from ..core.vectorstore import get_vectorstore


class RAGService:
    def __init__(self):
        self.llm = get_llm()
        self.vectorstore = get_vectorstore()
        self.prompt = ChatPromptTemplate.from_template(
            """
        You are a helpful assistant.
        Use ONLY the provided context to answer.

        Context:
        {context}

        Question:
        {question}
        """
        )

    def ingest_pdf(self, file_path):
        try:
            loader = PyPDFLoader(file_path)
            docs = loader.load()
            text_splitter = RecursiveCharacterTextSplitter(
                chunk_size=1000, chunk_overlap=200
            )
            chunks = text_splitter.split_documents(docs)
            self.vectorstore.add_documents(chunks)
        except Exception as e:
            print(f"Error ingesting PDF: {e}")

    def remove_files(self):
        try:
            self.vectorstore.delete(delete_all=True)
        except Exception as e:
            print(f"Error deleting files from vector store: {e}")

    def run(self, query):
        try:
            # Similarity search
            docs = self.vectorstore.similarity_search(query, k=1)
            context = "\n\n".join([doc.page_content for doc in docs])

            chain = self.prompt | self.llm
            response = chain.invoke({"context": context, "question": query})
            return response.content
        except Exception as e:
            print(f"Error during RAG run: {e}")
            return "Sorry, something went wrong while processing your request."
