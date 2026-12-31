import {registry} from './registry'
export const dynamic='force-static'
export default function sitemap(){const url=process.env.SITE_URL;return url?['/',...registry.map(p=>'/projects/'+p.slug+'/')].map(path=>({url:url+path})):[]}
