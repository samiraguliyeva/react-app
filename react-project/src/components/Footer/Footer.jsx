import Box from '@mui/material/Box';
import './Footer.css';
import Container from '@mui/material/Container';
import WhiteShadeProIcon from '../../assets/icons/whiteshadepro.svg';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import TwitterIcon from '@mui/icons-material/Twitter';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';


const Footer = () => {
    return (
        <Box component="footer" sx={{ backgroundColor: '#161C2D', padding: '50px 0 50px 0', alignItems: 'flex-start' }}>
            <Container>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 4 }}>
                    <Box sx={{ width: '20%' }}>
                        <Link href="/" sx={{ width: '120px', height: '27px', overflow: 'hidden', display: 'inline-block' }}>
                            <img src={WhiteShadeProIcon} alt="shadepro icon" className="logo-icon" />
                        </Link>
                        <Typography variant="body1" component="p" sx={{ color: '#e6e2e2ff', marginTop: '20px' }}>
                            With lots of unique blocks, you can easily build a page without coding. Build your next landing page.
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', marginTop: '30px', gap: '12px', }}>
                            <Link href="https://twitter.com/" target="_blank" rel="noopener noreferrer">
                                <TwitterIcon sx={{ color: '#7D818D', '&:hover': { color: '#68D585' }, transition: 'all 0.8s ease', }} />
                            </Link>
                            <Link href="https://facebook.com/" target="_blank" rel="noopener noreferrer">
                                <FacebookIcon sx={{ color: '#7D818D', '&:hover': { color: '#68D585' }, transition: 'all 0.8s ease', }} />
                            </Link>
                            <Link href="https://instagram.com/" target="_blank" rel="noopener noreferrer">
                                <InstagramIcon sx={{ color: '#7D818D', '&:hover': { color: '#68D585' }, transition: 'all 0.8s ease', }} />
                            </Link>
                            <Link href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                                <LinkedInIcon sx={{ color: '#7D818D', '&:hover': { color: '#68D585' }, transition: 'all 0.8s ease', }} />
                            </Link>
                        </Box>
                    </Box>
                    <Box sx={{ width: '20%' }}>
                        <Typography sx={{ fontWeight: 'bold', color: '#fff', marginBottom: '10px' }}>
                            Company
                        </Typography>
                        <Box component="ul" sx={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            <Box component="li" sx={{ marginBottom: '8px' }}>
                                <Link href="/about" sx={{ color: '#aaa', textDecoration: 'none', '&:hover': { color: '#68D585' } }}>
                                    About Us
                                </Link>
                            </Box>
                            <Box component="li" sx={{ marginBottom: '8px' }}>
                                <Link href="/careers" sx={{ color: '#aaa', textDecoration: 'none', '&:hover': { color: '#68D585' } }}>
                                    Contact us
                                </Link>
                            </Box>
                            <Box component="li" sx={{ marginBottom: '8px' }}>
                                <Link href="/contact" sx={{ color: '#aaa', textDecoration: 'none', '&:hover': { color: '#68D585' } }}>
                                    Careers
                                </Link>
                            </Box>
                            <Box component="li" sx={{ marginBottom: '8px' }}>
                                <Link href="/contact" sx={{ color: '#aaa', textDecoration: 'none', '&:hover': { color: '#68D585' } }}>
                                    Press
                                </Link>
                            </Box>
                        </Box>
                    </Box>
                    <Box sx={{ width: '20%' }}>
                        <Typography sx={{ fontWeight: 'bold', color: '#fff', marginBottom: '10px' }}>
                            Product
                        </Typography>

                        <Box component="ul" sx={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            <Box component="li" sx={{ marginBottom: '8px' }}>
                                <Link href="/about" sx={{ color: '#aaa', textDecoration: 'none', '&:hover': { color: '#68D585' } }}>
                                    Features
                                </Link>
                            </Box>
                            <Box component="li" sx={{ marginBottom: '8px' }}>
                                <Link href="/careers" sx={{ color: '#aaa', textDecoration: 'none', '&:hover': { color: '#68D585' } }}>
                                    Pricing
                                </Link>
                            </Box>
                            <Box component="li" sx={{ marginBottom: '8px' }}>
                                <Link href="/contact" sx={{ color: '#aaa', textDecoration: 'none', '&:hover': { color: '#68D585' } }}>
                                    News
                                </Link>
                            </Box>
                            <Box component="li" sx={{ marginBottom: '8px' }}>
                                <Link href="/contact" sx={{ color: '#aaa', textDecoration: 'none', '&:hover': { color: '#68D585' } }}>
                                    Help desk
                                </Link>
                            </Box>
                            <Box component="li" sx={{ marginBottom: '8px' }}>
                                <Link href="/contact" sx={{ color: '#aaa', textDecoration: 'none', '&:hover': { color: '#68D585' } }}>
                                    Support
                                </Link>
                            </Box>
                        </Box>
                    </Box>
                    <Box sx={{ width: '20%' }}>
                        <Typography sx={{ fontWeight: 'bold', color: '#fff', marginBottom: '10px' }}>
                            Services
                        </Typography>
                        <Box component="ul" sx={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            <Box component="li" sx={{ marginBottom: '8px' }}>
                                <Link href="/about" sx={{ color: '#aaa', textDecoration: 'none', '&:hover': { color: '#68D585' } }}>
                                    Digital Marketing
                                </Link>
                            </Box>
                            <Box component="li" sx={{ marginBottom: '8px' }}>
                                <Link href="/careers" sx={{ color: '#aaa', textDecoration: 'none', '&:hover': { color: '#68D585' } }}>
                                    Content Writing
                                </Link>
                            </Box>
                            <Box component="li" sx={{ marginBottom: '8px' }}>
                                <Link href="/contact" sx={{ color: '#aaa', textDecoration: 'none', '&:hover': { color: '#68D585' } }}>
                                    SEO for Business
                                </Link>
                            </Box>
                            <Box component="li" sx={{ marginBottom: '8px' }}>
                                <Link href="/contact" sx={{ color: '#aaa', textDecoration: 'none', '&:hover': { color: '#68D585' } }}>
                                    UI Design
                                </Link>
                            </Box>
                        </Box>
                    </Box>
                    <Box sx={{ width: '20%' }}>
                        <Typography sx={{ fontWeight: 'bold', color: '#fff', marginBottom: '10px' }}>
                            Legal
                        </Typography>
                        <Box component="ul" sx={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            <Box component="li" sx={{ marginBottom: '8px' }}>
                                <Link href="/about" sx={{ color: '#aaa', textDecoration: 'none', '&:hover': { color: '#68D585' } }}>
                                    Privacy Policy
                                </Link>
                            </Box>
                            <Box component="li" sx={{ marginBottom: '8px' }}>
                                <Link href="/careers" sx={{ color: '#aaa', textDecoration: 'none', '&:hover': { color: '#68D585' } }}>
                                    Terms & Conditions
                                </Link>
                            </Box>
                            <Box component="li" sx={{ marginBottom: '8px' }}>
                                <Link href="/contact" sx={{ color: '#aaa', textDecoration: 'none', '&:hover': { color: '#68D585' } }}>
                                    Return Policy
                                </Link>
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box >
    );
}

export default Footer;