import React, { useState, useEffect } from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  CircularProgress,
  Container,
  Paper,
} from '@mui/material';
import {
  People as PeopleIcon,
  Fastfood as ProductIcon,
  ShoppingCart as OrderIcon,
  AttachMoney as RevenueIcon,
  TrendingUp as TrendingIcon,
} from '@mui/icons-material';
import { dashboardAPI } from '../services/api';

const StatCard = ({ title, value, icon, color, subtitle }) => (
  <Card 
    elevation={3} 
    sx={{ 
      height: '100%',
      background: `linear-gradient(135deg, ${color}20, ${color}10)`,
      border: `1px solid ${color}30`,
      transition: 'all 0.3s ease',
      '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: `0 8px 25px ${color}40`,
      }
    }}
  >
    <CardContent>
      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <Box sx={{ flex: 1 }}>
          <Typography color="textSecondary" gutterBottom variant="h6" sx={{ fontWeight: 600 }}>
            {title}
          </Typography>
          <Typography variant="h4" component="div" sx={{ fontWeight: 'bold', mb: 1 }}>
            {value}
          </Typography>
          {subtitle && (
            <Typography variant="body2" color="textSecondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <TrendingIcon sx={{ fontSize: 16, color: 'success.main' }} />
              {subtitle}
            </Typography>
          )}
        </Box>
        <Box 
          sx={{ 
            color: color, 
            fontSize: 48,
            p: 1,
            borderRadius: 2,
            background: `${color}15`,
          }}
        >
          {icon}
        </Box>
      </Box>
    </CardContent>
  </Card>
);

const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardSummary();
  }, []);

  const fetchDashboardSummary = async () => {
    try {
      const response = await dashboardAPI.getSummary();
      setSummary(response.data);
    } catch (error) {
      console.error('Error fetching dashboard summary:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <Container maxWidth="xl">
      <Box sx={{ mb: 4 }}>
        <Typography 
          variant="h3" 
          gutterBottom 
          sx={{ 
            fontWeight: 'bold',
            background: 'linear-gradient(45deg, #1976d2, #00bcd4)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
          }}
        >
          Dashboard Overview
        </Typography>
        <Typography variant="h6" color="textSecondary">
          Welcome to your Food Delivery Admin Panel
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Users"
            value={summary?.totalUsers || 0}
            icon={<PeopleIcon />}
            color="#1976d2"
            subtitle="All registered users"
          />
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Products"
            value={summary?.totalProducts || 0}
            icon={<ProductIcon />}
            color="#2e7d32"
            subtitle="Active products"
          />
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Orders"
            value={summary?.totalOrders || 0}
            icon={<OrderIcon />}
            color="#ed6c02"
            subtitle="All time orders"
          />
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Revenue"
            value={`₹${summary?.totalRevenue || 0}`}
            icon={<RevenueIcon />}
            color="#9c27b0"
            subtitle="Total earnings"
          />
        </Grid>
      </Grid>

      {/* Quick Stats Section */}
      <Paper 
        elevation={2} 
        sx={{ 
          mt: 4, 
          p: 3, 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          borderRadius: 3
        }}
      >
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
          Quick Insights
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <Box textAlign="center">
              <Typography variant="h3" sx={{ fontWeight: 'bold' }}>
                {summary?.totalUsers || 0}
              </Typography>
              <Typography variant="h6">Registered Users</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box textAlign="center">
              <Typography variant="h3" sx={{ fontWeight: 'bold' }}>
                {summary?.totalProducts || 0}
              </Typography>
              <Typography variant="h6">Available Products</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box textAlign="center">
              <Typography variant="h3" sx={{ fontWeight: 'bold' }}>
                {summary?.totalOrders || 0}
              </Typography>
              <Typography variant="h6">Total Orders</Typography>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default Dashboard;