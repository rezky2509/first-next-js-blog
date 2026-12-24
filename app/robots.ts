// Enable robots to crawl all route

import type {MetadataRoute} from 'next'

export default function robots(): MetadataRoute.robots {
    return{
        rules: {userAgents: '*',allow:'/'},
        sitemap: 'https://nextnoob.polahjak.web.id/sitemap.xml',
    }
}