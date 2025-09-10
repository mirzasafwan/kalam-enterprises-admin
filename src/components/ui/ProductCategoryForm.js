// src/components/ui/ProductCategoryForm.js
"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Autocomplete,
  Typography,
  FormControlLabel,
  Checkbox,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  IconButton,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

export default function ProductCategoryForm({
  categories,
  setCategories,
  setProducts,
  editProduct,
  isFormOpen,
  onClose,
}) {
  const defaultProduct = {
    name: "",
    slug: "",
    description: "",
    price: "",
    oldPrice: "",
    image: "",
    isNew: false,
    isPopular: false,
    sku: "",
    tags: [],
    additionalInfo: {},
  };

  const [categoryInput, setCategoryInput] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [newCategory, setNewCategory] = useState("");
  const [tags, setTags] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);
  const [tagInput, setTagInput] = useState("");
  const [product, setProduct] = useState(editProduct || defaultProduct);
  const [error, setError] = useState(null);
  const [additionalInfoKey, setAdditionalInfoKey] = useState("");
  const [additionalInfoValue, setAdditionalInfoValue] = useState("");
  const [editAdditionalInfoIndex, setEditAdditionalInfoIndex] = useState(null);

  // Fetch tags
  const fetchTags = async () => {
    try {
      const response = await fetch("/api/tags", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.error || `HTTP ${response.status}: Failed to fetch tags`
        );
      }
      const data = await response.json();
      setTags(data);
    } catch (error) {
      setError(error.message);
    }
  };

  useEffect(() => {
    fetchTags();
  }, []);

  // Sync product state and category when editProduct changes
  useEffect(() => {
    if (editProduct) {
      const editTags = Array.isArray(editProduct.tags) ? editProduct.tags : [];
      setProduct({
        name: editProduct.name || "",
        slug: editProduct.slug || "",
        description: editProduct.description || "",
        price: editProduct.price || "",
        oldPrice: editProduct.oldPrice || "",
        image: editProduct.image || "",
        isNew: !!editProduct.isNew,
        isPopular: !!editProduct.isPopular,
        sku: editProduct.sku || "",
        tags: editTags,
        additionalInfo: editProduct.additionalInfo || {},
      });
      setSelectedTags(editTags);
      const category = categories.find(
        (cat) => cat.id === editProduct.categoryId
      );
      setSelectedCategory(category || null);
      setCategoryInput(category ? category.name : "");
    } else {
      setProduct(defaultProduct);
      setSelectedTags([]);
      setTagInput("");
      setSelectedCategory(null);
      setCategoryInput("");
      setNewCategory("");
      setAdditionalInfoKey("");
      setAdditionalInfoValue("");
      setEditAdditionalInfoIndex(null);
    }
  }, [editProduct, categories]);

  const handleClose = () => {
    setCategoryInput("");
    setSelectedCategory(null);
    setNewCategory("");
    setSelectedTags([]);
    setTagInput("");
    setProduct(defaultProduct);
    setError(null);
    setAdditionalInfoKey("");
    setAdditionalInfoValue("");
    setEditAdditionalInfoIndex(null);
    onClose();
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch("/api/categories", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.error ||
            `HTTP ${response.status}: Failed to fetch categories`
        );
      }
      const data = await response.json();
      if (typeof setCategories === "function") {
        setCategories(data);
      } else {
        console.error("setCategories is not a function:", setCategories);
      }
    } catch (error) {
      setError(error.message);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await fetch("/api/products", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.error || `HTTP ${response.status}: Failed to fetch products`
        );
      }
      const data = await response.json();
      if (typeof setProducts === "function") {
        setProducts(data);
      } else {
        console.error("setProducts is not a function:", setProducts);
      }
    } catch (error) {
      setError(error.message);
    }
  };

  const handleCategorySubmit = async () => {
    if (!categoryInput) {
      setError("Category name cannot be empty");
      return;
    }
    try {
      const response = await fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: categoryInput }),
      });
      if (!response.ok) {
        const { error } = await response.json();
        throw new Error(error || "Failed to create category");
      }
      const newCat = await response.json();
      if (typeof setCategories === "function") {
        setCategories([...categories, newCat]);
      } else {
        console.error("setCategories is not a function:", setCategories);
      }
      setSelectedCategory(newCat);
      setCategoryInput("");
      setNewCategory("");
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleTagSubmit = async () => {
    if (!tagInput) {
      setError("Tag name cannot be empty");
      return;
    }
    try {
      const existingTag = tags.find(
        (tag) => tag.name.toLowerCase() === tagInput.toLowerCase()
      );
      if (existingTag) {
        if (!selectedTags.some((tag) => tag.id === existingTag.id)) {
          setSelectedTags([...selectedTags, existingTag]);
          setProduct({ ...product, tags: [...selectedTags, existingTag] });
        }
      } else {
        const response = await fetch("/api/tags", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: tagInput }),
        });
        if (!response.ok) {
          const { error } = await response.json();
          throw new Error(error || "Failed to create tag");
        }
        const newTag = await response.json();
        setTags([...tags, newTag]);
        setSelectedTags([...selectedTags, newTag]);
        setProduct({ ...product, tags: [...selectedTags, newTag] });
      }
      setTagInput("");
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleAddAdditionalInfo = () => {
    if (!additionalInfoKey || !additionalInfoValue) {
      setError("Key and value are required for additional info");
      return;
    }
    const newAdditionalInfo = {
      ...product.additionalInfo,
      [additionalInfoKey]: additionalInfoValue,
    };
    setProduct({ ...product, additionalInfo: newAdditionalInfo });
    setAdditionalInfoKey("");
    setAdditionalInfoValue("");
    setEditAdditionalInfoIndex(null);
  };

  const handleEditAdditionalInfo = (key) => {
    setAdditionalInfoKey(key);
    setAdditionalInfoValue(product.additionalInfo[key]);
    setEditAdditionalInfoIndex(key);
  };

  const handleDeleteAdditionalInfo = (key) => {
    const newAdditionalInfo = { ...product.additionalInfo };
    delete newAdditionalInfo[key];
    setProduct({ ...product, additionalInfo: newAdditionalInfo });
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!product.name || !product.slug) {
        setError("Product name and slug are required");
        return;
      }

      let categoryId = selectedCategory?.id;
      if (!categoryId && categoryInput) {
        const existingCategory = categories.find(
          (cat) => cat.name.toLowerCase() === categoryInput.toLowerCase()
        );
        if (existingCategory) {
          categoryId = existingCategory.id;
          setSelectedCategory(existingCategory);
        } else if (isCategoryNotFound) {
          const response = await fetch("/api/categories", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: categoryInput }),
          });
          if (!response.ok) {
            const { error } = await response.json();
            throw new Error(error || "Failed to create category");
          }
          const newCat = await response.json();
          if (typeof setCategories === "function") {
            setCategories([...categories, newCat]);
          } else {
            console.error("setCategories is not a function:", setCategories);
          }
          categoryId = newCat.id;
          setSelectedCategory(newCat);
        } else {
          setError("Please select an existing category or create a new one");
          return;
        }
      }
      if (!categoryId) {
        setError("Please select or create a category");
        return;
      }

      const tagIds = selectedTags.map((tag) => tag.id);

      const productData = {
        name: product.name,
        slug: product.slug,
        description: product.description || null,
        price: product.price ? parseFloat(product.price) : null,
        oldPrice: product.oldPrice ? parseFloat(product.oldPrice) : null,
        image: product.image || null,
        isNew: product.isNew || false,
        isPopular: product.isPopular || false,
        sku: product.sku || null,
        tags: tagIds,
        additionalInfo: product.additionalInfo,
        categoryId,
      };

      console.log("Submitting productData:", productData);

      const url = editProduct
        ? `/api/products/${editProduct.id}`
        : "/api/products";
      const method = editProduct ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData),
      });

      if (!response.ok) {
        const { error } = await response.json();
        throw new Error(
          error || `Failed to ${editProduct ? "update" : "create"} product`
        );
      }

      await fetchProducts();
      handleClose();
    } catch (err) {
      setError(err.message);
    }
  };

  const isCategoryNotFound =
    categoryInput &&
    !categories.some(
      (cat) => cat.name.toLowerCase() === categoryInput.toLowerCase()
    );
  const isTagNotFound =
    tagInput &&
    !tags.some((tag) => tag.name.toLowerCase() === tagInput.toLowerCase());

  return (
    <Box>
      <Dialog open={isFormOpen} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle>
          {editProduct ? "Edit Product" : "Add Product & Category"}
        </DialogTitle>
        <DialogContent>
          {error && (
            <Typography color="error" sx={{ mb: 2 }}>
              {error}
            </Typography>
          )}
          <Autocomplete
            freeSolo
            options={categories}
            getOptionLabel={(option) => option.name || ""}
            value={selectedCategory}
            inputValue={categoryInput}
            onInputChange={(e, value) => {
              setCategoryInput(value || "");
              setNewCategory(value || "");
            }}
            onChange={(e, value) => setSelectedCategory(value)}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Category (Search or Add New)"
                margin="normal"
                fullWidth
                required
              />
            )}
            sx={{ mb: 2 }}
          />
          {isCategoryNotFound && (
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="textSecondary">
                New category: {categoryInput}
              </Typography>
              <Button
                variant="outlined"
                size="small"
                onClick={handleCategorySubmit}
              >
                Add New Category
              </Button>
            </Box>
          )}
          <Autocomplete
            multiple
            freeSolo
            options={tags}
            getOptionLabel={(option) => option.name || ""}
            value={selectedTags}
            inputValue={tagInput}
            onInputChange={(e, value) => setTagInput(value || "")}
            onChange={(e, value) => {
              setSelectedTags(value);
              setProduct({ ...product, tags: value });
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Tags (Search or Add New)"
                margin="normal"
                fullWidth
              />
            )}
            sx={{ mb: 2 }}
          />
          {isTagNotFound && (
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="textSecondary">
                New tag: {tagInput}
              </Typography>
              <Button variant="outlined" size="small" onClick={handleTagSubmit}>
                Add New Tag
              </Button>
            </Box>
          )}
          <form onSubmit={handleProductSubmit}>
            <TextField
              label="Product Name"
              value={product.name}
              onChange={(e) => setProduct({ ...product, name: e.target.value })}
              fullWidth
              margin="normal"
              required
              error={!product.name && error}
              helperText={
                !product.name && error ? "Product name is required" : ""
              }
            />
            <TextField
              label="Slug"
              value={product.slug}
              onChange={(e) => setProduct({ ...product, slug: e.target.value })}
              fullWidth
              margin="normal"
              required
              error={!product.slug && error}
              helperText={!product.slug && error ? "Slug is required" : ""}
            />
            <TextField
              label="Description"
              value={product.description}
              onChange={(e) =>
                setProduct({ ...product, description: e.target.value })
              }
              fullWidth
              margin="normal"
              multiline
            />
            <TextField
              label="Price"
              type="number"
              value={product.price}
              onChange={(e) =>
                setProduct({ ...product, price: e.target.value })
              }
              fullWidth
              margin="normal"
            />
            <TextField
              label="Old Price"
              type="number"
              value={product.oldPrice}
              onChange={(e) =>
                setProduct({ ...product, oldPrice: e.target.value })
              }
              fullWidth
              margin="normal"
            />
            <TextField
              label="Image URL"
              value={product.image}
              onChange={(e) =>
                setProduct({ ...product, image: e.target.value })
              }
              fullWidth
              margin="normal"
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={product.isNew}
                  onChange={(e) =>
                    setProduct({ ...product, isNew: e.target.checked })
                  }
                />
              }
              label="Is New"
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={product.isPopular}
                  onChange={(e) =>
                    setProduct({ ...product, isPopular: e.target.checked })
                  }
                />
              }
              label="Is Popular"
            />
            <TextField
              label="SKU"
              value={product.sku}
              onChange={(e) => setProduct({ ...product, sku: e.target.value })}
              fullWidth
              margin="normal"
            />
            <Typography variant="h6" sx={{ mt: 2 }}>
              Additional Info
            </Typography>
            <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
              <TextField
                label="Key"
                value={additionalInfoKey}
                onChange={(e) => setAdditionalInfoKey(e.target.value)}
                fullWidth
              />
              <TextField
                label="Value"
                value={additionalInfoValue}
                onChange={(e) => setAdditionalInfoValue(e.target.value)}
                fullWidth
              />
              <Button
                variant="contained"
                onClick={handleAddAdditionalInfo}
                startIcon={editAdditionalInfoIndex ? <EditIcon /> : <AddIcon />}
                sx={{
                  m: 0,
                  "& .MuiButton-startIcon": {
                    marginLeft: 0,
                    marginRight: 0,
                  },
                }}
              ></Button>
            </Box>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Key</TableCell>
                  <TableCell>Value</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {Object.entries(product.additionalInfo || {}).map(
                  ([key, value]) => (
                    <TableRow key={key}>
                      <TableCell>{key}</TableCell>
                      <TableCell>{value}</TableCell>
                      <TableCell>
                        <IconButton
                          onClick={() => handleEditAdditionalInfo(key)}
                        >
                          <EditIcon />
                        </IconButton>
                        <IconButton
                          onClick={() => handleDeleteAdditionalInfo(key)}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  )
                )}
              </TableBody>
            </Table>
            <DialogActions>
              <Button onClick={handleClose}>Cancel</Button>
              <Button type="submit" variant="contained">
                {editProduct ? "Update Product" : "Add Product"}
              </Button>
            </DialogActions>
          </form>
        </DialogContent>
      </Dialog>
    </Box>
  );
}
