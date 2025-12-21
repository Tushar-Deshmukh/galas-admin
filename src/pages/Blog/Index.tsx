import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Pagination,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import blogService from "../../services/blog_service";
import type { ListBlog } from "../../types/blog";
import type TablePagination from "../../types/common";
import { formatDate } from "../../utils/helper";
import { IconButton, Tooltip } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useSnack } from "../../context/SnackbarContext";
import DeleteConfirmDialog from "../../components/DeleteConfirmationDialog";

const Blog: React.FC = () => {
  const navigate = useNavigate();
  const snack = useSnack();
  const [loading, setLoading] = useState<boolean>(true);
  const [blogs, setBlogs] = useState<ListBlog[]>([]);
  const [pagination, setPagination] = useState<TablePagination>({
    page: 1,
    perPage: 5,
    totalPages: 0,
    totalCount: 0,
  });

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);

  const handleOpenDeleteDialog = (blogId: string) => {
    setSelectedBlogId(blogId);
    setDeleteDialogOpen(true);
  };

  const handleCloseDeleteDialog = () => {
    setSelectedBlogId(null);
    setDeleteDialogOpen(false);
  };

  const handleConfirmDelete = async () => {
    if (!selectedBlogId) return;

    try {
      const res = await blogService.deleteBlog(selectedBlogId);

      if (res.status === "failure") {
        snack.error(res.message || "Failed to delete blog");
        return;
      }

      snack.success(res.message || "Blog deleted successfully");
      fetchBlogs();
    } catch (error: any) {
      snack.error(error?.response?.data?.message || "Something went wrong");
    } finally {
      handleCloseDeleteDialog();
    }
  };

  const fetchBlogs = async () => {
    try {
      const res = await blogService.listBlogs({
        page: pagination.page,
        perPage: pagination.perPage,
      });

      if (res.status === "failure" || !res.data) {
        setBlogs([]);
        return;
      }

      setBlogs(res.data.records);
      setPagination((prev) => ({
        ...prev,
        ...res.data?.pagination,
      }));
    } catch (error) {
      console.log("error", error);
      setBlogs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, [pagination.page, pagination.perPage]);

  const handlePageChange = (
    _event: React.ChangeEvent<unknown>,
    value: number
  ) => {
    setPagination((prev) => ({
      ...prev,
      page: value,
    }));
  };

  const truncateText = (text: string, length: number = 30) => {
    if (text.length <= length) return text;
    return text.slice(0, length) + "...";
  };

  return (
    <>
      <Box className="flex justify-between items-center flex-wrap mb-4">
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Blog Post
          </Typography>

          <Typography color="textSecondary" variant="overline">
            Manage, edit and create new blog posts.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate("/blog/add")}
        >
          Add Blog
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell>Sr No.</TableCell>
              <TableCell>Title</TableCell>
              <TableCell>Author</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Created At</TableCell>
              <TableCell>Published At</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : blogs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  <Typography>No blogs found.</Typography>
                </TableCell>
              </TableRow>
            ) : (
              <>
                {blogs &&
                  blogs.map((blog, index) => (
                    <TableRow hover key={blog._id}>
                      <TableCell>
                        {(pagination.page - 1) * pagination.perPage + index + 1}
                      </TableCell>
                      <TableCell>{truncateText(blog.title, 20)}</TableCell>
                      <TableCell>{blog.author}</TableCell>
                      <TableCell>
                        <Chip
                          className="uppercase"
                          label={blog.status}
                          color={
                            blog.status === "published"
                              ? "primary"
                              : "secondary"
                          }
                          variant="outlined"
                          size="small"
                        />
                      </TableCell>
                      <TableCell>{formatDate(blog.createdAt)}</TableCell>
                      <TableCell>{formatDate(blog.publishedAt)}</TableCell>
                      <TableCell>
                        <Box className="flex gap-1">
                          <Tooltip title="View">
                            <IconButton
                              size="small"
                              color="primary"
                              onClick={() =>
                                navigate(`/blog/view/${blog.slug}`)
                              }
                            >
                              <VisibilityIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>

                          <Tooltip title="Edit">
                            <IconButton
                              size="small"
                              color="secondary"
                              onClick={() =>
                                navigate(
                                  `/blog/add?type=edit&slug=${blog.slug}`
                                )
                              }
                            >
                              <EditIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>

                          <Tooltip title="Delete">
                            <IconButton
                              size="small"
                              color="error"
                              onClick={() => handleOpenDeleteDialog(blog._id)}
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
              </>
            )}
          </TableBody>
        </Table>

        {blogs.length > 0 && (
          <Box className="flex justify-center p-3">
            <Pagination
              count={pagination.totalPages}
              page={pagination.page}
              onChange={handlePageChange}
              color="primary"
              variant="text"
            />
          </Box>
        )}
      </TableContainer>

      <DeleteConfirmDialog
        open={deleteDialogOpen}
        onClose={handleCloseDeleteDialog}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
};

export default Blog;
