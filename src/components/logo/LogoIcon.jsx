import logo from '../../assets/images/my-logo.jpg'

export default function LogoIcon() {
  return (
    <img
      src={logo}
      alt="Logo"
      style={{
        width: 40,
        height: 40,
        objectFit: 'contain'
      }}
    />
  );
}