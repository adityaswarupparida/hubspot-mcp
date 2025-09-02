import axios from "axios";
const ACCESS_TOKEN = process.env.ACCESS_TOKEN;

export const getContacts = async () => {
    const response = await axios.get("https://api.hubapi.com/crm/v3/objects/contacts", {
                                        headers: {
                                            'Authorization': `Bearer ${ACCESS_TOKEN}`,
                                            'Content-Type': 'application/json',
                                        },
                                    });
    return {
        contacts: response.data.results
    }
};

export const createContact = async (email: string, firstName: string, lastName: string) => {
    await axios.post("https://api.hubapi.com/crm/v3/objects/contacts", {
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
}

export const deleteContact = async (contactId: string) => {
    await axios.delete(`https://api.hubapi.com/crm/v3/objects/contacts/${contactId}`, {
        headers: {
            'Authorization': `Bearer ${ACCESS_TOKEN}`,
            'Content-Type': 'application/json',
        },
    });
}