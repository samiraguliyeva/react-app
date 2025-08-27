import './Header.css';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ShadeProIcon from '../../assets/icons/shadepro.svg';
import Button from '@mui/material/Button';

const Header = ({ isFixed, isWorkingPage }) => {

    return (
        <Box component="header" sx={{
            position: isFixed ? 'fixed' : 'static',
            top: 0,
            width: '100%',
            zIndex: 1000,
            backgroundColor: '#fff',
            boxShadow: isFixed ? '0px 2px 8px rgba(0, 0, 0, 0.1)' : 'none',
        }}>
            <Container>
                <Grid container spacing={1} alignItems="center">
                    <Grid size={{ xs: 6, md: 6, lg: 6 }}>
                        <List sx={{ paddingTop: "12px", display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <ListItem sx={{ justifyContent: 'flex-end' }}>
                                <Link href="/" sx={{ width: '120px', height: '90px', overflow: 'hidden' }}>
                                    <img src={ShadeProIcon} alt="shadepro icon" className="logo-icon" />
                                </Link>
                            </ListItem>
                            <ListItem sx={{ justifyContent: 'flex-end' }}>
                                <Link href="/" sx={{ color: '#000', fontWeight: '500', textDecoration: 'none', fontSize: '18px', '&:hover': { color: '#666', transition: 'color 0.8s ease', } }}>Home</Link>
                            </ListItem>
                            <ListItem sx={{ justifyContent: 'flex-end' }}>
                                <Link href="/agency" sx={{ color: '#000', fontWeight: '500', textDecoration: 'none', fontSize: '18px', '&:hover': { color: '#666', transition: 'color 0.8s ease', } }}>Agency</Link>
                            </ListItem>
                            <ListItem sx={{ justifyContent: 'flex-end' }}>
                                <Link href="/jobsite" sx={{ color: '#000', fontWeight: '500', textDecoration: 'none', fontSize: '18px', '&:hover': { color: '#666', transition: 'color 0.8s ease', } }}>Jobsite</Link>
                            </ListItem>
                            <ListItem sx={{ justifyContent: 'flex-end' }}>
                                <Link href="/working" sx={{ color: '#000', fontWeight: '500', textDecoration: 'none', fontSize: '18px', '&:hover': { color: '#666', transition: 'color 0.8s ease', } }}>Working</Link>
                            </ListItem>
                            <ListItem sx={{ justifyContent: 'flex-end' }}>
                                <Link href="/Users" sx={{ color: '#000', fontWeight: '500', textDecoration: 'none', fontSize: '18px', '&:hover': { color: '#666', transition: 'color 0.8s ease', } }}>Users</Link>
                            </ListItem>
                        </List>
                    </Grid>
                    <Grid size={{ xs: 6, md: 6, lg: 6 }}>
                        <Box sx={{ textAlign: 'right' }}>
                            <Link href="/project" sx={{
                                display: 'inline-block', backgroundColor: isWorkingPage ? 'red' : '#473BF0', color: '#fff', textDecoration: 'none', padding: '12px 24px', borderRadius: '5px', fontWeight: '500', transition: 'background 0.3s ease', '&:hover': {
                                    backgroundColor: isWorkingPage ? '#b30000' : '#372FCB',

                                },
                            }}
                            >
                                Get started a project
                            </Link>
                        </Box>
                    </Grid>
                </Grid>
            </Container>
        </Box >
    );
}

export default Header;




