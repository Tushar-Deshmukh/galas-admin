import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Chip,
  CircularProgress,
  Divider,
  Paper,
  Button,
} from "@mui/material";
import blogService from "../../services/blog_service";
import type { ListBlog } from "../../types/blog";
import { formatDate } from "../../utils/helper";

const BlogDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [blog, setBlog] = useState<ListBlog | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchBlog = async () => {
    if (!slug) return;

    try {
      const res = await blogService.getBlog(slug);
      if (res.status === "failure" || !res.data) {
        setBlog(null);
        return;
      }

      setBlog(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlog();
  }, [slug]);

  if (loading) {
    return (
      <Box className="flex justify-center items-center h-96">
        <CircularProgress />
      </Box>
    );
  }

  if (!blog) return <Typography>No Blog Found</Typography>;

  return (
    <Box className="max-w-5xl mx-auto px-4">
      <Paper elevation={1} className="p-8 rounded-2xl">
        <Box className="flex justify-between items-start flex-wrap">
          <Box>
            <Typography variant="h3" fontWeight={700} gutterBottom>
              {blog.title}
            </Typography>

            <Box className="flex flex-wrap gap-4 items-center">
              <Chip
                className="uppercase"
                label={blog.status}
                color={blog.status === "published" ? "success" : "warning"}
                size="small"
              />

              <Typography variant="body2" color="textSecondary">
                {formatDate(blog.publishedAt || blog.createdAt)}
              </Typography>

              <Typography variant="body2" fontWeight={600}>
                Author: {blog.author}
              </Typography>
            </Box>
          </Box>

          <Box className="flex justify-between items-center gap-2">
            <Button
              variant="contained"
              color="error"
              size="small"
              onClick={() => navigate(-1)}
            >
              Back
            </Button>

            <Button
              variant="contained"
              color="secondary"
              size="small"
              onClick={() => navigate(`/blog/add?type=edit&slug=${blog.slug}`)}
            >
              Edit Blog
            </Button>
          </Box>
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Blog Image */}
        <Box className="mb-6">
          <img
            src={blog.imageUrl}
            alt={blog.title}
            className="rounded-xl w-full h-[430px] object-cover"
          />
        </Box>

        {/* Blog Content */}
        <Box
          dangerouslySetInnerHTML={{ __html: blog.description }}
          className="prose prose-lg max-w-none text-gray-700"
        />

        {/* Blog Tags */}
        <Box className="mt-2 flex flex-wrap gap-2">
          {blog.tags.map((tag) => (
            <Chip key={tag} label={tag} variant="outlined" color="primary" />
          ))}
        </Box>
      </Paper>
    </Box>
  );
};

export default BlogDetails;
