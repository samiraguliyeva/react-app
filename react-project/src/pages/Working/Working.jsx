import './Working.css';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import firstImage from '../../assets/images/firstImage.png';
import Link from '@mui/material/Link';
import React from "react";
import UsersChart from '../../components/UsersChart/UsersChart';

const Working = () => {
    return (
        <>
            <Box component={"section"} sx={{ marginTop: '200px' }}>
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
            <Box sx={{ paddingTop: '100px', paddingBottom: '120px'}}>
                <UsersChart />
            </Box>
        </>
    );
}

export default Working;