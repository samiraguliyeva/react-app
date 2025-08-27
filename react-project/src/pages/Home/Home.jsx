import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import './Home.css';
import firstImage from '../../assets/images/firstImage.png';
import Link from '@mui/material/Link';
import ovalImage from '../../assets/images/Oval.png';
import graficImage from '../../assets/images/Grafic.png';
import webImage from '../../assets/images/Web.png';
import contentImage from '../../assets/images/Content.png';
import Button from '@mui/material/Button';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import futbolImage from '../../assets/images/Futbol.png';
import Rating from '@mui/material/Rating';
import User from '../../assets/icons/user.svg';
import Task from '../../assets/icons/task.svg';
import Message from '../../assets/icons/message.svg';
import Deadline from '../../assets/icons/deadline.svg';
import AboutModal from '../../components/AboutModal/AboutModal';


const Home = () => {
    return (
        <>
            <Box component={"section"} sx={{ padding: '60px 0' }}>
                <Container>
                    <Grid container spacing={1} alignItems="center">
                        <Grid size={{ xs: 6, md: 6, lg: 6 }}>
                            <Box>
                                <Typography variant="p" component="p" sx={{ color: '#F64B4B' }}>
                                    Let’s shift your business
                                </Typography>
                                <Typography variant="h2" component="h2" sx={{ fontWeight: 'bold', color: '#161C2D', margin: '15px 0 15px 0' }}>
                                    Shift your business fast with Shade Pro.
                                </Typography>
                                <Typography variant="subtitle1" component="p" sx={{ lineHeight: '30px', color: '#8b8c9aff', marginBottom: '25px' }}>
                                    With lots of unique blocks, you can easily build a page without coding. Build your next consultancy website within few minutes.
                                </Typography>
                                <Link href="/project" sx={{
                                    display: 'inline-block', backgroundColor: '#473BF0', color: '#fff', textDecoration: 'none', padding: '16px 28px', borderRadius: '5px', fontWeight: '500', transition: 'background 0.3s ease', '&:hover': {
                                        backgroundColor: '#372FCB',
                                    },
                                }}
                                >
                                    Get started a project
                                </Link>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 6, md: 6, lg: 6 }}>
                            <Box sx={{ overflow: 'hidden', height: '430px', width: '650px' }}>
                                <Box
                                    component="img"
                                    sx={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                    alt="The house from the offer."
                                    src={firstImage}
                                />
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </Box>
            <Box component={"section"} sx={{ padding: '40px 0 100px 0' }}>
                <Container>
                    <Box sx={{ maxWidth: '500px', margin: 'auto', textAlign: 'center' }}>
                        <Typography variant="subtitle2" component="p" sx={{ color: '#F64B4B', textTransform: 'uppercase' }}>
                            Our services
                        </Typography>
                        <Typography variant="h5" component="h5" sx={{ fontWeight: 'bold', margin: '15px  0' }}>
                            We provide great services for our customers based on needs
                        </Typography>
                    </Box>
                    <Grid container spacing={3} alignItems={"center"}>
                        <Grid size={{ xs: 4, md: 4, lg: 4 }}>
                            <Box sx={{ borderRadius: '10px', backgroundColor: '#68D585', display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column', padding: '50px 30px', }}>
                                <Box sx={{ overflow: 'hidden', height: '130px', width: '120px', }}>
                                    <Box
                                        component="img"
                                        sx={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                        alt="The house from the offer."
                                        src={graficImage}
                                    />
                                </Box>
                                <Typography variant="h6" component="h6" sx={{ fontWeight: 'bold', margin: '15px  0', textTransform: 'capitalize', color: '#fff' }}>
                                    graphic design
                                </Typography>
                                <Typography variant="h6" component="h6" sx={{ fontSize: '19px', color: 'rgba(255, 255, 255, 0.65)', textAlign: 'center' }}>
                                    With lots of unique blocks, you can easily build a page without coding. Build your next landing page.
                                </Typography>
                                <AboutModal />
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 4, md: 4, lg: 4 }}>
                            <Box sx={{ borderRadius: '10px', backgroundColor: '#473BF0', display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column', padding: '50px 30px', }}>
                                <Box sx={{ overflow: 'hidden', height: '130px', width: '120px' }}>
                                    <Box
                                        component="img"
                                        sx={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                        alt="The house from the offer."
                                        src={webImage}
                                    />
                                </Box>
                                <Typography variant="h6" component="h6" sx={{ fontWeight: 'bold', margin: '15px  0', textTransform: 'capitalize', color: '#fff' }}>
                                    web development
                                </Typography>
                                <Typography variant="h6" component="h6" sx={{ fontSize: '19px', color: 'rgba(255, 255, 255, 0.65)', textAlign: 'center' }}>
                                    With lots of unique blocks, you can easily build a page without coding. Build your next landing page.
                                </Typography>
                                <AboutModal />
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 4, md: 4, lg: 4 }} >
                            <Box sx={{ borderRadius: '10px', backgroundColor: '#FF5652', display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column', padding: '50px 30px', }}>
                                <Box sx={{ overflow: 'hidden', height: '130px', width: '120px' }}>
                                    <Box
                                        component="img"
                                        sx={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                        alt="The house from the offer."
                                        src={contentImage}
                                    />
                                </Box>
                                <Typography variant="h6" component="h6" sx={{ fontWeight: 'bold', margin: '15px  0', textTransform: 'capitalize', color: '#fff' }}>
                                    content writing
                                </Typography>
                                <Typography variant="h6" component="h6" sx={{ fontSize: '19px', color: 'rgba(255, 255, 255, 0.65)', textAlign: 'center' }}>
                                    With lots of unique blocks, you can easily build a page without coding. Build your next landing page.
                                </Typography>
                                <AboutModal />
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </Box>
            <Box component={"section"} sx={{ padding: '60px 0' }}>
                <Container>
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 4, md: 4, lg: 4 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                                <Box sx={{ overflow: 'hidden', height: '180px', width: '180px', }}>
                                    <Box
                                        component="img"
                                        sx={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                        alt="The house from the offer."
                                        src={futbolImage}
                                    />
                                </Box>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 8, md: 8, lg: 8 }}>
                            <Box>
                                <Box sx={{ display: 'flex', marginBottom: '30px' }}>
                                    <Rating
                                        name="user-rating"
                                        defaultValue={5}
                                        onChange={(event, newValue) => {
                                            console.log('Selected rating:', newValue);
                                        }}
                                    />
                                </Box>
                                <Typography variant="h6" component="h5" sx={{ fontWeight: 'bold' }}>
                                    “OMG! I cannot believe that I have got a brand new landing page after getting Albino. It was super easy to edit and publish.”
                                </Typography>
                                <Box sx={{ display: 'flex', marginTop: '20px' }}>
                                    <Typography variant="subtitle2" component="p" sx={{ fontWeight: 'bold', textTransform: 'capitalize', marginRight: '8px', }}>
                                        franklin hicks
                                    </Typography>
                                    <Typography variant="subtitle2" component="span" sx={{ textTransform: 'capitalize', color: 'rgba(22, 28, 45, 0.7)' }}>
                                        web developer
                                    </Typography>
                                </Box>
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </Box >
            <Box component={"section"} sx={{ backgroundColor: '#473BF0', textAlign: 'center', padding: '100px 0' }}>
                <Container>
                    <Box sx={{ maxWidth: '700px', margin: 'auto' }}>
                        <Typography variant="caption text" component="span" sx={{ color: '#DADADA' }}>
                            Testimonial
                        </Typography>
                        <Typography variant="h5" component="h5" sx={{ color: '#fff', fontWeight: 'bold', margin: '25px  auto', maxWidth: '500px', textAlign: 'center' }}>
                            “Simply the best. Better than all the rest. I’d recommend this product to beginners and advanced users.”
                        </Typography>
                        <Box>
                            <Box sx={{ overflow: 'hidden', height: '60px', width: '60px', margin: 'auto', marginBottom: '15px' }}>
                                <Box
                                    component="img"
                                    sx={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                    alt="The house from the offer."
                                    src={ovalImage}
                                />
                            </Box>
                            <Typography variant="subtitle2" component="h6" sx={{ color: '#fff', fontWeight: 'bold' }}>
                                Ian Klein
                            </Typography>
                            <Typography variant="subtitle2" component="h6" sx={{ color: '#fff', textTransform: 'capitalize' }}>
                                digital marketer
                            </Typography>
                        </Box>
                    </Box>
                </Container>
            </Box>
            <Box component={"section"} sx={{ padding: '60px 0', backgroundColor: '#F4F7FA', }}>
                <Container>
                    <Box sx={{ maxWidth: '520px', margin: 'auto', textAlign: 'center' }}>
                        <Typography variant="body2" component="span" sx={{ color: '#F64B4B', textTransform: 'uppercase', fontWeight: 'bold', marginBottom: '20px', display: 'inline-block' }}>
                            Why choose us
                        </Typography>
                        <Typography variant="h4" component="h3" sx={{ fontWeight: 'bold', marginBottom: '50px' }}>
                            People choose us because we serve the best for everyone
                        </Typography>
                    </Box>
                    <Grid container spacing={1} alignItems={"center"}>
                        <Grid size={{ xs: 6, md: 6, lg: 6 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                                <Box sx={{ overflow: 'hidden', height: '70px', width: '70px', }}>
                                    <Box
                                        component="img"
                                        sx={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                        alt="The house from the offer."
                                        src={User}
                                    />
                                </Box>
                                <Box sx={{ marginLeft: '24px', marginBottom: '20px' }}>
                                    <Typography variant="h6" component="h6" sx={{ fontWeight: 'bold', marginBottom: '6px' }}>
                                        Dedicated project manager
                                    </Typography>
                                    <Typography variant="subtitle1" component="p" sx={{ color: 'rgba(22, 28, 45, 0.7)', maxWidth: '270px' }}>
                                        With lots of unique blocks, you can easily build a page without coding. Build your next landing page.
                                    </Typography>
                                </Box>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 6, md: 6, lg: 6 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                                <Box sx={{ overflow: 'hidden', height: '70px', width: '70px', }}>
                                    <Box
                                        component="img"
                                        sx={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                        alt="The house from the offer."
                                        src={Task}
                                    />
                                </Box>
                                <Box sx={{ marginLeft: '24px' }}>
                                    <Typography variant="h6" component="h6" sx={{ fontWeight: 'bold', marginBottom: '6px' }}>
                                        Organized tasks
                                    </Typography>
                                    <Typography variant="subtitle1" component="p" sx={{ color: 'rgba(22, 28, 45, 0.7)', maxWidth: '270px' }}>
                                        With lots of unique blocks, you can easily build a page without coding. Build your next landing page.
                                    </Typography>
                                </Box>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 6, md: 6, lg: 6 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                                <Box sx={{ overflow: 'hidden', height: '70px', width: '70px', }}>
                                    <Box
                                        component="img"
                                        sx={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                        alt="The house from the offer."
                                        src={Message}
                                    />
                                </Box>
                                <Box sx={{ marginLeft: '24px' }}>
                                    <Typography variant="h6" component="h6" sx={{ fontWeight: 'bold', marginBottom: '6px' }}>
                                        Easy feedback sharing
                                    </Typography>
                                    <Typography variant="subtitle1" component="p" sx={{ color: 'rgba(22, 28, 45, 0.7)', maxWidth: '270px' }}>
                                        With lots of unique blocks, you can easily build a page without coding. Build your next landing page.
                                    </Typography>
                                </Box>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 6, md: 6, lg: 6 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                                <Box sx={{ overflow: 'hidden', height: '70px', width: '70px', }}>
                                    <Box
                                        component="img"
                                        sx={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                        alt="The house from the offer."
                                        src={Deadline}
                                    />
                                </Box>
                                <Box sx={{ marginLeft: '24px' }}>
                                    <Typography variant="h6" component="h6" sx={{ fontWeight: 'bold', marginBottom: '6px' }}>
                                        Never miss deadline
                                    </Typography>
                                    <Typography variant="subtitle1" component="p" sx={{ color: 'rgba(22, 28, 45, 0.7)', maxWidth: '270px' }}>
                                        With lots of unique blocks, you can easily build a page without coding. Build your next landing page.
                                    </Typography>
                                </Box>
                            </Box>
                        </Grid>
                    </Grid>
                    <Box sx={{ height: '1px', width: '100%', backgroundColor: '#E0E0E0', marginTop: '60px' }} />
                    <Box sx={{ marginTop: '80px' }}>
                        <Grid container spacing={1}>
                            <Grid size={{ xs: 6, md: 6, lg: 6 }}>
                                <Box>
                                    <Typography variant="h5" component="h5" sx={{ fontWeight: 'bold', marginBottom: '10px' }}>
                                        Ready to launch your next project?
                                    </Typography>
                                    <Typography variant="subtitle1" component="p" sx={{ color: 'rgba(22, 28, 45, 0.7)', fontSize: '19px' }}>
                                        With lots of unique blocks, you can easily build a page without coding. Build your next landing page.
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid size={{ xs: 6, md: 6, lg: 6 }}>
                                <Box sx={{ textAlign: 'right' }}>
                                    <Link href="/project" sx={{
                                        display: 'inline-block', backgroundColor: '#473BF0', color: '#fff', textDecoration: 'none', padding: '16px 28px', borderRadius: '5px', fontWeight: '500', transition: 'background 0.3s ease', '&:hover': {
                                            backgroundColor: '#372FCB',
                                        },
                                    }}
                                    >
                                        Get started a project
                                    </Link>
                                </Box>
                            </Grid>
                        </Grid>
                    </Box>
                </Container>
            </Box>
        </>

    );
}

export default Home;