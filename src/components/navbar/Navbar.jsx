import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { Link } from '@mui/material';
import{Link as RouterLink} from 'react-router-dom';

export default function Navbar() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Arome
          </Typography>
          <Box sx={{display:'flex' , gap:2, }}>
            <Link component={RouterLink} to='/home' color='inherit' underline='none'>Home</Link>
            <Link component={RouterLink} to='/cart' color='inherit' underline='none'>about</Link>
            <Link component={RouterLink} to='/auth/login' color='inherit' underline='none'>login</Link>
            <Link component={RouterLink} to='/auth/contact' color='inherit' underline='none'>contact</Link>
            {/* <Link component={RouterLink} to='/Contact' color='inherit' underline='none'>Contact</Link> */}
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
}


// /* <IconButton
//             size="large"
//             edge="start"
//             color="inherit"
//             aria-label="menu"
//             sx={{ mr: 2 }}
//           >
//             <MenuIcon />
//           </IconButton> */