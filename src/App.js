import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Typography, 
  TextField, 
  Card, 
  CardContent, 
  Grid,
  Avatar,
  Chip,
  CircularProgress,
  Alert,
  AppBar,
  Toolbar,
  Box,
  ThemeProvider,
  createTheme,
  alpha
} from '@mui/material';
import { Search, Email, Phone, Language, Business } from '@mui/icons-material';
import './App.css';

// Custom theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#6366f1',
      light: '#818cf8',
      dark: '#4338ca',
    },
    secondary: {
      main: '#ec4899',
    },
    background: {
      default: '#f8fafc',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h3: {
      fontWeight: 700,
    },
    h6: {
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
});

function App() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch users from API
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        if (!response.ok) {
          throw new Error('Failed to fetch users');
        }
        
        const data = await response.json();
        setUsers(data);
        setFilteredUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Filter users based on search term
  useEffect(() => {
    const filtered = users.filter(user =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.company.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredUsers(filtered);
  }, [searchTerm, users]);

  // Function to get random color for avatar
  const getRandomColor = (name) => {
    const colors = [
      '#6366f1', '#ec4899', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'
    ];
    const index = name.length % colors.length;
    return colors[index];
  };

  if (loading) {
    return (
      <ThemeProvider theme={theme}>
        <Box 
          display="flex" 
          justifyContent="center" 
          alignItems="center" 
          minHeight="100vh"
          sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
        >
          <Box textAlign="center">
            <CircularProgress 
              size={60} 
              sx={{ color: 'white', mb: 2 }}
            />
            <Typography variant="h6" color="white" fontWeight="500">
              Loading Users...
            </Typography>
          </Box>
        </Box>
      </ThemeProvider>
    );
  }

  if (error) {
    return (
      <ThemeProvider theme={theme}>
        <Container maxWidth="md" sx={{ py: 8 }}>
          <Alert severity="error" sx={{ fontSize: '1.1rem', py: 2 }}>
            Error: {error}
          </Alert>
        </Container>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <div className="App">
        {/* Header */}
        <AppBar 
          position="static" 
          elevation={0}
          sx={{ 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            py: 1
          }}
        >
          <Toolbar>
            <Typography 
              variant="h4" 
              component="h1" 
              sx={{ 
                flexGrow: 1,
                fontWeight: 700,
                background: 'linear-gradient(45deg, #fff, #e0e7ff)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
                textShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}
            >
              User Directory
            </Typography>
            <Chip 
              label={`${filteredUsers.length} Users`}
              sx={{ 
                background: 'rgba(255,255,255,0.2)',
                color: 'white',
                fontWeight: 600,
                backdropFilter: 'blur(10px)'
              }}
            />
          </Toolbar>
        </AppBar>

        {/* Main Content */}
        <Container maxWidth="lg" sx={{ py: 4 }}>
          {/* Search Bar */}
          <Box sx={{ mb: 4 }}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Search users by name, email, or company..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: <Search sx={{ color: 'text.secondary', mr: 1 }} />,
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  backgroundColor: 'background.paper',
                  borderRadius: 3,
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  '&:hover': {
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                  },
                  '&.Mui-focused': {
                    boxShadow: `0 10px 15px -3px ${alpha(theme.palette.primary.main, 0.3)}`,
                  }
                },
                '& .MuiOutlinedInput-input': {
                  py: 2,
                  fontSize: '1.1rem',
                }
              }}
            />
          </Box>

          {/* Users Grid */}
          {filteredUsers.length === 0 ? (
            <Box textAlign="center" py={8}>
              <Typography variant="h6" color="text.secondary">
                No users found matching your search.
              </Typography>
            </Box>
          ) : (
            <Grid container spacing={3}>
              {filteredUsers.map((user) => (
                <Grid item xs={12} sm={6} md={4} key={user.id}>
                  <Card 
                    elevation={2}
                    sx={{
                      height: '100%',
                      transition: 'all 0.3s ease-in-out',
                      background: 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
                      border: '1px solid',
                      borderColor: 'grey.200',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        elevation: 8,
                        boxShadow: `0 20px 40px -10px ${alpha(theme.palette.primary.main, 0.2)}`,
                        borderColor: theme.palette.primary.light,
                      }
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      {/* User Header */}
                      <Box display="flex" alignItems="center" mb={3}>
                        <Avatar
                          sx={{
                            width: 60,
                            height: 60,
                            bgcolor: getRandomColor(user.name),
                            fontSize: '1.5rem',
                            fontWeight: 600,
                            mr: 2,
                            boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
                          }}
                        >
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </Avatar>
                        <Box>
                          <Typography 
                            variant="h6" 
                            fontWeight="600"
                            sx={{ 
                              background: 'linear-gradient(45deg, #6366f1, #ec4899)',
                              backgroundClip: 'text',
                              WebkitBackgroundClip: 'text',
                              color: 'transparent'
                            }}
                          >
                            {user.name}
                          </Typography>
                          <Chip
                            label={`@${user.username.toLowerCase()}`}
                            size="small"
                            sx={{ 
                              backgroundColor: theme.palette.primary.light,
                              color: 'white',
                              fontSize: '0.75rem',
                              height: 24
                            }}
                          />
                        </Box>
                      </Box>

                      {/* Contact Info */}
                      <Box mb={2}>
                        <Box display="flex" alignItems="center" mb={1}>
                          <Email sx={{ fontSize: 18, color: 'primary.main', mr: 1 }} />
                          <Typography variant="body2" color="text.primary">
                            {user.email}
                          </Typography>
                        </Box>
                        <Box display="flex" alignItems="center" mb={1}>
                          <Phone sx={{ fontSize: 18, color: 'primary.main', mr: 1 }} />
                          <Typography variant="body2" color="text.primary">
                            {user.phone}
                          </Typography>
                        </Box>
                        <Box display="flex" alignItems="center" mb={1}>
                          <Language sx={{ fontSize: 18, color: 'primary.main', mr: 1 }} />
                          <Typography 
                            variant="body2" 
                            component="a"
                            href={`http://${user.website}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{ 
                              color: 'primary.main',
                              textDecoration: 'none',
                              '&:hover': { textDecoration: 'underline' }
                            }}
                          >
                            {user.website}
                          </Typography>
                        </Box>
                      </Box>

                      {/* Company Info */}
                      <Box 
                        sx={{ 
                          p: 2, 
                          backgroundColor: alpha(theme.palette.primary.main, 0.05),
                          borderRadius: 2,
                          border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`
                        }}
                      >
                        <Box display="flex" alignItems="center" mb={1}>
                          <Business sx={{ fontSize: 18, color: 'primary.main', mr: 1 }} />
                          <Typography variant="body2" fontWeight="600" color="text.primary">
                            {user.company.name}
                          </Typography>
                        </Box>
                        <Typography variant="caption" color="text.secondary" fontStyle="italic">
                          "{user.company.catchPhrase}"
                        </Typography>
                      </Box>

                      {/* Address */}
                      <Box mt={2}>
                        <Typography variant="caption" color="text.secondary" display="block">
                          {user.address.street}, {user.address.suite}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" display="block">
                          {user.address.city}, {user.address.zipcode}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </Container>

        {/* Footer */}
        <Box 
          component="footer"
          sx={{ 
            py: 3, 
            mt: 4,
            backgroundColor: 'grey.100',
            borderTop: '1px solid',
            borderColor: 'grey.200'
          }}
        >
          <Container maxWidth="lg">
            <Typography variant="body2" color="text.secondary" align="center">
              Built with React.js & Material-UI • User Data from JSONPlaceholder
            </Typography>
          </Container>
        </Box>
      </div>
    </ThemeProvider>
  );
}

export default App;