import axios from 'axios';
import { createHmac } from 'crypto';
import type { Request } from 'express';

const CLIENT_ID = process.env.CLIENT_ID;
const CLIENT_SECRET = process.env.CLIENT_SECRET;
const REDIRECT_URI = "http://localhost:8000/integrations/hubspot/oauth2callback";
const scope = "oauth crm.lists.read crm.lists.write crm.objects.contacts.read crm.objects.contacts.write crm.objects.users.read crm.objects.users.write";
const authorizationURL = `https://app.hubspot.com/oauth/authorize?client_id=${CLIENT_ID}&scope=${scope}&redirect_uri=${REDIRECT_URI}`
let accessToken = ''
let refreshToken = ''

export const authorizeHubspot = (userId: string) => {
    const encodedState = JSON.stringify({
        state: createHmac('sha256', 'secret').digest('hex'),
        userId: userId 
    });

    return `${authorizationURL}&state=${encodedState}`;
}

export const oauth2CallbackHubspot = async (req: Request) => {
    console.log(req.query);
    const code = req.query.code;
    const decodedState = JSON.parse(req.query.state as string);

    try {
        const response = await axios.post('https://api.hubapi.com/oauth/v1/token', {
                        grant_type: 'authorization_code',
                        code: code,
                        redirect_uri: REDIRECT_URI,
                        client_id: CLIENT_ID,
                        client_secret: CLIENT_SECRET
                    }, {
                        headers: {
                            'content-type': 'application/x-www-form-urlencoded'
                        }
                    });
        console.log(response.data)
        accessToken = response.data.access_token;
        refreshToken = response.data.refresh_token;
    } catch(e) {
        console.log('Access token expired. Refresh');
    }
    
}
