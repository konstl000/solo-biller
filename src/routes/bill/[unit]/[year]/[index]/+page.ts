import type { PageLoad } from '../$types';

export const load: PageLoad = async ({params}) => {
    let unit = decodeURI(params["unit"]);
    let year =  decodeURI(params["year"]);
    let index = decodeURI(params["index"]);
    return {unit, year, index};
}

