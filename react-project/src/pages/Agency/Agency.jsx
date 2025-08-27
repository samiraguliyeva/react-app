import './Agency.css';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import agencyPhoto from '../../assets/images/agencyPhoto.png';
import Link from '@mui/material/Link';
import personImage from '../../assets/images/personImage.png';
import digitalFirst from '../../assets/images/digitalFirst.png';
import businessImage from '../../assets/images/businessImage.png';
import contentImage from '../../assets/images/contentImage.png';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AboutModal from '../../components/AboutModal/AboutModal';

const Agency = () => {
    return (
        <>
            <Box component={"section"} sx={{ padding: '50px 0 0 0' }}>
                <Container>
                    <Grid container spacing={1} alignItems="center">
                        <Grid size={{ xs: 6, md: 6, lg: 6 }}>
                            <Box>
                                <Typography variant="h3" component="h2" sx={{ fontWeight: 'bold', color: '#161C2D', margin: '15px 0 15px 0' }}>
                                    Make your business powerful with Shade.
                                </Typography>
                                <Typography variant="subtitle1" component="p" sx={{ lineHeight: '30px', color: '#8b8c9aff', marginBottom: '25px' }}>
                                    With lots of unique blocks, you can easily build a page without coding. Build your next consultancy website within few minutes.
                                </Typography>
                                <Link href="/project" sx={{
                                    display: 'inline-block', backgroundColor: '#473BF0', color: '#fff', textDecoration: 'none', padding: '14px 24px', borderRadius: '5px', fontWeight: '500', transition: 'background 0.3s ease', '&:hover': {
                                        backgroundColor: '#372FCB',
                                    },
                                }}
                                >
                                    Get A Free Quote
                                </Link>
                                <Typography variant="body2" component="p" sx={{ color: '#161C2D', textTransform: 'uppercase', marginTop: '20px', fontWeight: 600 }}>
                                    watch how we can help
                                </Typography>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 6, md: 6, lg: 6 }}>
                            <Box sx={{ overflow: 'hidden', height: '430px', width: '650px' }}>
                                <Box
                                    component="img"
                                    sx={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                    alt="The house from the offer."
                                    src={agencyPhoto}
                                />
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </Box>
            <Box sx={{ backgroundColor: '#161C2D', py: '35px', textAlign: 'center' }}>
                <Container>
                    <Box>
                        <Typography variant="body2" component="span" sx={{ color: '#fff', marginRight: '5px' }}>
                            Interested how our software works for you?
                        </Typography>
                        <Link href="#" sx={{
                            color: '#fff', textDecoration: 'underline', '&:hover': { color: '#90caf9', }
                        }}>
                            Watch our 1 minute video
                        </Link>
                    </Box>
                </Container>
            </Box>
            <Box component={"section"} sx={{ padding: '100px 0 50px 0' }}>
                <Container maxWidth="lg">
                    <Grid container spacing={1} alignItems="center">
                        <Grid size={{ xs: 4, md: 4, lg: 4 }}>
                            <Box >
                                <Typography variant="h4" component="h4" sx={{ fontWeight: 700, marginBottom: '30px' }}>
                                    Experienced experts are giving advices.
                                </Typography>
                                <Typography variant="body2" component="p" sx={{ fontWeight: 500, marginBottom: '25px', color: 'rgba(22, 28, 45, 0.7)' }}>
                                    With lots of unique blocks, you can easily build a page without coding. Build your next landing page.
                                </Typography>
                                <Link href="/project" sx={{
                                    display: 'inline-block', backgroundColor: '#473BF0', color: '#fff', textDecoration: 'none', padding: '10px 16px', borderRadius: '5px', fontWeight: '500', transition: 'background 0.3s ease', '&:hover': {
                                        backgroundColor: '#372FCB',
                                    },
                                }}
                                >
                                    Learn how we work
                                </Link>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 4, md: 4, lg: 4 }}>
                            <Box sx={{ overflow: 'hidden', height: '400px', width: '300px' }}>
                                <Box
                                    component="img"
                                    sx={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                    alt="The house from the offer."
                                    src={personImage}
                                />
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 4, md: 4, lg: 4 }}>
                            <Box>
                                <Box sx={{ marginBottom: '30px' }}>
                                    <Typography variant="h5" component="h5" sx={{ fontWeight: 700 }}>
                                        1M+
                                    </Typography>
                                    <Typography variant="h6" component="h6" sx={{ color: 'rgba(22, 28, 45, 0.7)' }}>
                                        Customers visit Albino every month to get their service done.
                                    </Typography>
                                </Box>
                                <Box sx={{ marginBottom: '30px' }}>
                                    <Typography variant="h5" component="h5" sx={{ fontWeight: 700 }}>
                                        92%
                                    </Typography>
                                    <Typography variant="h6" component="h6" sx={{ color: 'rgba(22, 28, 45, 0.7)' }}>
                                        Satisfaction rate comes from our awesome customers.
                                    </Typography>
                                </Box>
                                <Box>
                                    <Typography variant="h5" component="h5" sx={{ fontWeight: 700 }}>
                                        4.9/5.0
                                    </Typography>
                                    <Typography variant="h6" component="h6" sx={{ color: 'rgba(22, 28, 45, 0.7)' }}>
                                        Average customer ratings we have got all over internet.
                                    </Typography>
                                </Box>
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </Box>
            <Box component={"section"} sx={{ padding: '50px 0' }}>
                <Container>
                    <Box sx={{ textAlign: 'center', maxWidth: '400px', mx: 'auto', marginBottom: '30px' }}>
                        <Typography variant="h5" component="h5" sx={{ fontWeight: 700, color: '#000', marginBottom: '20px' }}>
                            Services we offer for you
                        </Typography>
                        <Typography variant="subtitle2" component="p" sx={{ color: 'rgba(22, 28, 45, 0.7)' }}>
                            With lots of unique blocks, you can easily build a page without coding. Build your next landing page.
                        </Typography>
                    </Box>
                    <Grid container spacing={1} alignItems="center">
                        <Grid size={{ xs: 4, md: 4, lg: 4 }}>
                            <Box >
                                <Typography variant="h6" component="h6" sx={{ marginBottom: '10px', fontWeight: 700, color: '#000', textTransform: 'capitalize', fontWeight: 700 }}>
                                    Digital Marketing
                                </Typography>
                                <Box sx={{ overflow: 'hidden', height: '160px', width: '350px', borderRadius: '10px' }}>
                                    <Box
                                        component="img"
                                        sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        alt="The house from the offer."
                                        src={digitalFirst}
                                    />
                                </Box>
                                <Typography variant="subtitle2" component="p" sx={{ color: 'rgba(22, 28, 45, 0.7)', margin: '14px 0 5px 0' }}>
                                    With lots of unique blocks, you can easily build a page without coding. Build your next landing page.
                                </Typography>
                                <Button variant="text" sx={{ color: '#473BF0', fontWeight: '600', textTransform: 'none', fontSize: '14px' }}>Learn more
                                    <ArrowForwardIcon sx={{ marginLeft: '20px' }} />
                                </Button>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 4, md: 4, lg: 4 }}>
                            <Box>
                                <Typography variant="h6" component="h6" sx={{ marginBottom: '10px', fontWeight: 700, color: '#000', textTransform: 'capitalize', fontWeight: 700 }}>
                                    Business Growth
                                </Typography>
                                <Box sx={{ overflow: 'hidden', height: '160px', width: '350px', borderRadius: '10px' }}>
                                    <Box
                                        component="img"
                                        sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        alt="The house from the offer."
                                        src={businessImage}
                                    />
                                </Box>
                                <Typography variant="subtitle2" component="p" sx={{ color: 'rgba(22, 28, 45, 0.7)', margin: '14px 0 5px 0' }}>
                                    With lots of unique blocks, you can easily build a page without coding. Build your next landing page.
                                </Typography>
                                <Button variant="text" sx={{ color: '#473BF0', fontWeight: '600', textTransform: 'none', fontSize: '14px' }}>Learn more
                                    <ArrowForwardIcon sx={{ marginLeft: '20px' }} />
                                </Button>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 4, md: 4, lg: 4 }}>
                            <Box>
                                <Typography variant="h6" component="h6" sx={{ marginBottom: '10px', fontWeight: 700, color: '#000', textTransform: 'capitalize', fontWeight: 700 }}>
                                    Content Marketing
                                </Typography>
                                <Box sx={{ overflow: 'hidden', height: '160px', width: '350px', borderRadius: '10px' }}>
                                    <Box
                                        component="img"
                                        sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        alt="The house from the offer."
                                        src={contentImage}
                                    />
                                </Box>
                                <Typography variant="subtitle2" component="p" sx={{ color: 'rgba(22, 28, 45, 0.7)', margin: '14px 0 5px 0' }}>
                                    With lots of unique blocks, you can easily build a page without coding. Build your next landing page.
                                </Typography>
                                <Button variant="text" sx={{ color: '#473BF0', fontWeight: '600', textTransform: 'none', fontSize: '14px' }}>Learn more
                                    <ArrowForwardIcon sx={{ marginLeft: '20px' }} />
                                </Button>
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </Box>
            <Box component={"section"} sx={{ padding: '50px 0', backgroundColor: '#68D585' }}>
                <Container>
                    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <Typography variant="h5" component="h5" sx={{ fontWeight: 700, marginRight: '20px', color: '#fff' }}>
                            Ready to get started?
                        </Typography>
                        <Link href="/project" sx={{
                            display: 'inline-block', backgroundColor: '#fff', color: '#000', textDecoration: 'none', padding: '10px 16px', borderRadius: '5px', fontWeight: '500', transition: 'background 0.3s ease', '&:hover': {
                                backgroundColor: '#000', color: '#fff'
                            },
                        }}
                        >
                            Learn how we work
                        </Link>
                    </Box>
                </Container>
            </Box>
        </>

    );
}

export default Agency;
