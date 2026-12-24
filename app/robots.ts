// Enable robots to crawl all route

import type {MetadataRoute} from 'next'

export default function robots(): MetadataRoute.Robots {
    return{
        rules: {userAgent: '*',allow:'/'},
        sitemap: 'https://nextnoob.polahjak.web.id/sitemap.xml',
    }
}