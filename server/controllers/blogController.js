import fs from "fs";

import Blog from "../models/blog.js";
import imageKit from "../configs/imageKit.js";
import Comment from "../models/coment.js";
import main from "../configs/gemini.js";
export const addBlog = async (req, res) => {
    try {
        const { title, subTitle, description, category, isPublished} = JSON.parse(req.body.blog);
        const imageFile = req.file;
        //check all fields
        if (!title || !description || !category || !imageFile) {
            return res.json({ success: false, message: "All fields are required" });
        }
        const fileBuffer = fs.readFileSync(imageFile.path);
        const response = await imageKit.upload({
            file: fileBuffer,
            fileName: imageFile.originalname,
            folder: "/blogs",
        });
        //optimization through imageKit URL transformation 
        const optimizedImageUrl = imageKit.url({
            path: response.filePath,
            transformation: [
                
                    {quality: "auto"}, // Auto quality
                    {format: "webp"}, // Convert to WebP format
                    {width: "1280"} // Resize width

                ],
        });
        const image=optimizedImageUrl;
        await Blog.create({
            title,
            subTitle,
            description,
            category,
            isPublished,
            image
        });
        res.json({ success: true, message: "Blog added successfully" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

export const getAllBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find({ isPublished: true });
        res.json({ success: true, blogs });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};
export const getBlogById = async (req, res) => {
    try {
        const { blogId } = req.params;
        const blog = await Blog.findById(blogId);
        if (!blog) {
            return res.json({ success: false, message: "Blog not found" });
        }
        res.json({ success: true, blog });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export const deleteBlogById = async (req, res) => {
    try {
        const { id } = req.body;
       const blog = await Blog.findByIdAndDelete(id);
       // Delete associated comments
       await Comment.deleteMany({ blog: blog._id });
       res.json({ success: true, message: "Blog deleted successfully" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }

};

export const togglePublish = async (req, res) => {
    try {
        const { id } = req.body; 
        const blog = await Blog.findById(id);
        if (!blog) {
            return res.json({ success: false, message: "Blog not found" });
        }
        blog.isPublished = !blog.isPublished;
        await blog.save();
        res.json({ success: true, message: "Blog updated successfully", blog });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }

};
export const addComment = async (req, res) => {
    try {
        const { blog, name, content } = req.body;
        await Comment.create({
            blog,
            name,
            content,
        });
        res.json({ success: true, message: "Comment added for review" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};


export const getCommentsByBlogId = async (req, res) => {
    try {
        const { blogId } = req.body;
        const comments = await Comment.find({ blog: blogId, isApproved: true }).sort({ createdAt: -1 });
        res.json({ success: true, comments });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

export const generateContent = async (req, res) => {
    try {
        const { prompt } = req.body;
       const content = await main(prompt +' Generate a blog content for this topic in simple text format')

            res.json({ success: true, content })
      } catch (error) {
        res.json({ success: false, message: error.message });
    }
};