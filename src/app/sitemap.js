import { SITE_URL } from "../lib/site";

export default function sitemap() {
    return [
        {
            url: `${SITE_URL}/`,
        },
        {
            url: `${SITE_URL}/house-construction`,
        },
        {
            url: `${SITE_URL}/building-construction`,
        },
        {
            url: `${SITE_URL}/remodeling-renovation`,
        },
        {
            url: `${SITE_URL}/pool-construction`,
        },
    ];
}
