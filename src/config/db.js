const { MongoClient, ServerApiVersion } = require("mongodb");

const uri = `mongodb+srv://${process.env.RESUME_BUILDER}:${process.env.RESUME_BUILDER_PASS}@cluster0.iejymue.mongodb.net/?retryWrites=true&w=majority`;
const client = new MongoClient(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverApi: ServerApiVersion.v1,
});

const connectDB = async () => {
  await client.connect();
  console.log("db-connect");
};

const mainDb = client.db("Resume_Builder");
const coverLetterDb = client.db("coverLetterInfo");
const quizDb = client.db("quiz");

const collections = {
  users: mainDb.collection("users"),
  resumes: mainDb.collection("resume-collection"),
  services: mainDb.collection("Services"),
  bookings: mainDb.collection("booking"),
  reviews: mainDb.collection("review"),
  blogs: mainDb.collection("Blog"),
  messages: mainDb.collection("message"),
  chats: mainDb.collection("chat"),
  coverLetters: coverLetterDb.collection("CL_info"),
  quizQuestions: quizDb.collection("quizQuestion"),
  quizMarks: quizDb.collection("quizMarks"),
};

module.exports = { connectDB, collections };
