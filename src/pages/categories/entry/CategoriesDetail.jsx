import React from 'react'
import { useState, useEffect } from 'react'
import { API_BASE_URL, ENDPOINT, IMAGE_BASE_URL } from '../../../endpoints/endpoints'
import { useNavigate, useParams } from 'react-router'
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import EditIcon from '@mui/icons-material/Edit';
import Avatar from '@mui/material/Avatar';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';




const CategoriesDetail = () => {

  const { id } = useParams();
  const navigate = useNavigate();
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  // mui snack
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: 'info' });

  const showMessage = (message, severity = 'info') => {
    setSnackbar({ open: true, message, severity });
  }

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false })
  }

  useEffect(() => {

    //token check
    const token = localStorage.getItem('access_token');

    if (!token) {
      // messageApi.warning("Please Login First");
      showMessage("Please Login First", "Warning")
      setTimeout(() => {
        navigate('/login')
      }, 1500);
      return;
    }
    fetchCategoriesDetail(token)
  }, [id])

  const fetchCategoriesDetail = async (token) => {
    // api fetch
    try {
      setLoading(true);
      const url = ENDPOINT.CATEGORIES.DETAIL(id);

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      })

      //token exp
      if (response.status === 401) {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        showMessage("Session Exp, Please Login Again")
        navigate('/login')
        return
      }


      if (!response.ok) {
        throw new Error('Network response was not ok')
      }

      const data = await response.json();
      setCategory(data)


    } catch (error) {
      console.error("Error Fetch Categories", error);
      showMessage("Categories not fetch")

    } finally {
      setLoading(false)
    }
  }


    if (loading) {
        return (
          <Typography>Loading categories detail</Typography>
          // design d mhr htae loh ya tl
        
        )
    }
    const imageUrl = category?.logo && category.logo.startsWith('http')
    ? category.logo
    :`${IMAGE_BASE_URL}${category?.logo}`;

  return (
    <Box>
      {/* message */}

      <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={handleCloseSnackbar}>
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} varient='filled' sx={{width:'100%'}}>
          {snackbar.message}
        </Alert>
      </Snackbar>

      {/* mui detail card desgin */}

      <Card sx={{ maxWidth: 700, boxShadow: ' 0 4px 20px black', borderRadius: '12px' }}>
        {/* back */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography>Categories Detail</Typography>
          <Button
            variant='contained'
            startIcon={<EditIcon />}
            sx={{ textTransform: 'none', borderRadius: '6px' }}
          >
            Edit
          </Button>
        </Box>

        {/* Avatar */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            py: 3
          }}
        >
          <Avatar
            src={imageUrl} 
            arc="square">
          </Avatar>
        </Box>

        {/* MUI Basic Table */}
        <TableContainer component={Paper} elevation={0}>
          <Table sx={{ minWidth: 650 }}>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold' }}>
                  Field
                </TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>
                  Value
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              <TableRow>
                <TableCell>Category ID</TableCell>
                <TableCell>{category?.id}</TableCell>
              </TableRow>

              <TableRow>
                <TableCell>Category Name</TableCell>
                <TableCell>{category?.name}</TableCell>
              </TableRow>

              <TableRow>
                <TableCell>Logo Path</TableCell>
                <TableCell>
                  <Typography 
                  component='a'
                  href={imageUrl}
                  target='_blank'>
                    {category?.logo}
                  </Typography>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Box>

  )
}

export default CategoriesDetail