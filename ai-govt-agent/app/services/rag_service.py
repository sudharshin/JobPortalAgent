import os
from langchain_community.document_loaders import PyPDFLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_community.vectorstores import FAISS

class RAGService:
    def __init__(self):
        # ✅ define path FIRST
        path = "data/sample.pdf"

        # ✅ check file exists
        if not os.path.exists(path):
            print("PDF not found")
            self.db = None
            return

        try:
            loader = PyPDFLoader(path)
            docs = loader.load()

            print("DOCS:", len(docs))   # debug

            splitter = RecursiveCharacterTextSplitter(
                chunk_size=500,
                chunk_overlap=50
            )

            chunks = splitter.split_documents(docs)

            print("CHUNKS:", len(chunks))   # debug

            if not chunks:
                print("No content in PDF")
                self.db = None
                return

            embeddings = HuggingFaceEmbeddings()

            self.db = FAISS.from_documents(chunks, embeddings)

        except Exception as e:
            print("ERROR:", e)
            self.db = None

    def query(self, question):
        if not self.db:
            return "No study material available"

        docs = self.db.similarity_search(question)
        return " ".join([d.page_content for d in docs[:2]])