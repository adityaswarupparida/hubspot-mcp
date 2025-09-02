import { Router } from "express";
import { authorizeHubspot, oauth2CallbackHubspot } from "./auth";
import axios from "axios";

const router = Router();
const userId = "d067d0ea-7d68-4175-936d-e1d1d86d3e8e";
const ACCESS_TOKEN = process.env.ACCESS_TOKEN;

router.post("/hubspot/authorize", (req, res) => {
    const URL = authorizeHubspot(userId);
    console.log('URL '+URL);
    res.redirect(URL);
});

router.get("/hubspot/oauth2callback", async (req, res) => {
    console.log("oauth endpoint was hit");
    //@ts-ignore
    req.userId = userId;
    await oauth2CallbackHubspot(req);
});

router.get("/hubspot/contacts", async (req, res) => {
    const response = await axios.get("https://api.hubapi.com/crm/v3/objects/contacts", {
                                        headers: {
                                            'Authorization': `Bearer ${ACCESS_TOKEN}`,
                                            'Content-Type': 'application/json',
                                        },
                                    });
    res.json({
        contacts: response.data.results
    })
});

router.post("/hubspot/contact", async (req, res) => {
    // console.log(req.body);
    const { email, firstName, lastName } = req.body;
    const response = await axios.post("https://api.hubapi.com/crm/v3/objects/contacts", {
                                        "properties": {
                                            "email": email,
                                            "firstname": firstName,
                                            "lastname": lastName,
                                            "phone": "+18884827768",
                                            "company": "HubSpot",
                                            "website": "hubspot.com",
                                            "lifecyclestage": "marketingqualifiedlead"
                                        }
                                    }, {
                                        headers: {
                                            'Authorization': `Bearer ${ACCESS_TOKEN}`,
                                            'Content-Type': 'application/json',
                                        },
                                    });
    res.json({
        contacts: response.data.results
    })
});

router.delete("/hubspot/contact/:contactId", async (req, res) => {
    const contactId = req.params.contactId;
    const response = await axios.delete(`https://api.hubapi.com/crm/v3/objects/contacts/${contactId}`, {
                                        headers: {
                                            'Authorization': `Bearer ${ACCESS_TOKEN}`,
                                            'Content-Type': 'application/json',
                                        },
                                    });
    res.json({
        contacts: response.data
    })
});

export default router;

// /integrations/hubspot/oauth2callback