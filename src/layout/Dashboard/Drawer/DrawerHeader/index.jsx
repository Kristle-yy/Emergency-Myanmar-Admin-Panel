import PropTypes from 'prop-types';

// material-ui
import { Box, Typography, Stack } from '@mui/material';

// project import
import DrawerHeaderStyled from './DrawerHeaderStyled';
import LogoSection from 'components/logo';

// ==============================|| DRAWER HEADER ||============================== //

export default function DrawerHeader({ open }) {
  // Remove const theme = useTheme(); since DrawerHeaderStyled grabs it internally

  return (
    // 1. Fixed line: Remove theme={theme} from here
    <DrawerHeaderStyled open={open}>
      
      <Stack direction="row" spacing={1.5} alignItems="center">
        
        <LogoSection isIcon={!open} sx={{ width: open ? 'auto' : 35, height: 35 }} />
        
        {open && (
          <Typography 
            variant="h5" 
            sx={{ 
              fontWeight: 700, 
              color: 'text.primary', // 2. Fixed line: Use the color string shortcut instead
              letterSpacing: '0.5px'
            }}
          >
            Bunny
          </Typography>
        )}

      </Stack>
    </DrawerHeaderStyled>
  );
}

DrawerHeader.propTypes = { open: PropTypes.bool };