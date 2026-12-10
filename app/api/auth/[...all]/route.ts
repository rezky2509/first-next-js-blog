// THis is the endpoint definition for better auth and the required endpoint 
// for example, sign-in/social, sign-in/email etc...
// THis the api endpoint that need to be routed. because, convex server cannot defined api endpoint because  
// it need to to be run on the server. So, it require to be ssr. By default, next js is ssr

import {handler} from '@/lib/auth-server'

// So all endpoint within this folder structure is api endpoint for authentication
export const {GET, POST} = handler