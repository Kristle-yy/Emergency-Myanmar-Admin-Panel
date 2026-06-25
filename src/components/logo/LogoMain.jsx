// material-ui
import { useTheme } from '@mui/material/styles';
import logo from '../../assets/images/my-logo.jpg'

// ==============================|| LOGO SVG ||============================== //
export default function LogoMain() {
  return (
    <img
      src={logo}
      alt="Logo"
      style={{
        height: 40,
        width: 'auto'
      }}
    />
  );
}