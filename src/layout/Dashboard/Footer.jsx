import { Link, Stack, Typography } from '@mui/material';

export default function Footer() {
  return (
    <Stack 
      direction={{ xs: 'column', sm: 'row' }} 
      justifyContent="space-between" 
      alignItems="center" 
      spacing={2} 
      sx={{ p: '24px', mt: 'auto' }}
    >
      {/* LEFT SIDE: Copyright text */}
      <Typography variant="caption" color="text.secondary">
        © {new Date().getFullYear()} All rights reserved. Built by Bunny
      </Typography>

      {/* RIGHT SIDE: Links */}
      <Stack 
        direction="row" 
        spacing={3} 
        justifyContent={{ xs: 'center', sm: 'flex-end' }}
      >
        <Link href="#" target="_blank" variant="caption" color="text.secondary">
          About 
        </Link>
        <Link href="#" target="_blank" variant="caption" color="text.secondary">
          Documentation
        </Link>
        <Link href="#" target="_blank" variant="caption" color="text.secondary">
          Support
        </Link>
      </Stack>
    </Stack>
  );
}