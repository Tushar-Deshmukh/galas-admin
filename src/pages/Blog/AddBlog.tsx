import { useEffect, useRef, useState } from "react";
import {
  Box,
  Button,
  Card,
  Chip,
  CircularProgress,
  FormControlLabel,
  IconButton,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import SendIcon from "@mui/icons-material/Send";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import * as Yup from "yup";
import blogService from "../../services/blog_service";
import { useSnack } from "../../context/SnackbarContext";
import { useNavigate, useSearchParams } from "react-router-dom";
import type { ListBlog } from "../../types/blog";
import DeleteIcon from "@mui/icons-material/Delete";
import type { InferType } from "yup";

const schema = Yup.object({
  title: Yup.string().required("Title is required"),
  author: Yup.string().required("Author name is required"),
  description: Yup.string().required("Description is required"),
  image: Yup.mixed<File>().required("Feature image required"),
  published: Yup.boolean().required(),
  tags: Yup.array()
    .of(Yup.string().required())
    .required()
    .min(1, "At least one tag is required"),
});

export type FormValues = InferType<typeof schema>;

const AddBlog: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [searchParams] = useSearchParams();
  const type = searchParams.get("type");
  const slug = searchParams.get("slug");
  const snack = useSnack();
  const navigate = useNavigate();
  const [tag, setTag] = useState<string | "">("");
  const [blog, setBlog] = useState<ListBlog | null>(null);
  const [loading, setLoading] = useState(true);
  const [preview, setPreview] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      title: "",
      author: "",
      description: "",
      image: undefined as unknown as File,
      published: false,
      tags: [],
    },
  });

  const tags = watch("tags");

  const onSubmit = async (values: FormValues) => {
    try {
      const formData = new FormData();
      formData.append("title", values.title);
      formData.append("description", values.description);
      formData.append("author", values.author);
      formData.append("tags", JSON.stringify(values.tags));
      formData.append("published", String(values.published));

      if (values.image) {
        formData.append("image", values.image);
      }

      if (type === "edit" && slug) {
        await updateBlogHandler(formData, slug);
      } else {
        await addBlogHandler(formData);
      }
    } catch (error: any) {
      console.log("error", error);
      snack.error(error?.response?.data?.message);
    }
  };

  const addBlogHandler = async (data: FormData) => {
    try {
      const res = await blogService.addBlog(data);

      if (res.status === "failure") {
        snack.error(res.message || "Cannot create blog");
      }

      snack.success(res.message || "Blog created successfully");
      navigate(-1);
    } catch (error: any) {
      console.log("error", error);
      snack.error(error?.response?.data?.message);
    }
  };

  const updateBlogHandler = async (data: FormData, slug: string) => {
    try {
      const res = await blogService.updateBlog(data, { slug: slug });

      if (res.status === "failure") {
        snack.error(res.message || "Cannot create blog");
      }

      snack.success(res.message || "Blog created successfully");
      navigate(-1);
    } catch (error: any) {
      console.log("error", error);
      snack.error(error?.response?.data?.message);
    }
  };

  const addTagHandler = () => {
    if (!tag.trim()) return;
    setValue("tags", [...tags, tag]);
    setTag("");
  };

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
    if (blog) {
      reset({
        title: blog.title,
        description: blog.description,
        author: blog.author,
        tags: blog.tags,
        published: blog.published,
        image: new File([], blog.imageUrl) as any,
      });

      setPreview(blog.imageUrl);
    }
  }, [blog]);

  useEffect(() => {
    if (type === "edit" && slug) {
      fetchBlog();
    }
  }, [type, slug]);

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  return (
    <Box>
      <Typography variant="h4" fontWeight={700}>
        {type === "edit" ? "Update Blog" : "Create Blog"}
      </Typography>

      <Typography color="textSecondary" variant="overline">
        {type === "edit" ? "Update the blog post" : "Create a new blog post."}
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Card className="p-4 flex flex-col gap-2">
          {type === "edit" && loading ? (
            <Box className="h-48 flex justify-center items-center">
              <CircularProgress color="primary" />
            </Box>
          ) : (
            <>
              <Box className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Box>
                  <label>Title</label>
                  <TextField
                    size="small"
                    placeholder="Blog title"
                    {...register("title")}
                    error={!!errors.title}
                    helperText={errors.title?.message}
                  />
                </Box>

                <Box>
                  <label>Author</label>
                  <TextField
                    size="small"
                    placeholder="Blog Author"
                    {...register("author")}
                    error={!!errors.author}
                    helperText={errors.author?.message}
                  />
                </Box>
              </Box>

              <Box>
                <label>Categories & Tags</label>
                <Stack
                  direction="row"
                  spacing={1}
                  rowGap={1}
                  flexWrap="wrap"
                  mb={1}
                >
                  {tags.map((t, i) => (
                    <Chip
                      key={i}
                      label={t}
                      color="secondary"
                      onDelete={() =>
                        setValue(
                          "tags",
                          tags.filter((_, idx) => idx !== i)
                        )
                      }
                    />
                  ))}
                </Stack>

                <Box className="w-full md:w-1/2">
                  <TextField
                    size="small"
                    placeholder="Add tag"
                    className="w-1/2"
                    value={tag}
                    onChange={(e) => setTag(e.target.value)}
                    InputProps={{
                      endAdornment: (
                        <Button
                          size="small"
                          variant="contained"
                          color="secondary"
                          onClick={addTagHandler}
                        >
                          <SendIcon />
                        </Button>
                      ),
                    }}
                  />
                </Box>
              </Box>

              <Box className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Box>
                  <label>Feature Image</label>
                  <Box className="h-48 flex justify-center items-center border border-dashed rounded-xl border-gray-500">
                    <Button
                      component="label"
                      variant="outlined"
                      startIcon={<UploadFileIcon />}
                    >
                      Upload Image
                      <input
                        type="file"
                        hidden
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setValue("image", file);
                            setPreview(URL.createObjectURL(file));
                          }
                        }}
                      />
                    </Button>
                  </Box>

                  {errors.image && (
                    <Typography color="error" variant="caption">
                      {errors.image.message}
                    </Typography>
                  )}
                </Box>

                <Box>
                  <label>Selected Image</label>

                  {preview ? (
                    <Box className="relative w-full h-48 border rounded-xl overflow-hidden">
                      <img
                        src={preview}
                        alt="Selected preview"
                        className="w-full h-full object-cover"
                      />

                      <Box className="absolute top-2 right-2">
                        <IconButton
                          size="small"
                          onClick={() => {
                            setValue("image", null as any);
                            setPreview(null);

                            if (fileInputRef.current) {
                              fileInputRef.current.value = "";
                            }
                          }}
                        >
                          <DeleteIcon color="error" />
                        </IconButton>
                      </Box>
                    </Box>
                  ) : (
                    <Typography variant="body2" color="text.secondary">
                      No image selected
                    </Typography>
                  )}
                </Box>
              </Box>

              <Box>
                <label>Description</label>
                <Controller
                  name="description"
                  control={control}
                  render={({ field }) => (
                    <CKEditor
                      editor={ClassicEditor as any}
                      data={field.value}
                      onChange={(_, editor) => field.onChange(editor.getData())}
                    />
                  )}
                />
                {errors.description && (
                  <Typography color="error" variant="caption">
                    {errors.description.message}
                  </Typography>
                )}
              </Box>

              <Box>
                <FormControlLabel
                  control={
                    <Controller
                      name="published"
                      control={control}
                      defaultValue={false}
                      render={({ field }) => (
                        <Switch
                          {...field}
                          checked={field.value}
                          onChange={(e) => field.onChange(e.target.checked)}
                          color="primary"
                        />
                      )}
                    />
                  }
                  label="Publish"
                />
              </Box>
            </>
          )}
        </Card>

        <Box className="flex gap-2 mt-4">
          <Button
            variant="contained"
            color="error"
            onClick={() => navigate("/blog")}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            color="primary"
            type="submit"
            loading={isSubmitting}
            loadingIndicator={<CircularProgress color="primary" size={20} />}
          >
            {type === "edit" ? "Update Blog" : "Add Blog"}
          </Button>
        </Box>
      </form>
    </Box>
  );
};

export default AddBlog;
