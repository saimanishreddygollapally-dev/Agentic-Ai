from pydantic import BaseModel
from langchain_groq import ChatGroq
from dotenv import load_dotenv
_ = load_dotenv()
class Person(BaseModel):
    name: str
    age: int

llm = ChatGroq(
    model="llama-3.3-70b-versatile"
)

resp = llm.with_structured_output(Person).invoke(
    "John is 25 years old"
)

print(resp)