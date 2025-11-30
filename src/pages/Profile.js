// export default function Profile() {
//     const user = { name: "Lakshmana Rao", email: "lakshmana@example.com", phone: "9876543210" };

//     return (
//         <div style={{ maxWidth: "400px", margin: "40px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
//             <h2>Profile</h2>
//             <p><strong>Name:</strong> {user.name}</p>
//             <p><strong>Email:</strong> {user.email}</p>
//             <p><strong>Phone:</strong> {user.phone}</p>
//             <button style={{
//                 backgroundColor: "#007bff",
//                 color: "white",
//                 border: "none",
//                 padding: "10px",
//                 width: "100%",
//                 cursor: "pointer",
//                 borderRadius: "4px",
//                 marginTop: "10px"
//             }}>Edit Profile</button>
//         </div>
//     );
// }



import React, { useEffect, useState } from "react";
import { getProfileData } from "../services/customerService";

// MUI Imports
import {
    Card,
    CardContent,
    Typography,
    Grid,
    Box,
    Divider,
    Button,
} from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import HomeIcon from "@mui/icons-material/Home";

export default function Profile() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const data = await getProfileData();
            setUser(data);
        } catch (error) {
            console.error("Failed to load profile:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading)
        return (
            <Typography variant="h6" align="center" mt={5}>
                Loading...
            </Typography>
        );

    if (!user)
        return (
            <Typography variant="h6" align="center" mt={5}>
                No profile data found.
            </Typography>
        );

    return (
        <Box
            sx={{
                maxWidth: "90%",
                margin: "40px auto",

            }}
        >
            <Grid container spacing={3}>

                {/* LEFT SIDE - PROFILE CARD */}
                <Grid item xs={12} md={6}>
                    <Card sx={{ borderRadius: 3, boxShadow: 4 }}>
                        <CardContent>
                            <Typography variant="h4" align="center" gutterBottom>
                                🧑‍💼 Customer Profile
                            </Typography>
                            <Divider sx={{ my: 2 }} />

                            <Grid container spacing={2}>
                                <Grid item xs={12}>
                                    <InfoItem icon={<AccountCircleIcon />} label="Name" value={user.name} />
                                </Grid>
                                <Grid item xs={12}>
                                    <InfoItem icon={<EmailIcon />} label="Email" value={user.email} />
                                </Grid>
                                <Grid item xs={12}>
                                    <InfoItem icon={<PhoneIcon />} label="Phone" value={user.phone} />
                                </Grid>
                                <Grid item xs={12}>
                                    <InfoItem icon={<HomeIcon />} label="Address" value={user.address} />
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>
                </Grid>

                {/* RIGHT SIDE - ACCOUNT + EXTRA DETAILS */}
                <Grid item xs={12} md={6}>
                    {/* Extra Details */}
                    <Card sx={{ borderRadius: 3, boxShadow: 4, marginBottom: 3 }}>
                        <CardContent>
                            <Typography variant="h5" gutterBottom>
                                📌 Personal Details
                            </Typography>
                            <Divider sx={{ my: 2 }} />

                            <Grid container spacing={2}>
                                <Grid item xs={12}>
                                    <InfoItem label="Aadhar Number" value={user.aadharNumber} />
                                </Grid>
                                <Grid item xs={12}>
                                    <InfoItem label="Date of Birth" value={user.dateOfBirth} />
                                </Grid>
                                <Grid item xs={12}>
                                    <InfoItem label="Gender" value={user.gender} />
                                </Grid>
                                <Grid item xs={12}>
                                    <InfoItem label="Marital Status" value={user.maritalStatus} />
                                </Grid>
                                <Grid item xs={12}>
                                    <InfoItem label="Father Name" value={user.fatherName} />
                                </Grid>
                                <Grid item xs={12}>
                                    <InfoItem label="Occupation" value={user.occupation} />
                                </Grid>
                                <Grid item xs={12}>
                                    <InfoItem label="Nationality" value={user.nationality} />
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>

                    {/* Account Details */}
                    <Card sx={{ borderRadius: 3, boxShadow: 4 }}>
                        <CardContent>
                            <Typography variant="h5" gutterBottom>
                                💰 Bank Account Details
                            </Typography>
                            <Divider sx={{ my: 2 }} />

                            <Grid container spacing={2}>
                                <Grid item xs={12}>
                                    <InfoItem icon={<AccountBalanceIcon />} label="Account Number" value={user.accountNumber} />
                                </Grid>
                                <Grid item xs={12}>
                                    <InfoItem label="Account Type" value={user.accountType} />
                                </Grid>
                                <Grid item xs={12}>
                                    <InfoItem label="Balance" value={`₹ ${user.amount}`} />
                                </Grid>
                                <Grid item xs={12}>
                                    <InfoItem label="Created On" value={user.createdOn} />
                                </Grid>
                            </Grid>

                            <Box mt={2} textAlign="center">
                                <Button variant="contained" size="large" sx={{ borderRadius: 2 }}>
                                    Edit Profile
                                </Button>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
}

function InfoItem({ icon, label, value }) {
    return (
        <Box
            sx={{
                background: "#f5f5f5",
                padding: 2,
                borderRadius: 2,
                marginBottom: 2,
                display: "flex",
                alignItems: "center",
            }}
        >
            {icon && <Box sx={{ marginRight: 2 }}>{icon}</Box>}
            <Typography>
                <strong>{label}: </strong> {value}
            </Typography>
        </Box>
    );
}
