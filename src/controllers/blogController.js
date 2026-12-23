const { ObjectId } = require("mongodb");
const { collections } = require("../config/db");

// Newest first, filtered by the query string
const getBlogs = async (req, res) => {
  const blogs = await collections.blogs.find(req.query).toArray();
  res.send(blogs.reverse());
};

const getBlogById = async (req, res) => {
  const result = await collections.blogs.findOne({
    _id: new ObjectId(req.params.id),
  });
  res.send(result);
};

const getBlogsByEmail = async (req, res) => {
  const result = await collections.blogs
    .find({ email: req.params.email })
    .toArray();
  res.send(result);
};

const createBlog = async (req, res) => {
  const result = await collections.blogs.insertOne(req.body);
  res.send(result);
};

const updateBlog = async (req, res) => {
  const result = await collections.blogs.updateOne(
    { _id: new ObjectId(req.params.id) },
    { $set: req.body },
  );
  res.send(result);
};

const deleteBlog = async (req, res) => {
  const result = await collections.blogs.deleteOne({
    _id: new ObjectId(req.params.id),
  });
  res.send(result);
};

// operator is "$push" to like or "$pull" to unlike
const changeLike = (operator) => async (req, res) => {
  const user = await collections.users.findOne({
    _id: new ObjectId(req.params.userId),
  });
  const result = await collections.blogs.updateOne(
    { _id: new ObjectId(req.body.id) },
    { [operator]: { likes: user?._id } },
  );
  res.send(result);
};

module.exports = {
  getBlogs,
  getBlogById,
  getBlogsByEmail,
  createBlog,
  updateBlog,
  deleteBlog,
  likeBlog: changeLike("$push"),
  unlikeBlog: changeLike("$pull"),
};
