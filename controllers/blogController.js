const Blog = require("../model/Blog");

const blog_index = async (req, res) => {
  const result = await Blog.find().sort({ createdAt: -1 });
  res.render("blogs/index", { title: "All Blogs", blogs: result });
};

const blog_details = async (req, res) => {
  const id = req.params.id;
  Blog.findById(id)
    .then((result) => {
      // FIX: Check if 'result' (the blog) is null before rendering
      if (result) {
        res.render("blogs/details", { blog: result, title: "Blog Details" });
      } else {
        // If no blog is found, render a 404 page or send an error
        res.status(404).render("404", { title: "Blog Not Found" });
      }
    })
    .catch((err) => {
      // Handle database connection errors or invalid ID format errors
      console.log(err);
      res.status(500).render("404", { title: "Blog Not Found" });
    });
};

const blog_create_get = async (req, res) => {
  res.render("blogs/create", { title: "Create a new Blog" });
};

const blog_create_post = async (req, res) => {
  const blog = new Blog(req.body);
  const result = await blog.save();
  res.redirect("/blogs");
};

const blog_delete = async (req, res) => {
  const id = req.params.id;
  const result = await Blog.findByIdAndDelete(id);
  res.json({ redirect: "/blogs" });
};


module.exports = {
  blog_index,
  blog_details,
  blog_create_get,
  blog_create_post,
  blog_delete
};
