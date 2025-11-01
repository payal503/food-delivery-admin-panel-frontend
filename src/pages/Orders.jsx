import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  TextField,
  Grid,
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { orderAPI, userAPI, productAPI } from '../services/api';

const Orders = () => {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedUser, setSelectedUser] = useState('');
  const [orderItems, setOrderItems] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchUsers();
    fetchProducts();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await userAPI.getAll();
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await productAPI.getAll();
      setProducts(response.data.filter(product => product.status === 'active'));
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const addProductToOrder = () => {
    if (!selectedProduct || quantity < 1) return;

    const product = products.find(p => p._id === selectedProduct);
    if (!product) return;

    const existingItem = orderItems.find(item => item.productId === selectedProduct);

    if (existingItem) {
      // Update quantity if product already exists
      setOrderItems(orderItems.map(item =>
        item.productId === selectedProduct
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
    } else {
      // Add new product
      setOrderItems([
        ...orderItems,
        {
          productId: selectedProduct,
          productName: product.name,
          price: product.price,
          quantity: quantity
        }
      ]);
    }

    setSelectedProduct('');
    setQuantity(1);
  };

  const removeProductFromOrder = (productId) => {
    setOrderItems(orderItems.filter(item => item.productId !== productId));
  };

  const calculateTotal = () => {
    return orderItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const createOrder = async () => {
    if (!selectedUser || orderItems.length === 0) {
      alert('Please select a user and add products to the order');
      return;
    }

    const orderData = {
      userId: selectedUser,
      items: orderItems.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.price
      })),
      totalAmount: calculateTotal()
    };

    try {
      await orderAPI.create(orderData);
      alert('Order created successfully!');
      // Reset form
      setSelectedUser('');
      setOrderItems([]);
    } catch (error) {
      console.error('Error creating order:', error);
      alert('Error creating order');
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Create Order
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Order Details
              </Typography>

              <FormControl fullWidth margin="normal">
                <InputLabel>Select User</InputLabel>
                <Select
                  value={selectedUser}
                  label="Select User"
                  onChange={(e) => setSelectedUser(e.target.value)}
                >
                  {users.map((user) => (
                    <MenuItem key={user._id} value={user._id}>
                      {user.name} - {user.email}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <Box mt={3}>
                <Typography variant="h6" gutterBottom>
                  Add Products
                </Typography>

                <FormControl fullWidth margin="normal">
                  <InputLabel>Select Product</InputLabel>
                  <Select
                    value={selectedProduct}
                    label="Select Product"
                    onChange={(e) => setSelectedProduct(e.target.value)}
                  >
                    {products.map((product) => (
                      <MenuItem key={product._id} value={product._id}>
                        {product.name} - ₹{product.price}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <TextField
                  fullWidth
                  margin="normal"
                  label="Quantity"
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                  inputProps={{ min: 1 }}
                />

                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={addProductToOrder}
                  disabled={!selectedProduct}
                  fullWidth
                  sx={{ mt: 2 }}
                >
                  Add to Order
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Order Summary
              </Typography>

              {orderItems.length === 0 ? (
                <Typography color="textSecondary">
                  No products added to order
                </Typography>
              ) : (
                <TableContainer component={Paper} variant="outlined">
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Product</TableCell>
                        <TableCell>Price</TableCell>
                        <TableCell>Quantity</TableCell>
                        <TableCell>Total</TableCell>
                        <TableCell>Action</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {orderItems.map((item) => (
                        <TableRow key={item.productId}>
                          <TableCell>{item.productName}</TableCell>
                          <TableCell>₹{item.price}</TableCell>
                          <TableCell>{item.quantity}</TableCell>
                          <TableCell>₹{item.price * item.quantity}</TableCell>
                          <TableCell>
                            <IconButton
                              size="small"
                              color="error"
                              onClick={() => removeProductFromOrder(item.productId)}
                            >
                              <DeleteIcon />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}

              {orderItems.length > 0 && (
                <Box mt={2}>
                  <Typography variant="h6" align="right">
                    Total Amount: ₹{calculateTotal()}
                  </Typography>

                  <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    size="large"
                    onClick={createOrder}
                    sx={{ mt: 2 }}
                  >
                    Create Order
                  </Button>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Orders;